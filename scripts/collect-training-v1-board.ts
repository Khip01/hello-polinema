/**
 * Collect the human decisions from the multi-reviewer review board.
 *
 * Reads `reviews/board.md`, checks that every item has exactly one ticked
 * source, and writes `reviews/board-decisions.json`. The script never edits
 * `data.json`: it only reports what would change, so the researcher can
 * approve each change before it is applied.
 *
 * Usage: node scripts/collect-training-v1-board.ts [batch-002]
 */

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

import {
  escapeCell,
  parseChoiceCell,
  splitRow,
  type Label,
  type ReviewerDecision,
  type ReviewerFile,
} from "../src/lib/board-format.ts";
import { batchDir } from "../src/lib/board-grounding.ts";
import { previewDecision } from "../src/lib/board-preview.ts";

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
  decisions: Map<string, ReviewerDecision>;
};

type HumanDecision = {
  item_id: string;
  chosen_source: string;
  chosen_reviewer: string | null;
  decision: string;
  final_text: string;
  final_label: string;
  final_group: string;
  final_confusable_with: string | null;
  reason: string;
  human_note: string;
};

const BATCH = process.argv[2] ?? "batch-002";
const REPO_ROOT = fileURLToPath(new URL("../", import.meta.url));
const BATCH_DIR = batchDir(REPO_ROOT, BATCH);
const REVIEWS_DIR = join(BATCH_DIR, "reviews");
const BOARD_PATH = join(REVIEWS_DIR, "board.md");

async function loadReviewers(): Promise<ReviewerSlot[]> {
  const { readdir } = await import("node:fs/promises");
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
      decisions,
    });
  }
  return slots;
}

/**
 * Read the board rows: item id, choice cell, and human note.
 *
 * Each label section has its own header row, so the header is tracked per
 * table. A header is recognised by its literal first column name, and it stays
 * valid until the next table starts.
 */
async function readBoardRows(): Promise<Map<string, { choice: string; note: string }>> {
  const text = await readFile(BOARD_PATH, "utf8");
  const rows = new Map<string, { choice: string; note: string }>();
  let header: string[] | null = null;

  for (const line of text.split("\n")) {
    if (!line.trim().startsWith("|")) {
      header = null;
      continue;
    }
    const cells = splitRow(line);
    if (cells.length < 2) continue;

    if ((cells[0] ?? "") === "ID") {
      header = cells;
      continue;
    }
    if (!header) continue;

    const first = cells[0] ?? "";
    if (!first.startsWith("`training-v1-candidate-")) continue;

    const choiceIndex = header.indexOf("Dipilih");
    const noteIndex = header.indexOf("Catatan");
    const id = first.replace(/`/g, "");
    rows.set(id, {
      choice: choiceIndex >= 0 ? (cells[choiceIndex] ?? "") : "",
      note: noteIndex >= 0 ? (cells[noteIndex] ?? "") : "",
    });
  }
  return rows;
}

async function main(): Promise<void> {
  const dataset = JSON.parse(await readFile(join(BATCH_DIR, "data.json"), "utf8")) as CandidateDataset;
  const reviewers = await loadReviewers();
  const rows = await readBoardRows();

  const errors: string[] = [];
  const decisions: HumanDecision[] = [];
  const pending: string[] = [];

  for (const item of dataset.items) {
    const row = rows.get(item.id);
    if (!row) {
      errors.push(`${item.id}: tidak ada baris di board.`);
      continue;
    }

    const choices = parseChoiceCell(row.choice);
    const ticked = [...choices.entries()].filter(([, value]) => value).map(([code]) => code);

    if (ticked.length === 0) {
      pending.push(item.id);
      continue;
    }
    if (ticked.length > 1) {
      errors.push(`${item.id}: lebih dari satu centang (${ticked.join(", ")}).`);
      continue;
    }

    const chosen = ticked[0] ?? "";
    const slot = reviewers.find((candidate) => candidate.code === chosen);
    const decision = slot?.decisions.get(item.id);

    let finalText = item.text;
    let finalLabel: string = item.label;
    let finalGroup: string = item.group;
    let finalConfusable: string | null = item.confusable_with ?? null;
    let action = "keep";
    let reason = "Diterima tanpa perubahan.";

    if (chosen === "Gen") {
      action = "keep";
      reason = "Peneliti memilih data.json apa adanya.";
    } else if (!slot || !decision) {
      errors.push(`${item.id}: centang "${chosen}" tidak punya reviewer yang cocok.`);
      continue;
    } else {
      const preview = previewDecision(item, decision);
      action = preview.action;
      finalText = preview.final_text;
      finalLabel = preview.final_label;
      finalGroup = preview.final_group;
      finalConfusable = preview.final_confusable_with;
      reason = preview.reason;
    }

    decisions.push({
      item_id: item.id,
      chosen_source: chosen,
      chosen_reviewer: slot?.reviewer ?? null,
      decision: action,
      final_text: finalText,
      final_label: finalLabel,
      final_group: finalGroup,
      final_confusable_with: finalConfusable,
      reason,
      human_note: row.note.trim(),
    });
  }

  if (errors.length > 0) {
    console.error(`training-v1 ${BATCH} board collect: FAIL`);
    for (const error of errors) console.error(`- ${error}`);
    process.exitCode = 1;
    return;
  }

  const output = {
    dataset_version: dataset.meta.dataset_version,
    batch: BATCH,
    collected_at: new Date().toISOString().slice(0, 10),
    status: pending.length === 0 ? "complete" : "incomplete",
    all_items_reviewed: pending.length === 0,
    pending_item_ids: pending,
    reviewers: reviewers.map((slot) => ({
      code: slot.code,
      reviewer: slot.reviewer,
      file: slot.file,
    })),
    summary: {
      total_items: dataset.items.length,
      decided: decisions.length,
      pending: pending.length,
      keep: decisions.filter((decision) => decision.decision === "accept").length,
      rewrite: decisions.filter((decision) => decision.decision === "rewrite").length,
      change_label: decisions.filter((decision) => decision.decision === "change_label").length,
      change_group: decisions.filter((decision) => decision.decision === "change_group").length,
      delete: decisions.filter((decision) => decision.decision === "delete").length,
      flag_outlier: decisions.filter((decision) => decision.decision === "flag_outlier").length,
    },
    decisions,
  };

  await writeFile(
    join(REVIEWS_DIR, "board-decisions.json"),
    `${JSON.stringify(output, null, 2)}\n`,
    "utf8",
  );

  console.log(`training-v1 ${BATCH} board collect`);
  console.log(`items: ${dataset.items.length}`);
  console.log(`keputusan terisi: ${decisions.length}`);
  console.log(`belum diputuskan: ${pending.length}`);
  if (pending.length > 0) {
    console.log(`  ${pending.slice(0, 10).join(", ")}${pending.length > 10 ? " ..." : ""}`);
  }

  const changes = decisions.filter((decision) => {
    const item = dataset.items.find((candidate) => candidate.id === decision.item_id);
    if (!item) return false;
    return (
      decision.final_text !== item.text ||
      decision.final_label !== item.label ||
      decision.final_group !== item.group ||
      decision.final_confusable_with !== (item.confusable_with ?? null)
    );
  });

  console.log("");
  console.log(`item yang akan berubah: ${changes.length}`);
  for (const change of changes) {
    const item = dataset.items.find((candidate) => candidate.id === change.item_id)!;
    console.log(`  ${change.item_id}`);
    if (change.final_text !== item.text) {
      console.log(`    text : "${item.text}" -> "${change.final_text}"`);
    }
    if (change.final_label !== item.label) {
      console.log(`    label: ${item.label} -> ${change.final_label}`);
    }
    if (change.final_group !== item.group) {
      console.log(`    group: ${item.group} -> ${change.final_group}`);
    }
    if (change.final_confusable_with !== (item.confusable_with ?? null)) {
      console.log(
        `    pengalih: ${item.confusable_with ?? "-"} -> ${change.final_confusable_with ?? "-"}`,
      );
    }
  }
  console.log("");
  console.log("data.json tidak diubah oleh skrip ini.");
  console.log("Terapkan hanya setelah persetujuan peneliti per item.");
}

main().catch((error: unknown) => {
  console.error(
    `training-v1 ${BATCH} board collect failed: ${error instanceof Error ? error.message : String(error)}`,
  );
  process.exitCode = 1;
});
