import { readFile, writeFile } from "node:fs/promises";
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

type Batch2Item = {
  id: string;
  text: string;
  label: PilotLabel | null;
  group: "hard-negative" | "ambiguous";
  style: string;
  source: string;
  confusable_with?: PilotLabel;
  candidate_labels?: PilotLabel[];
  ambiguity_reason?: string;
  expected_resolution?: "clarification_required";
};

type Batch2Dataset = {
  meta: {
    taxonomy_version: string;
    batch: string;
    [key: string]: unknown;
  };
  items: Batch2Item[];
};

type FirstBatchDataset = {
  items: Array<{ id: string; text: string }>;
};

type HumanReviewDecision = {
  item_id: string;
  group: "hard-negative" | "ambiguous";
  decision: "retain" | "clarification_required" | "label_assigned";
  final_label: PilotLabel | null;
};

type HumanReview = {
  dataset_version: string;
  status: string;
  reviewer: string;
  reviewed_at: string;
  all_items_reviewed: boolean;
  decisions: HumanReviewDecision[];
};

const BATCH2_PATH = fileURLToPath(new URL("../data/pilot-v1/batch-2-draft.json", import.meta.url));
const FIRST_BATCH_PATH = fileURLToPath(new URL("../data/pilot-v1/dataset-reviewed.json", import.meta.url));
const REPORT_PATH = fileURLToPath(new URL("../data/pilot-v1/batch-2-validation-report.json", import.meta.url));
const HUMAN_REVIEW_PATH = fileURLToPath(new URL("../data/pilot-v1/batch-2-human-review.json", import.meta.url));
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

function isBatch2Item(value: unknown): value is Batch2Item {
  return typeof value === "object" && value !== null;
}

function fail(message: string): never {
  throw new Error(message);
}

async function loadHumanReview(): Promise<HumanReview | null> {
  try {
    return JSON.parse(await readFile(HUMAN_REVIEW_PATH, "utf8")) as HumanReview;
  } catch {
    return null;
  }
}

function summarizeHumanReview(review: HumanReview | null, itemIds: Set<string>): Record<string, unknown> | "pending" {
  if (!review || review.status !== "completed" || review.dataset_version !== "pilot-v1-batch-2" || !review.all_items_reviewed) {
    return "pending";
  }
  if (!Array.isArray(review.decisions) || review.decisions.length !== itemIds.size) return "pending";
  const decisions = new Map(review.decisions.map((decision) => [decision.item_id, decision]));
  if (decisions.size !== itemIds.size || [...itemIds].some((itemId) => !decisions.has(itemId))) return "pending";
  const hardNegativeRetained = review.decisions.filter(
    (decision) => decision.group === "hard-negative" && decision.decision === "retain" && isLabel(decision.final_label),
  ).length;
  const ambiguousClarificationRequired = review.decisions.filter(
    (decision) => decision.group === "ambiguous" && decision.decision === "clarification_required" && decision.final_label === null,
  ).length;
  const ambiguousLabelAssigned = review.decisions.filter(
    (decision) => decision.group === "ambiguous" && decision.decision === "label_assigned" && isLabel(decision.final_label),
  ).length;
  if (hardNegativeRetained !== 8 || ambiguousClarificationRequired !== 7 || ambiguousLabelAssigned !== 1) return "pending";
  return {
    status: "completed",
    reviewer: review.reviewer,
    reviewed_at: review.reviewed_at,
    hard_negative_retained: hardNegativeRetained,
    ambiguous_clarification_required: ambiguousClarificationRequired,
    ambiguous_label_assigned: ambiguousLabelAssigned,
  };
}

async function main(): Promise<void> {
  const dataset = JSON.parse(await readFile(BATCH2_PATH, "utf8")) as Partial<Batch2Dataset>;
  const firstBatch = JSON.parse(await readFile(FIRST_BATCH_PATH, "utf8")) as FirstBatchDataset;
  const humanReview = await loadHumanReview();
  if (!dataset.meta || dataset.meta.taxonomy_version !== "taxonomy-v1") {
    fail("The second batch must set meta.taxonomy_version to taxonomy-v1.");
  }
  if (dataset.meta.batch !== "pilot-v1-batch-2") {
    fail("The second batch must set meta.batch to pilot-v1-batch-2.");
  }
  if (!Array.isArray(dataset.items) || dataset.items.length !== 16) {
    fail("The second batch must contain exactly 16 items.");
  }

  const ids = new Set<string>();
  const texts = new Set<string>();
  const firstIds = new Set(firstBatch.items.map((item) => item.id));
  const firstTexts = new Set(firstBatch.items.map((item) => item.text));
  const errors: string[] = [];
  let hardNegativeCount = 0;
  let ambiguousCount = 0;

  for (const [index, item] of dataset.items.entries()) {
    const name = isBatch2Item(item) && typeof item.id === "string" ? item.id : `item-${index + 1}`;
    if (!isBatch2Item(item)) {
      errors.push(`${name}: expected an object`);
      continue;
    }
    if (typeof item.id !== "string" || item.id.length === 0 || ids.has(item.id)) {
      errors.push(`${name}: empty or duplicate ID in the second batch`);
    }
    if (typeof item.text !== "string" || item.text.length === 0 || texts.has(item.text)) {
      errors.push(`${name}: empty or duplicate text in the second batch`);
    }
    if (typeof item.id === "string" && firstIds.has(item.id)) {
      errors.push(`${name}: ID already exists in the first batch`);
    }
    if (typeof item.text === "string" && firstTexts.has(item.text)) {
      errors.push(`${name}: text already exists in the first batch`);
    }
    if (!item.style || !item.source) errors.push(`${name}: incomplete item metadata`);

    if (item.group === "hard-negative") {
      hardNegativeCount += 1;
      if (!isLabel(item.label)) errors.push(`${name}: hard-negative must have a reference label`);
      if (!isLabel(item.confusable_with) || item.confusable_with === item.label) {
        errors.push(`${name}: confusable_with must be a different valid label`);
      }
    } else if (item.group === "ambiguous") {
      ambiguousCount += 1;
      if (item.label !== null) errors.push(`${name}: ambiguous items must have a null label`);
      if (
        !Array.isArray(item.candidate_labels) ||
        item.candidate_labels.length < 2 ||
        new Set(item.candidate_labels).size !== item.candidate_labels.length ||
        item.candidate_labels.some((label) => !isLabel(label))
      ) {
        errors.push(`${name}: invalid ambiguous candidate_labels`);
      }
      if (!item.ambiguity_reason || item.expected_resolution !== "clarification_required") {
        errors.push(`${name}: incomplete ambiguity reason or resolution`);
      }
    } else {
      errors.push(`${name}: group must be hard-negative or ambiguous`);
    }
    if (typeof item.id === "string") ids.add(item.id);
    if (typeof item.text === "string") texts.add(item.text);
  }

  if (hardNegativeCount !== 8) errors.push(`Expected 8 hard-negative items, found ${hardNegativeCount}`);
  if (ambiguousCount !== 8) errors.push(`Expected 8 ambiguous items, found ${ambiguousCount}`);

  if (errors.length > 0) {
    console.error("pilot-v1 batch-2 validation: FAIL");
    for (const error of errors) console.error(`- ${error}`);
    process.exitCode = 1;
    return;
  }

  const report = JSON.parse(await readFile(REPORT_PATH, "utf8")) as Record<string, unknown>;
  const humanReviewSummary = summarizeHumanReview(humanReview, ids);
  report.status = humanReviewSummary === "pending"
    ? "structural_validation_passed_semantic_review_pending_human"
    : "structural_and_human_review_completed";
  report.total_items = dataset.items.length;
  report.hard_negative_items = hardNegativeCount;
  report.ambiguous_items = ambiguousCount;
  report.exact_duplicate_ids = 0;
  report.exact_duplicate_texts = 0;
  report.cross_batch_duplicate_ids = 0;
  report.cross_batch_duplicate_texts = 0;
  report.semantic_review = "first_pass_same_session";
  report.human_review = humanReviewSummary;
  if (!report.laya_routing || typeof report.laya_routing !== "object") report.laya_routing = "not_started";
  report.ambiguous_scoring = "excluded_until_clarification_policy";
  await writeFile(REPORT_PATH, `${JSON.stringify(report, null, 2)}\n`);

  console.log("pilot-v1 batch-2 validation: PASS");
  console.log(`items: ${dataset.items.length}`);
  console.log(`hard-negative: ${hardNegativeCount}`);
  console.log(`ambiguous: ${ambiguousCount}`);
  console.log("within-batch exact duplicate IDs: 0");
  console.log("within-batch exact duplicate texts: 0");
  console.log("cross-batch exact duplicate IDs: 0");
  console.log("cross-batch exact duplicate texts: 0");
  console.log(`human review: ${humanReviewSummary === "pending" ? "pending" : "completed"}`);
}

main().catch((error: unknown) => {
  console.error(`pilot-v1 batch-2 validation: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
