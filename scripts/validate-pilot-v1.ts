import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

type PilotLabel =
  | "profil-institusi"
  | "program-studi"
  | "calon-mahasiswa"
  | "akademik"
  | "layanan-kampus"
  | "kehidupan-kampus"
  | "informasi-institusi"
  | "luar-topik";

type PilotItem = {
  id: string;
  text: string;
  label: PilotLabel;
  group: string;
  style: string;
  source: string;
};

type PilotDataset = {
  meta: {
    status: string;
    taxonomy_version: string;
    [key: string]: unknown;
  };
  items: PilotItem[];
};

const DATASET_PATH = fileURLToPath(new URL("../data/pilot-v1/dataset-reviewed.json", import.meta.url));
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

function isLabel(value: unknown): value is PilotLabel {
  return typeof value === "string" && LABELS.includes(value as PilotLabel);
}

function fail(message: string): never {
  throw new Error(message);
}

async function main(): Promise<void> {
  const dataset = JSON.parse(await readFile(DATASET_PATH, "utf8")) as Partial<PilotDataset>;
  if (!dataset.meta || dataset.meta.taxonomy_version !== "taxonomy-v1") {
    fail("Dataset pilot harus memiliki meta.taxonomy_version = taxonomy-v1.");
  }
  if (!Array.isArray(dataset.items) || dataset.items.length === 0) {
    fail("Dataset pilot harus memiliki items yang tidak kosong.");
  }

  const ids = new Set<string>();
  const texts = new Set<string>();
  const counts = new Map<PilotLabel, number>(LABELS.map((label) => [label, 0]));
  const errors: string[] = [];

  for (const [index, item] of dataset.items.entries()) {
    if (!item || typeof item !== "object") {
      errors.push(`item ${index + 1}: bukan objek`);
      continue;
    }
    if (!item.id || ids.has(item.id)) errors.push(`${item.id || `item ${index + 1}`}: ID kosong atau duplikat`);
    if (!item.text || texts.has(item.text)) errors.push(`${item.id || `item ${index + 1}`}: teks kosong atau duplikat`);
    if (!isLabel(item.label)) errors.push(`${item.id || `item ${index + 1}`}: label tidak sah`);
    if (!item.group || !item.style || !item.source) errors.push(`${item.id || `item ${index + 1}`}: metadata item tidak lengkap`);
    ids.add(item.id);
    texts.add(item.text);
    if (isLabel(item.label)) counts.set(item.label, (counts.get(item.label) ?? 0) + 1);
  }

  for (const label of LABELS) {
    if ((counts.get(label) ?? 0) === 0) errors.push(`label tidak memiliki item: ${label}`);
  }

  if (errors.length > 0) {
    console.error("pilot-v1 validation: FAIL");
    for (const error of errors) console.error(`- ${error}`);
    process.exitCode = 1;
    return;
  }

  console.log("pilot-v1 validation: PASS");
  console.log(`dataset: ${DATASET_PATH}`);
  console.log(`status: ${dataset.meta.status}`);
  console.log(`items: ${dataset.items.length}`);
  console.log(`unique IDs: ${ids.size}`);
  console.log(`unique texts: ${texts.size}`);
  for (const label of LABELS) console.log(`  ${label}: ${counts.get(label)}`);
  console.log("semantic review: recorded, human confirmation pending");
}

main().catch((error: unknown) => {
  console.error(`pilot-v1 validation: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
