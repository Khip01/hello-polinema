/**
 * Knowledge-base verification (advisory).
 *
 * - Error: a required field is empty (id, title, topic, routingTopics, tags,
 *   content, source), or routingTopics contains an unknown value. Exit code 1.
 * - Warning: summary is empty. Summary is optional but strongly recommended
 *   to reduce unsupported follow-up suggestions. Exit code 0.
 *
 * Run: npm run verify:knowledge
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
      errors.push(`${rel}: invalid JSON`);
      continue;
    }

    if (typeof parsed !== "object" || parsed === null) {
      errors.push(`${rel}: JSON root is not an object`);
      continue;
    }

    const item = parsed as Record<string, unknown>;

    for (const key of REQUIRED) {
      const value = item[key];
      const empty =
        value === undefined ||
        (typeof value === "string" && value.trim() === "") ||
        (Array.isArray(value) && value.length === 0);
      if (empty) errors.push(`${rel}: field "${key}" is empty`);
    }

    const topicValue = item["topic"];
    if (typeof topicValue !== "string" || topicValue.trim() === "") {
      errors.push(`${rel}: detail topic must be a string`);
    }

    const routingTopics = item["routingTopics"];
    if (
      !Array.isArray(routingTopics) ||
      routingTopics.length === 0 ||
      routingTopics.some((route) => typeof route !== "string" || !TOPIC_LABELS.includes(route))
    ) {
      errors.push(`${rel}: routingTopics must contain known labels`);
    }

    const summary = item["summary"];
    if (typeof summary !== "string" || summary.trim() === "") {
      warnings.push(`${rel}: missing "summary"; follow-up generation will use the title only`);
    }

    if (item["currentInfoWarning"] === true) {
      for (const key of ["retrievedAt", "lastReviewed", "reviewInterval", "freshness"]) {
        const value = item[key];
        if (typeof value !== "string" || value.trim() === "") {
          errors.push(`${rel}: ${key} is required when currentInfoWarning=true`);
        }
      }
    }
  }
}

console.log(`Knowledge base: ${KNOWLEDGE_DIR}`);
console.log(`Checked: ${total} files (${topics.length} topic folders)`);
console.log(`Errors: ${errors.length}, warnings: ${warnings.length}`);

for (const line of errors) console.log(`ERROR   ${line}`);
for (const line of warnings) console.log(`WARNING ${line}`);

if (errors.length > 0) {
  console.log("\nKnowledge base verification FAILED. Fix the errors above.");
  process.exit(1);
}

if (warnings.length > 0) {
  console.log('\nKnowledge base is valid. Add "summary" to the files above for better follow-up generation.');
} else {
  console.log("\nKnowledge base is complete. Every file has a summary.");
}
