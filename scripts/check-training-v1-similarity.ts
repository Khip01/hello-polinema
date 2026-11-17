import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

/**
 * Pemeriksaan kemiripan teks satu batch kandidat.
 * Membandingkan item di dalam batch, terhadap batch lain di pool, serta
 * terhadap pilot dan evaluation set.
 * Pemakaian: node scripts/check-training-v1-similarity.ts [batch-001]
 */

type Item = { id: string; text: string; label?: string | null };
type Dataset = { items?: Item[] };

const BATCH = process.argv[2] ?? "batch-001";
const POOL_DIR = fileURLToPath(new URL("../data/training-v1/", import.meta.url));
const BATCH_DIR = `${POOL_DIR}${BATCH}/`;
const DATA_PATH = `${BATCH_DIR}data.json`;
const BASE_EXTERNAL_PATHS = [
  fileURLToPath(new URL("../data/pilot-v1/dataset-reviewed.json", import.meta.url)),
  fileURLToPath(new URL("../data/pilot-v1/batch-2-draft.json", import.meta.url)),
  fileURLToPath(new URL("../data/routing-evaluation-v1.json", import.meta.url)),
];

/** Ambang Jaccard untuk menandai pasangan yang perlu dibaca manusia. */
const THRESHOLD = 0.7;

const STOPWORDS = new Set([
  "yang", "dan", "di", "ke", "dari", "untuk", "apa", "bagaimana", "gimana",
  "kapan", "mana", "saya", "aku", "itu", "ini", "ada", "bisa", "boleh",
  "polinema", "politeknik", "negeri", "malang", "dong", "sih", "kah",
  "adalah", "atau", "juga", "masih", "sudah", "akan", "pada", "dengan", "dalam",
]);

function tokens(text: string): Set<string> {
  const normalized = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = normalized.split(" ").filter((word) => word.length > 2 && !STOPWORDS.has(word));
  return new Set(words);
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let shared = 0;
  for (const value of a) if (b.has(value)) shared += 1;
  return shared / (a.size + b.size - shared);
}

function loadItems(raw: string): Item[] {
  const parsed = JSON.parse(raw) as Dataset | Item[];
  if (Array.isArray(parsed)) return parsed;
  return Array.isArray(parsed.items) ? parsed.items : [];
}

async function otherBatchPaths(): Promise<string[]> {
  const entries = await readdir(POOL_DIR, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isDirectory() && /^batch-\d+$/.test(entry.name) && entry.name !== BATCH)
    .map((entry) => `${POOL_DIR}${entry.name}/data.json`)
    .sort();
}

async function main(): Promise<void> {
  const candidate = loadItems(await readFile(DATA_PATH, "utf8"));
  if (candidate.length === 0) throw new Error(`Data batch kosong atau tidak ditemukan: ${DATA_PATH}`);

  const otherBatches = await otherBatchPaths();
  const external: Item[] = [];
  for (const path of [...BASE_EXTERNAL_PATHS, ...otherBatches]) {
    external.push(...loadItems(await readFile(path, "utf8")));
  }

  const prepared = candidate.map((item) => ({ item, tokens: tokens(item.text) }));

  const internalPairs: Array<{ a: string; b: string; score: number }> = [];
  for (let i = 0; i < prepared.length; i += 1) {
    for (let j = i + 1; j < prepared.length; j += 1) {
      const left = prepared[i];
      const right = prepared[j];
      if (!left || !right) continue;
      const score = jaccard(left.tokens, right.tokens);
      if (score >= THRESHOLD) {
        internalPairs.push({ a: left.item.id, b: right.item.id, score: Number(score.toFixed(3)) });
      }
    }
  }

  const externalPairs: Array<{ candidate: string; external: string; score: number }> = [];
  for (const entry of prepared) {
    for (const other of external) {
      const score = jaccard(entry.tokens, tokens(other.text));
      if (score >= THRESHOLD) {
        externalPairs.push({ candidate: entry.item.id, external: other.id, score: Number(score.toFixed(3)) });
      }
    }
  }

  internalPairs.sort((left, right) => right.score - left.score);
  externalPairs.sort((left, right) => right.score - left.score);

  console.log(`training-v1 ${BATCH} similarity check (Jaccard >= ${THRESHOLD})`);
  console.log(`candidate items: ${candidate.length}`);
  console.log(`other batches compared: ${otherBatches.length}`);
  console.log(`external items compared: ${external.length}`);
  console.log(`within-batch near-duplicate pairs: ${internalPairs.length}`);
  console.log(`cross-set near-duplicate pairs: ${externalPairs.length}`);

  for (const pair of internalPairs.slice(0, 20)) {
    console.log(`  internal ${pair.score} ${pair.a} <-> ${pair.b}`);
  }
  for (const pair of externalPairs.slice(0, 20)) {
    console.log(`  cross    ${pair.score} ${pair.candidate} <-> ${pair.external}`);
  }

  if (internalPairs.length > 0 || externalPairs.length > 0) {
    console.log("\nTindakan: baca pasangan di atas sebelum freeze dataset.");
  } else {
    console.log("\nTidak ada pasangan di atas ambang. Pemeriksaan makna tetap dilakukan manusia.");
  }
}

main().catch((error: unknown) => {
  console.error(`training-v1 ${BATCH} similarity check: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
