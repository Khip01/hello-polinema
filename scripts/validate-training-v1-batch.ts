import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

/**
 * Validasi struktur satu batch kandidat training.
 * Pemakaian: node scripts/validate-training-v1-batch.ts [batch-001]
 */

type PilotLabel =
  | "profil-institusi"
  | "program-studi"
  | "calon-mahasiswa"
  | "akademik"
  | "layanan-kampus"
  | "kehidupan-kampus"
  | "informasi-institusi"
  | "luar-topik";

type CandidateGroup = "in-scope" | "out-of-scope" | "hard-negative";

type CandidateItem = {
  id: string;
  text: string;
  label: PilotLabel;
  group: CandidateGroup;
  style: string;
  source: string;
  confusable_with?: PilotLabel;
};

type CandidateDataset = {
  meta: {
    dataset_version: string;
    status: string;
    taxonomy_version: string;
    [key: string]: unknown;
  };
  items: CandidateItem[];
};

type SimpleItem = { id: string; text: string; label?: string | null };
type SimpleDataset = { items?: SimpleItem[] };

const BATCH = process.argv[2] ?? "batch-001";
const POOL_DIR = fileURLToPath(new URL("../data/training-v1/", import.meta.url));
const BATCH_DIR = `${POOL_DIR}${BATCH}/`;
const DATA_PATH = `${BATCH_DIR}data.json`;
const FIRST_PILOT_PATH = fileURLToPath(new URL("../data/pilot-v1/dataset-reviewed.json", import.meta.url));
const SECOND_PILOT_PATH = fileURLToPath(new URL("../data/pilot-v1/batch-2-draft.json", import.meta.url));
const EVALUATION_PATH = fileURLToPath(new URL("../data/routing-evaluation-v1.json", import.meta.url));

const LABELS: PilotLabel[] = [
  "profil-institusi",
  "program-studi",
  "calon-mahasiswa",
  "akademik",
  "layanan-kampus",
  "kehidupan-kampus",
  "informasi-institusi",
  "luar-topik",
];
const GROUPS: CandidateGroup[] = ["in-scope", "out-of-scope", "hard-negative"];
const STYLES = new Set(["formal", "semi-formal", "sehari-hari", "telegraphic", "typo", "campur-jawa"]);
const STATUSES = ["candidate_pending_quality_review", "candidate_quality_reviewed_pending_freeze"];

/** Target komposisi per batch. Batch baru boleh berbeda, ubah di sini. */
const TARGET = {
  totalItems: 80,
  itemsPerLabel: 10,
  inScope: 56,
  outOfScope: 8,
  hardNegative: 16,
  hardNegativePerLabel: 2,
};

function isLabel(value: unknown): value is PilotLabel {
  return typeof value === "string" && LABELS.includes(value as PilotLabel);
}

function fail(message: string): never {
  throw new Error(message);
}

async function otherBatchPaths(): Promise<string[]> {
  const entries = await readdir(POOL_DIR, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isDirectory() && /^batch-\d+$/.test(entry.name) && entry.name !== BATCH)
    .map((entry) => `${POOL_DIR}${entry.name}/data.json`)
    .sort();
}

function loadSimpleItems(raw: string): SimpleItem[] {
  const parsed = JSON.parse(raw) as SimpleDataset | SimpleItem[];
  if (Array.isArray(parsed)) return parsed;
  return Array.isArray(parsed.items) ? parsed.items : [];
}

async function main(): Promise<void> {
  let raw: string;
  try {
    raw = await readFile(DATA_PATH, "utf8");
  } catch {
    fail(`Data batch tidak ditemukan: ${DATA_PATH}`);
  }

  const candidate = JSON.parse(raw) as Partial<CandidateDataset>;
  const firstPilot = loadSimpleItems(await readFile(FIRST_PILOT_PATH, "utf8"));
  const secondPilot = loadSimpleItems(await readFile(SECOND_PILOT_PATH, "utf8"));
  const evaluation = loadSimpleItems(await readFile(EVALUATION_PATH, "utf8"));
  const otherBatches: SimpleItem[] = [];
  for (const path of await otherBatchPaths()) {
    otherBatches.push(...loadSimpleItems(await readFile(path, "utf8")));
  }

  if (!candidate.meta || candidate.meta.taxonomy_version !== "taxonomy-v1") {
    fail("Batch harus memiliki meta.taxonomy_version = taxonomy-v1.");
  }
  if (!String(candidate.meta.dataset_version).startsWith("training-v1-candidate-")) {
    fail("meta.dataset_version harus diawali training-v1-candidate-.");
  }
  if (!STATUSES.includes(candidate.meta.status)) {
    fail(`Status batch tidak dikenal: ${candidate.meta.status}`);
  }
  if (typeof candidate.meta.generated_by !== "string" || candidate.meta.generated_by.trim() === "") {
    fail("Batch harus mencatat meta.generated_by (model pembuat).");
  }
  if (!Array.isArray(candidate.meta.reviewed_by) || candidate.meta.reviewed_by.length === 0) {
    fail("Batch harus mencatat meta.reviewed_by minimal satu pemeriksa.");
  }
  if (typeof candidate.meta.review_independence !== "string" || candidate.meta.review_independence.trim() === "") {
    fail("Batch harus mencatat meta.review_independence (jenis pemeriksaan).");
  }
  if (!Array.isArray(candidate.items) || candidate.items.length !== TARGET.totalItems) {
    fail(`Batch ${BATCH} harus memiliki tepat ${TARGET.totalItems} item.`);
  }

  const errors: string[] = [];
  const ids = new Set<string>();
  const texts = new Set<string>();
  const counts = new Map<PilotLabel, number>(LABELS.map((label) => [label, 0]));
  const hardNegativeCounts = new Map<PilotLabel, number>(LABELS.map((label) => [label, 0]));
  const groups = new Map<CandidateGroup, number>(GROUPS.map((group) => [group, 0]));
  const externalItems = [...firstPilot, ...secondPilot, ...evaluation, ...otherBatches];
  const externalIds = new Set(externalItems.map((item) => item.id));
  const externalTexts = new Set(externalItems.map((item) => item.text));

  for (const [index, item] of candidate.items.entries()) {
    const name = item?.id || `item-${index + 1}`;
    if (!item || typeof item !== "object") {
      errors.push(`${name}: bukan objek`);
      continue;
    }
    if (!item.id || ids.has(item.id)) errors.push(`${name}: ID kosong atau duplikat`);
    if (!item.text || texts.has(item.text)) errors.push(`${name}: teks kosong atau duplikat`);
    if (externalIds.has(item.id)) errors.push(`${name}: ID bertabrakan dengan pilot/evaluation set atau batch lain`);
    if (externalTexts.has(item.text)) errors.push(`${name}: teks bertabrakan dengan pilot/evaluation set atau batch lain`);
    if (!isLabel(item.label)) errors.push(`${name}: label tidak sah`);
    if (!GROUPS.includes(item.group)) errors.push(`${name}: group tidak sah`);
    if (!STYLES.has(item.style)) errors.push(`${name}: style tidak sah`);
    if (!item.source) errors.push(`${name}: source kosong`);
    if (item.group === "hard-negative" && (!isLabel(item.confusable_with) || item.confusable_with === item.label)) {
      errors.push(`${name}: hard-negative harus memiliki confusable_with yang berbeda dan sah`);
    }
    if (item.group !== "hard-negative" && item.confusable_with !== undefined) {
      errors.push(`${name}: confusable_with hanya boleh pada hard-negative`);
    }
    ids.add(item.id);
    texts.add(item.text);
    if (isLabel(item.label)) {
      counts.set(item.label, (counts.get(item.label) ?? 0) + 1);
      if (item.group === "hard-negative") {
        hardNegativeCounts.set(item.label, (hardNegativeCounts.get(item.label) ?? 0) + 1);
      }
    }
    if (GROUPS.includes(item.group)) groups.set(item.group, (groups.get(item.group) ?? 0) + 1);
  }

  for (const label of LABELS) {
    if (counts.get(label) !== TARGET.itemsPerLabel) {
      errors.push(`${label}: harus ${TARGET.itemsPerLabel} item, ditemukan ${counts.get(label)}`);
    }
    if (hardNegativeCounts.get(label) !== TARGET.hardNegativePerLabel) {
      errors.push(`${label}: harus ${TARGET.hardNegativePerLabel} hard-negative, ditemukan ${hardNegativeCounts.get(label)}`);
    }
  }
  if (groups.get("in-scope") !== TARGET.inScope) {
    errors.push(`in-scope: harus ${TARGET.inScope}, ditemukan ${groups.get("in-scope")}`);
  }
  if (groups.get("out-of-scope") !== TARGET.outOfScope) {
    errors.push(`out-of-scope: harus ${TARGET.outOfScope}, ditemukan ${groups.get("out-of-scope")}`);
  }
  if (groups.get("hard-negative") !== TARGET.hardNegative) {
    errors.push(`hard-negative: harus ${TARGET.hardNegative}, ditemukan ${groups.get("hard-negative")}`);
  }

  if (errors.length > 0) {
    console.error(`training-v1 ${BATCH} validation: FAIL`);
    for (const error of errors) console.error(`- ${error}`);
    process.exitCode = 1;
    return;
  }

  console.log(`training-v1 ${BATCH} validation: PASS`);
  console.log(`file: ${DATA_PATH}`);
  console.log(`items: ${candidate.items.length}`);
  console.log(`unique IDs: ${ids.size}`);
  console.log(`unique texts: ${texts.size}`);
  console.log("cross-set exact ID/text collisions: 0");
  console.log(`other batches compared: ${otherBatches.length > 0 ? "yes" : "none"}`);
  for (const label of LABELS) console.log(`${label}: ${counts.get(label)} (hard-negative ${hardNegativeCounts.get(label)})`);
  for (const group of GROUPS) console.log(`${group}: ${groups.get(group)}`);
  console.log(`status: ${candidate.meta.status}`);
}

main().catch((error: unknown) => {
  console.error(`training-v1 ${BATCH} validation: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
