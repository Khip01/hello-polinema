/**
 * Pemeriksaan knowledge base (advisory).
 *
 * - Error: field wajib kosong (id, title, topic, routingTopics, tags, content,
 *   source) atau nilai routingTopics tidak dikenal. Exit code 1.
 * - Peringatan: summary kosong. Summary bersifat opsional, tapi sangat
 *   direkomendasikan untuk mengurangi halusinasi follow-up. Exit code 0.
 *
 * Jalankan: npm run verify:knowledge
 */
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const KNOWLEDGE_DIR =
  process.env["KNOWLEDGE_DIR"] ?? fileURLToPath(new URL("../knowledge/", import.meta.url));

const TOPIC_LABELS = [
  "profil-institusi",
  "program-studi",
  "calon-mahasiswa",
  "akademik",
  "layanan-kampus",
  "kehidupan-kampus",
  "informasi-institusi",
];

const REQUIRED = [
  "id",
  "title",
  "topic",
  "routingTopics",
  "tags",
  "content",
  "source",
] as const;

const errors: string[] = [];
const warnings: string[] = [];
let total = 0;

const topics = readdirSync(KNOWLEDGE_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

for (const topic of topics) {
  const topicDir = join(KNOWLEDGE_DIR, topic);
  const files = readdirSync(topicDir).filter((f) => f.endsWith(".json"));

  for (const file of files) {
    total += 1;
    const rel = `${topic}/${file}`;

    let parsed: unknown;
    try {
      parsed = JSON.parse(readFileSync(join(topicDir, file), "utf-8"));
    } catch {
      errors.push(`${rel}: JSON tidak valid`);
      continue;
    }

    if (typeof parsed !== "object" || parsed === null) {
      errors.push(`${rel}: isi bukan objek JSON`);
      continue;
    }

    const item = parsed as Record<string, unknown>;

    for (const key of REQUIRED) {
      const value = item[key];
      const empty =
        value === undefined ||
        (typeof value === "string" && value.trim() === "") ||
        (Array.isArray(value) && value.length === 0);
      if (empty) errors.push(`${rel}: field "${key}" kosong`);
    }

    const topicValue = item["topic"];
    if (typeof topicValue !== "string" || topicValue.trim() === "") {
      errors.push(`${rel}: topic detail harus berupa string`);
    }

    const routingTopics = item["routingTopics"];
    if (
      !Array.isArray(routingTopics) ||
      routingTopics.length === 0 ||
      routingTopics.some((route) => typeof route !== "string" || !TOPIC_LABELS.includes(route))
    ) {
      errors.push(`${rel}: routingTopics harus berisi label yang dikenal`);
    }

    const summary = item["summary"];
    if (typeof summary !== "string" || summary.trim() === "") {
      warnings.push(`${rel}: belum ada "summary", generator follow-up memakai judul saja`);
    }

    if (item["currentInfoWarning"] === true) {
      for (const key of ["retrievedAt", "lastReviewed", "reviewInterval", "freshness"]) {
        const value = item[key];
        if (typeof value !== "string" || value.trim() === "") {
          errors.push(`${rel}: ${key} wajib diisi saat currentInfoWarning=true`);
        }
      }
    }
  }
}

console.log(`Knowledge base: ${KNOWLEDGE_DIR}`);
console.log(`Diperiksa: ${total} file (${topics.length} folder topik)`);
console.log(`Error: ${errors.length}, peringatan: ${warnings.length}`);

for (const line of errors) console.log(`ERROR   ${line}`);
for (const line of warnings) console.log(`WARNING ${line}`);

if (errors.length > 0) {
  console.log("\nKnowledge base TIDAK lolos. Perbaiki error di atas.");
  process.exit(1);
}

if (warnings.length > 0) {
  console.log('\nKnowledge base valid. Tambahkan "summary" pada file di atas untuk hasil follow-up terbaik.');
} else {
  console.log("\nKnowledge base lengkap. Semua file punya summary.");
}
