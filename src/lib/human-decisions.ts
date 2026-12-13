/**
 * Read human decisions from either review format.
 *
 * Batch-001 predates the board and stores decisions in `human.md` plus
 * `human.json`. Batch-002 uses `board.md` plus `board-decisions.json`. The
 * board app must show the real state of both, otherwise a batch that the
 * researcher already approved looks untouched.
 */

import { readFile } from "node:fs/promises";
import { join } from "node:path";

export type HumanChoice = {
  chosen_source: string;
  human_note: string;
  /** The decision as recorded by the researcher, if any. */
  decision: string;
  final_label: string | null;
  final_group: string | null;
};

export type HumanDecisionSet = {
  choices: Map<string, HumanChoice>;
  /** Where the decisions came from, for display. */
  source: "board" | "human-json" | "human-md" | "none";
  /** Items that are still waiting for the researcher. */
  pending: string[];
  note: string;
};

/** Decisions stored in the newer board format. */
async function readBoardDecisions(reviewsDir: string): Promise<HumanDecisionSet | null> {
  let raw: string;
  try {
    raw = await readFile(join(reviewsDir, "board-decisions.json"), "utf8");
  } catch {
    return null;
  }

  let parsed: {
    decisions?: {
      item_id: string;
      chosen_source?: string;
      human_note?: string;
      decision?: string;
      final_label?: string;
      final_group?: string;
    }[];
  };
  try {
    parsed = JSON.parse(raw) as typeof parsed;
  } catch {
    return null;
  }

  const choices = new Map<string, HumanChoice>();
  const pending: string[] = [];
  for (const decision of parsed.decisions ?? []) {
    if (!decision.chosen_source) {
      pending.push(decision.item_id);
      continue;
    }
    choices.set(decision.item_id, {
      chosen_source: decision.chosen_source,
      human_note: decision.human_note ?? "",
      decision: decision.decision ?? "accept",
      final_label: decision.final_label ?? null,
      final_group: decision.final_group ?? null,
    });
  }
  return { choices, source: "board", pending, note: "" };
}

/** Decisions stored in the older human.json format. */
async function readHumanJson(reviewsDir: string): Promise<HumanDecisionSet | null> {
  let raw: string;
  try {
    raw = await readFile(join(reviewsDir, "human.json"), "utf8");
  } catch {
    return null;
  }

  let parsed: {
    decisions?: {
      item_id: string;
      human_decision?: string;
      sol_decision?: string;
      final_label?: string;
      final_group?: string;
      reason?: string;
    }[];
    current_reconciliation?: { pending_item_ids?: string[]; status?: string };
  };
  try {
    parsed = JSON.parse(raw) as typeof parsed;
  } catch {
    return null;
  }

  const choices = new Map<string, HumanChoice>();
  for (const decision of parsed.decisions ?? []) {
    if (decision.human_decision !== "approved") continue;
    choices.set(decision.item_id, {
      chosen_source: "R1",
      human_note: decision.reason ?? "",
      decision: decision.sol_decision ?? "accept",
      final_label: decision.final_label ?? null,
      final_group: decision.final_group ?? null,
    });
  }

  const pending = parsed.current_reconciliation?.pending_item_ids ?? [];
  return {
    choices,
    source: "human-json",
    pending,
    note: pending.length > 0
      ? `Batch ini sudah direview manusia pada ${parsed.current_reconciliation?.status === "pending" ? "rekonsiliasi masih tertunda" : "sebelumnya"}. ${pending.length} item menunggu rekonsiliasi.`
      : "Keputusan manusia sudah tercatat.",
  };
}

/**
 * Read the decisions table from human.md.
 * This is the oldest format and the only source for items that were decided
 * in the sheet without a matching entry in human.json.
 */
async function readHumanMarkdown(
  reviewsDir: string,
  known: Map<string, HumanChoice>,
): Promise<HumanDecisionSet | null> {
  let text: string;
  try {
    text = await readFile(join(reviewsDir, "human.md"), "utf8");
  } catch {
    return null;
  }

  const choices = new Map(known);
  const pending: string[] = [];

  for (const line of text.split("\n")) {
    if (!line.startsWith("| `training-v1-candidate-")) continue;
    const cells = line.split("|").map((cell) => cell.trim());
    const itemId = (cells[1] ?? "").replace(/`/g, "");
    const decision = (cells[6] ?? "").replace(/`/g, "");
    const finalLabel = (cells[7] ?? "").replace(/`/g, "");
    const finalGroup = (cells[8] ?? "").replace(/`/g, "");
    const note = (cells[9] ?? "").trim();
    if (!itemId) continue;

    if (!decision || decision === "Belum") {
      pending.push(itemId);
      continue;
    }
    if (choices.has(itemId)) {
      const existing = choices.get(itemId)!;
      choices.set(itemId, {
        ...existing,
        human_note: existing.human_note || note,
      });
      continue;
    }
    choices.set(itemId, {
      chosen_source: "Gen",
      human_note: note,
      decision,
      final_label: finalLabel || null,
      final_group: finalGroup || null,
    });
  }

  return {
    choices,
    source: "human-md",
    pending,
    note: "Keputusan diambil dari lembar review manusia.",
  };
}

/**
 * Load the human decisions for a batch, trying the newer format first.
 */
export async function loadHumanDecisions(reviewsDir: string): Promise<HumanDecisionSet> {
  const board = await readBoardDecisions(reviewsDir);
  if (board) return board;

  const humanJson = await readHumanJson(reviewsDir);
  if (humanJson) {
    const fromSheet = await readHumanMarkdown(reviewsDir, humanJson.choices);
    if (fromSheet) {
      return {
        choices: fromSheet.choices,
        source: "human-json",
        pending: [...new Set([...humanJson.pending, ...fromSheet.pending])],
        note: humanJson.note,
      };
    }
    return humanJson;
  }

  const fromSheet = await readHumanMarkdown(reviewsDir, new Map());
  if (fromSheet) return fromSheet;

  return { choices: new Map(), source: "none", pending: [], note: "" };
}
