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
  final_text: string | null;
  final_label: string | null;
  final_group: string | null;
  final_confusable_with: string | null;
};

export type HumanDecisionSet = {
  choices: Map<string, HumanChoice>;
  /** Where the decisions came from, for display. */
  source: "board" | "human-json" | "human-md" | "none";
  /** Items that are still waiting for the researcher. */
  pending: string[];
  /** Notes recorded without a chosen source, keyed by item id. */
  notes: Map<string, string>;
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
      final_text?: string;
      final_label?: string;
      final_group?: string;
      final_confusable_with?: string | null;
    }[];
  };
  try {
    parsed = JSON.parse(raw) as typeof parsed;
  } catch {
    return null;
  }

  const choices = new Map<string, HumanChoice>();
  const pending: string[] = [];
  const notes = new Map<string, string>();
  for (const decision of parsed.decisions ?? []) {
    if (!decision.chosen_source) {
      pending.push(decision.item_id);
      if (decision.human_note) notes.set(decision.item_id, decision.human_note);
      continue;
    }
    choices.set(decision.item_id, {
      chosen_source: decision.chosen_source,
      human_note: decision.human_note ?? "",
      decision: decision.decision ?? "accept",
      final_text: decision.final_text ?? null,
      final_label: decision.final_label ?? null,
      final_group: decision.final_group ?? null,
      final_confusable_with: decision.final_confusable_with ?? null,
    });
  }
  return { choices, source: "board", pending, notes, note: "" };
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
      final_text?: string;
      final_label?: string;
      final_group?: string;
      final_confusable_with?: string | null;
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
      final_text: decision.final_text ?? null,
      final_label: decision.final_label ?? null,
      final_group: decision.final_group ?? null,
      final_confusable_with: decision.final_confusable_with ?? null,
    });
  }

  const pending = parsed.current_reconciliation?.pending_item_ids ?? [];
  return {
    choices,
    source: "human-json",
    pending,
    notes: new Map(),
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
    const finalConfusable = (cells[5] ?? "").replace(/`/g, "");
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
      final_text: null,
      final_label: finalLabel || null,
      final_group: finalGroup || null,
      final_confusable_with: finalConfusable && finalConfusable !== "-" ? finalConfusable : null,
    });
  }

  return {
    choices,
    source: "human-md",
    pending,
    notes: new Map(),
    note: "Keputusan diambil dari lembar review manusia.",
  };
}

/** Decisions from the pre-board formats: human.json first, then human.md. */
async function readLegacyDecisions(reviewsDir: string): Promise<HumanDecisionSet | null> {
  const humanJson = await readHumanJson(reviewsDir);
  if (humanJson) {
    const fromSheet = await readHumanMarkdown(reviewsDir, humanJson.choices);
    if (fromSheet) {
      return {
        choices: fromSheet.choices,
        source: "human-json",
        pending: [...new Set([...humanJson.pending, ...fromSheet.pending])],
        notes: new Map(),
        note: humanJson.note,
      };
    }
    return humanJson;
  }

  return readHumanMarkdown(reviewsDir, new Map());
}

/**
 * Load the human decisions for a batch.
 *
 * Batch-001 keeps its decisions in `human.md` plus `human.json`. As soon as the
 * researcher edits that batch from the board, a `board-decisions.json` also
 * exists. Both are merged instead of one replacing the other, otherwise the
 * older recorded decisions would disappear from the screen. The board file wins
 * per item, the legacy record fills the rest.
 */
export async function loadHumanDecisions(reviewsDir: string): Promise<HumanDecisionSet> {
  const board = await readBoardDecisions(reviewsDir);
  const legacy = await readLegacyDecisions(reviewsDir);

  if (board && legacy) {
    const choices = new Map(legacy.choices);
    for (const [id, choice] of board.choices) choices.set(id, choice);
    // A note saved without a chosen source still belongs to the item.
    for (const [id, itemNote] of board.notes) {
      const existing = choices.get(id);
      if (existing) choices.set(id, { ...existing, human_note: itemNote });
    }
    const decided = new Set(choices.keys());
    const pending = [...new Set([...legacy.pending, ...board.pending])].filter(
      (id) => !decided.has(id),
    );
    return {
      choices,
      source: "board",
      pending,
      notes: board.notes,
      note: legacy.note || board.note,
    };
  }

  if (board) return board;
  if (legacy) {
    // Some reconciliation ids may already be decided in the sheet, so the
    // pending list is filtered against the real decisions.
    return {
      ...legacy,
      pending: legacy.pending.filter((id) => !legacy.choices.has(id)),
    };
  }

  return { choices: new Map(), source: "none", pending: [], notes: new Map(), note: "" };
}
