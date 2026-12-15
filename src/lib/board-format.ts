/**
 * Shared format helpers for the training-v1 multi-reviewer board.
 *
 * The board is a markdown table where each reviewer owns one column and the
 * human picks one source per item with checkboxes. These helpers keep the
 * builder and the collector reading and writing exactly the same format.
 */

export const LABELS = [
  "profil-institusi",
  "program-studi",
  "calon-mahasiswa",
  "akademik",
  "layanan-kampus",
  "kehidupan-kampus",
  "informasi-institusi",
  "luar-topik",
] as const;

export type Label = (typeof LABELS)[number];

export type ReviewDecision =
  | "accept"
  | "rewrite"
  | "change_label"
  | "change_group"
  | "delete"
  | "flag_outlier";

export const DECISION_TEXT: Record<ReviewDecision, string> = {
  accept: "terima",
  rewrite: "tulis ulang",
  change_label: "ubah label",
  change_group: "ubah group",
  delete: "hapus",
  flag_outlier: "tandai outlier",
};

/** One reviewer decision, as stored in reviews/llm-<model>.json */
export type ReviewerDecision = {
  item_id: string;
  current_label: string;
  current_group: string;
  current_style: string;
  decision: ReviewDecision;
  final_label_recommendation: string;
  final_group_recommendation: string;
  suggested_text: string | null;
  /** Proposed distractor label for hard-negative items. */
  final_confusable_with?: string | null;
  /** Alternate spelling used by some reviewer files. */
  proposed_confusable_with?: string | null;
  reason: string;
  severity: string;
};

/** One reviewer file, as stored in reviews/llm-<model>.json */
export type ReviewerFile = {
  reviewer: string;
  reviewed_at: string;
  review_type: string;
  reviewer_independence?: string;
  generator?: string;
  generator_is_reviewer?: boolean;
  prior_reviews_read?: string[];
  bias_declaration?: string;
  decisions: ReviewerDecision[];
};

/** The generator option in the choice cell means: keep data.json as it is. */
export const GENERATOR_CODE = "Gen";

/** Matches one checkbox inside the choice cell, for example `R1 [x]`. */
const CHECKBOX_PATTERN = /([A-Za-z0-9]+)\s*\[([ xX])\]/g;

/**
 * Split a markdown table row into cells, honouring escaped pipes.
 * The outer pipes of the row are not treated as cell separators.
 */
export function splitRow(line: string): string[] {
  const trimmed = line.trim();
  const body = trimmed.startsWith("|") ? trimmed.slice(1) : trimmed;
  const withoutTail = body.endsWith("|") ? body.slice(0, -1) : body;

  const cells: string[] = [];
  let current = "";
  for (let index = 0; index < withoutTail.length; index += 1) {
    const character = withoutTail[index];
    if (character === "\\" && withoutTail[index + 1] === "|") {
      current += "|";
      index += 1;
      continue;
    }
    if (character === "|") {
      cells.push(current);
      current = "";
      continue;
    }
    current += character;
  }
  cells.push(current);
  return cells.map((cell) => cell.trim());
}

/** Make a value safe to place inside a markdown table cell. */
export function escapeCell(value: string): string {
  return value.replace(/\r?\n/g, " ").replace(/\|/g, "\\|");
}

/** Read every checkbox in a choice cell, keyed by its code. */
export function parseChoiceCell(cell: string): Map<string, boolean> {
  const choices = new Map<string, boolean>();
  for (const match of cell.matchAll(CHECKBOX_PATTERN)) {
    choices.set(match[1] ?? "", (match[2] ?? " ").toLowerCase() === "x");
  }
  return choices;
}

/** Render the choice cell: one checkbox per source, `Gen` first. */
export function renderChoiceCell(codes: string[], checked: Map<string, boolean>): string {
  return codes
    .map((code) => `${code} [${checked.get(code) === true ? "x" : " "}]`)
    .join("; ");
}

/** Shorten a reason to a single readable line for the board cell. */
export function shortenReason(reason: string, limit = 150): string {
  const flat = reason.replace(/\s+/g, " ").trim();
  if (flat.length <= limit) return flat;
  const cut = flat.slice(0, limit);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > limit * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}...`;
}

/** Compact per-reviewer cell: decision, proposal, and a short reason. */
export function renderReviewerCell(decision: ReviewerDecision | undefined): string {
  if (!decision) return "tidak ada";
  const parts: string[] = [DECISION_TEXT[decision.decision] ?? decision.decision];
  if (decision.decision === "change_label") {
    parts.push(`label ${decision.final_label_recommendation}`);
  }
  if (decision.decision === "change_group") {
    parts.push(`group ${decision.final_group_recommendation}`);
  }
  if (decision.decision === "rewrite" && decision.suggested_text) {
    parts.push(`teks: ${decision.suggested_text}`);
  }
  if (decision.decision === "delete") {
    parts.push("hapus item");
  }
  if (decision.decision === "flag_outlier") {
    parts.push("perlu keputusan peneliti");
  }
  const reason = shortenReason(decision.reason);
  if (reason) parts.push(reason);
  return parts.join(" | ");
}
