/**
 * Build the multi-reviewer review board for one candidate training batch.
 *
 * The board replaces the old human review sheet. It holds one table per
 * label, one column per reviewer, and a choice cell where the human ticks
 * which source they accept for each item.
 *
 * Usage: node scripts/build-training-v1-board.ts [batch-002]
 */

import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

import type { Label, ReviewerDecision, ReviewerFile } from "../src/lib/board-format.ts";
import {
  batchDir,
  checkGrounding,
  knowledgeRoot,
  loadCoverage,
  loadKnowledge,
  type Grounding,
} from "../src/lib/board-grounding.ts";
import {
  renderBoardMarkdown,
  type BoardChoice,
  type BoardGrounding,
  type BoardRow,
  type ExistingChoices,
} from "../src/lib/board-markdown.ts";

type CandidateItem = {
  id: string;
  text: string;
  label: Label;
  group: string;
  style: string;
  confusable_with?: Label;
  source?: string;
};

type CandidateDataset = {
  meta: { dataset_version: string; generated_by?: string; [key: string]: unknown };
  items: CandidateItem[];
};

type ReviewerSlot = {
  code: string;
  reviewer: string;
  file: string;
  reviewedAt: string;
  reviewType: string;
  generatorIsReviewer: boolean;
  decisions: Map<string, ReviewerDecision>;
};

const BATCH = process.argv[2] ?? "batch-002";
const REPO_ROOT = fileURLToPath(new URL("../", import.meta.url));
const BATCH_DIR = batchDir(REPO_ROOT, BATCH);
const REVIEWS_DIR = join(BATCH_DIR, "reviews");

async function loadReviewers(): Promise<ReviewerSlot[]> {
  const entries = await readdir(REVIEWS_DIR, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile() && entry.name.startsWith("llm-") && entry.name.endsWith(".json"))
    .map((entry) => entry.name)
    .sort();

  const slots: ReviewerSlot[] = [];
  for (const file of files) {
    const raw = JSON.parse(await readFile(join(REVIEWS_DIR, file), "utf8")) as ReviewerFile;
    const decisions = new Map<string, ReviewerDecision>();
    for (const decision of raw.decisions ?? []) {
      decisions.set(decision.item_id, decision);
    }
    slots.push({
      code: `R${slots.length + 1}`,
      reviewer: raw.reviewer,
      file,
      reviewedAt: raw.reviewed_at,
      reviewType: raw.review_type,
      generatorIsReviewer: raw.generator_is_reviewer === true,
      decisions,
    });
  }
  return slots;
}

/**
 * Read the human choices so they survive a rebuild.
 *
 * The JSON decisions file is the source of truth. The markdown is a derived
 * copy, so reading it back would let a stale tick survive after the decision
 * was cleared.
 */
async function readExistingBoard(): Promise<ExistingChoices> {
  const existing: ExistingChoices = new Map();
  let raw: string;
  try {
    raw = await readFile(join(REVIEWS_DIR, "board-decisions.json"), "utf8");
  } catch {
    return existing;
  }

  let parsed: { decisions?: { item_id: string; chosen_source?: string; human_note?: string }[] };
  try {
    parsed = JSON.parse(raw) as typeof parsed;
  } catch {
    return existing;
  }

  for (const decision of parsed.decisions ?? []) {
    existing.set(decision.item_id, {
      chosen_source: decision.chosen_source ?? "",
      human_note: decision.human_note ?? "",
    });
  }
  return existing;
}

async function main(): Promise<void> {
  const dataset = JSON.parse(await readFile(join(BATCH_DIR, "data.json"), "utf8")) as CandidateDataset;
  const knowledge = await loadKnowledge(knowledgeRoot(REPO_ROOT));

  let coverage = new Map<string, { note: string; status?: string }>();
  try {
    coverage = await loadCoverage(join(REVIEWS_DIR, "knowledge-coverage.json"));
  } catch {
    console.warn("knowledge-coverage.json tidak ditemukan, kolom dukungan knowledge diisi kosong.");
  }

  const reviewers = await loadReviewers();
  if (reviewers.length === 0) {
    throw new Error("Tidak ada berkas review LLM di folder reviews.");
  }

  const grounding = new Map<string, BoardGrounding>();
  for (const item of dataset.items) {
    const note = coverage.get(item.id);
    const result: Grounding = checkGrounding(item, note?.note ?? "", note?.status, knowledge);
    grounding.set(item.id, {
      item_id: item.id,
      status: result.status,
      detail: result.detail,
    });
  }

  const existing = await readExistingBoard();
  const rows: BoardRow[] = dataset.items.map((item) => ({
    id: item.id,
    text: item.text,
    label: item.label,
    group: item.group,
    style: item.style,
    confusable_with: item.confusable_with,
  }));

  const decidedCount = [...existing.values()].filter((choice) => choice.chosen_source).length;
  const needsAttention = dataset.items.filter((item) => {
    const status = grounding.get(item.id)?.status;
    return status === "label_not_in_routing" || status === "no_knowledge_match";
  }).length;

  const markdown = renderBoardMarkdown({
    batch: BATCH,
    datasetVersion: dataset.meta.dataset_version,
    generatedBy: dataset.meta.generated_by ?? "tidak tercatat",
    rows,
    reviewers: reviewers.map((slot) => ({
      code: slot.code,
      reviewer: slot.reviewer,
      reviewed_at: slot.reviewedAt,
      review_type: slot.reviewType,
      generator_is_reviewer: slot.generatorIsReviewer,
    })),
    grounding,
    reviewerColumns: reviewers.map((slot) => slot.code),
    existing,
    decidedCount,
    pendingCount: rows.length - decidedCount,
    needsAttention,
  });

  const outputPath = join(REVIEWS_DIR, "board.md");
  await writeFile(outputPath, markdown, "utf8");

  console.log(`board ditulis: ${outputPath}`);
  console.log(`item: ${rows.length}`);
  console.log(`reviewer: ${reviewers.map((slot) => slot.code).join(", ")}`);
  console.log(`keputusan tersimpan: ${decidedCount}`);
  const counts = new Map<string, number>();
  for (const item of dataset.items) {
    const status = grounding.get(item.id)?.status ?? "no_knowledge_match";
    counts.set(status, (counts.get(status) ?? 0) + 1);
  }
  for (const [status, count] of counts) {
    console.log(`grounding ${status}: ${count}`);
  }
}

main().catch((error: unknown) => {
  console.error(
    `training-v1 ${BATCH} board build failed: ${error instanceof Error ? error.message : String(error)}`,
  );
  process.exitCode = 1;
});
