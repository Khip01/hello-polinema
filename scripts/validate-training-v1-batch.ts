import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

/**
 * Validate the structure of one candidate training batch.
 * Usage: node scripts/validate-training-v1-batch.ts [batch-001]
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

type CompositionTarget = {
  totalItems: number;
  itemsPerLabel: Record<PilotLabel, number>;
  inScope: number;
  outOfScope: number;
  hardNegative: number;
  hardNegativePerLabel: Record<PilotLabel, number>;
};

function uniformTarget(): CompositionTarget {
  return {
    totalItems: 80,
    itemsPerLabel: Object.fromEntries(LABELS.map((label) => [label, 10])) as Record<PilotLabel, number>,
    inScope: 56,
    outOfScope: 8,
    hardNegative: 16,
    hardNegativePerLabel: Object.fromEntries(LABELS.map((label) => [label, 2])) as Record<PilotLabel, number>,
  };
}

/**
 * Expected composition is fixed per batch. batch-002, batch-003, batch-004,
 * batch-005, batch-006, batch-008, and batch-009 changed after human review
 * because the knowledge that answers some items belongs to another area.
 * batch-007 kept the uniform composition after review. The reviewed
 * composition is pinned here so an accidental edit still fails validation.
 */
const TARGETS: Record<string, CompositionTarget> = {
  "batch-001": uniformTarget(),
  "batch-002": {
    totalItems: 80,
    itemsPerLabel: {
      "profil-institusi": 9,
      "program-studi": 8,
      "calon-mahasiswa": 11,
      "akademik": 11,
      "layanan-kampus": 11,
      "kehidupan-kampus": 10,
      "informasi-institusi": 10,
      "luar-topik": 10,
    },
    inScope: 56,
    outOfScope: 8,
    hardNegative: 16,
    hardNegativePerLabel: {
      "profil-institusi": 1,
      "program-studi": 1,
      "calon-mahasiswa": 3,
      "akademik": 2,
      "layanan-kampus": 3,
      "kehidupan-kampus": 2,
      "informasi-institusi": 2,
      "luar-topik": 2,
    },
  },
  "batch-003": {
    totalItems: 80,
    itemsPerLabel: {
      "profil-institusi": 10,
      "program-studi": 10,
      "calon-mahasiswa": 11,
      "akademik": 9,
      "layanan-kampus": 11,
      "kehidupan-kampus": 10,
      "informasi-institusi": 9,
      "luar-topik": 10,
    },
    inScope: 56,
    outOfScope: 8,
    hardNegative: 16,
    hardNegativePerLabel: {
      "profil-institusi": 2,
      "program-studi": 2,
      "calon-mahasiswa": 3,
      "akademik": 1,
      "layanan-kampus": 2,
      "kehidupan-kampus": 2,
      "informasi-institusi": 2,
      "luar-topik": 2,
    },
  },
  "batch-004": {
    totalItems: 80,
    itemsPerLabel: {
      "profil-institusi": 10,
      "program-studi": 10,
      "calon-mahasiswa": 7,
      "akademik": 10,
      "layanan-kampus": 13,
      "kehidupan-kampus": 9,
      "informasi-institusi": 11,
      "luar-topik": 10,
    },
    inScope: 56,
    outOfScope: 8,
    hardNegative: 16,
    hardNegativePerLabel: {
      "profil-institusi": 2,
      "program-studi": 1,
      "calon-mahasiswa": 1,
      "akademik": 1,
      "layanan-kampus": 5,
      "kehidupan-kampus": 1,
      "informasi-institusi": 3,
      "luar-topik": 2,
    },
  },
  "batch-005": {
    totalItems: 80,
    itemsPerLabel: {
      "profil-institusi": 10,
      "program-studi": 11,
      "calon-mahasiswa": 8,
      "akademik": 10,
      "layanan-kampus": 12,
      "kehidupan-kampus": 9,
      "informasi-institusi": 10,
      "luar-topik": 10,
    },
    inScope: 56,
    outOfScope: 8,
    hardNegative: 16,
    hardNegativePerLabel: {
      "profil-institusi": 2,
      "program-studi": 2,
      "calon-mahasiswa": 1,
      "akademik": 2,
      "layanan-kampus": 3,
      "kehidupan-kampus": 2,
      "informasi-institusi": 2,
      "luar-topik": 2,
    },
  },
  "batch-006": {
    totalItems: 80,
    itemsPerLabel: {
      "profil-institusi": 10,
      "program-studi": 10,
      "calon-mahasiswa": 10,
      "akademik": 11,
      "layanan-kampus": 10,
      "kehidupan-kampus": 11,
      "informasi-institusi": 10,
      "luar-topik": 8,
    },
    inScope: 56,
    outOfScope: 8,
    hardNegative: 16,
    hardNegativePerLabel: {
      "profil-institusi": 2,
      "program-studi": 2,
      "calon-mahasiswa": 2,
      "akademik": 3,
      "layanan-kampus": 2,
      "kehidupan-kampus": 3,
      "informasi-institusi": 2,
      "luar-topik": 0,
    },
  },
  "batch-007": uniformTarget(),
  "batch-008": {
    totalItems: 80,
    itemsPerLabel: {
      "profil-institusi": 9,
      "program-studi": 11,
      "calon-mahasiswa": 10,
      "akademik": 10,
      "layanan-kampus": 10,
      "kehidupan-kampus": 10,
      "informasi-institusi": 10,
      "luar-topik": 10,
    },
    inScope: 56,
    outOfScope: 8,
    hardNegative: 16,
    hardNegativePerLabel: {
      "profil-institusi": 1,
      "program-studi": 3,
      "calon-mahasiswa": 2,
      "akademik": 2,
      "layanan-kampus": 2,
      "kehidupan-kampus": 2,
      "informasi-institusi": 2,
      "luar-topik": 2,
    },
  },
  "batch-009": {
    totalItems: 80,
    itemsPerLabel: {
      "profil-institusi": 10,
      "program-studi": 10,
      "calon-mahasiswa": 10,
      "akademik": 10,
      "layanan-kampus": 11,
      "kehidupan-kampus": 9,
      "informasi-institusi": 10,
      "luar-topik": 10,
    },
    inScope: 56,
    outOfScope: 8,
    hardNegative: 16,
    hardNegativePerLabel: {
      "profil-institusi": 2,
      "program-studi": 2,
      "calon-mahasiswa": 2,
      "akademik": 2,
      "layanan-kampus": 3,
      "kehidupan-kampus": 1,
      "informasi-institusi": 2,
      "luar-topik": 2,
    },
  },
};

const TARGET = TARGETS[BATCH] ?? uniformTarget();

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
    fail(`Batch data not found: ${DATA_PATH}`);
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
    fail("The batch must set meta.taxonomy_version to taxonomy-v1.");
  }
  if (!String(candidate.meta.dataset_version).startsWith("training-v1-candidate-")) {
    fail("meta.dataset_version must start with training-v1-candidate-.");
  }
  if (!STATUSES.includes(candidate.meta.status)) {
    fail(`Unknown batch status: ${candidate.meta.status}`);
  }
  if (typeof candidate.meta.generated_by !== "string" || candidate.meta.generated_by.trim() === "") {
    fail("The batch must record meta.generated_by (the generating model).");
  }
  if (!Array.isArray(candidate.meta.reviewed_by) || candidate.meta.reviewed_by.length === 0) {
    fail("The batch must record at least one meta.reviewed_by reviewer.");
  }
  if (typeof candidate.meta.review_independence !== "string" || candidate.meta.review_independence.trim() === "") {
    fail("The batch must record meta.review_independence (review type).");
  }
  if (!Array.isArray(candidate.items) || candidate.items.length !== TARGET.totalItems) {
    fail(`Batch ${BATCH} must contain exactly ${TARGET.totalItems} items.`);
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
      errors.push(`${name}: expected an object`);
      continue;
    }
    if (!item.id || ids.has(item.id)) errors.push(`${name}: empty or duplicate ID`);
    if (!item.text || texts.has(item.text)) errors.push(`${name}: empty or duplicate text`);
    if (externalIds.has(item.id)) errors.push(`${name}: ID collides with a pilot, evaluation, or other batch item`);
    if (externalTexts.has(item.text)) errors.push(`${name}: text collides with a pilot, evaluation, or other batch item`);
    if (!isLabel(item.label)) errors.push(`${name}: invalid label`);
    if (!GROUPS.includes(item.group)) errors.push(`${name}: invalid group`);
    if (!STYLES.has(item.style)) errors.push(`${name}: invalid style`);
    if (!item.source) errors.push(`${name}: empty source`);
    if (item.group === "hard-negative" && (!isLabel(item.confusable_with) || item.confusable_with === item.label)) {
      errors.push(`${name}: hard-negative must have a different valid confusable_with label`);
    }
    if (item.group !== "hard-negative" && item.confusable_with !== undefined) {
      errors.push(`${name}: confusable_with is allowed only for hard-negative items`);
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
    if (counts.get(label) !== TARGET.itemsPerLabel[label]) {
      errors.push(`${label}: expected ${TARGET.itemsPerLabel[label]} items, found ${counts.get(label)}`);
    }
    if (hardNegativeCounts.get(label) !== TARGET.hardNegativePerLabel[label]) {
      errors.push(`${label}: expected ${TARGET.hardNegativePerLabel[label]} hard-negative items, found ${hardNegativeCounts.get(label)}`);
    }
  }
  if (groups.get("in-scope") !== TARGET.inScope) {
    errors.push(`in-scope: expected ${TARGET.inScope}, found ${groups.get("in-scope")}`);
  }
  if (groups.get("out-of-scope") !== TARGET.outOfScope) {
    errors.push(`out-of-scope: expected ${TARGET.outOfScope}, found ${groups.get("out-of-scope")}`);
  }
  if (groups.get("hard-negative") !== TARGET.hardNegative) {
    errors.push(`hard-negative: expected ${TARGET.hardNegative}, found ${groups.get("hard-negative")}`);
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
