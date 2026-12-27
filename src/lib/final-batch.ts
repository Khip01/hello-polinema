/**
 * Read-only view of a finished batch.
 *
 * The review board has two modes. The review mode shows reviewer proposals
 * and lets the researcher choose. The data mode shows the final `data.json`
 * content of a batch that is already decided and already applied.
 *
 * A batch is only ready for the data mode when every item has a recorded
 * decision and no recorded decision disagrees with `data.json`. Otherwise the
 * data mode would present unreviewed raw data as if it were the approved
 * result.
 */

import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

import { loadHumanDecisions } from "./human-decisions.ts";
import { highlightKeywordsFromQuestion } from "./knowledge-search.ts";
import {
  loadCoverage,
  loadKnowledge,
  resolveKnowledgeIds,
  type KnowledgeItem,
} from "./board-grounding.ts";

export type FinalItem = {
  id: string;
  text: string;
  label: string;
  group: string;
  style: string;
  confusable_with: string | null;
  knowledge_ids: string[];
  knowledge_paths: string[];
  knowledge_titles: string[];
  knowledge_topics: string[];
  knowledge_routing_topics: string[][];
  /** Every meaningful word of the question, for highlighting the answer. */
  highlight_keywords: string[];
};

export type FinalBatch = {
  batch: string;
  dataset_version: string;
  status: string;
  items: FinalItem[];
  decided: number;
  total: number;
  ready: boolean;
  /** Why the batch is or is not ready, in plain language for the researcher. */
  note: string;
};

export type BatchReadiness = {
  batch: string;
  total: number;
  decided: number;
  ready: boolean;
  note: string;
};

type CandidateItem = {
  id: string;
  text: string;
  label: string;
  group: string;
  style: string;
  confusable_with?: string | null;
};

/**
 * Compare a recorded decision with the current `data.json` item.
 *
 * Only fields the decision actually recorded are compared. The legacy
 * `human.md` sheet has no text column, so a missing text is not a mismatch.
 */
function decisionDrift(
  decision: {
    final_text?: string | null;
    final_label?: string | null;
    final_group?: string | null;
    final_confusable_with?: string | null;
  },
  item: CandidateItem,
): string[] {
  const drift: string[] = [];
  if (decision.final_text && decision.final_text !== item.text) drift.push("text");
  if (decision.final_label && decision.final_label !== item.label) drift.push("label");
  if (decision.final_group && decision.final_group !== item.group) drift.push("group");
  if (
    decision.final_confusable_with !== undefined &&
    (decision.final_confusable_with || null) !== (item.confusable_with ?? null)
  ) {
    drift.push("confusable_with");
  }
  return drift;
}

/**
 * Load a batch and report whether it can be shown in the data mode.
 */
export async function loadFinalBatch(
  repoRoot: string,
  batch: string,
): Promise<FinalBatch | null> {
  const batchDir = join(repoRoot, "data", "training-v1", batch);
  const reviewsDir = join(batchDir, "reviews");

  let dataset: {
    meta?: { dataset_version?: string; status?: string };
    items?: CandidateItem[];
  };
  try {
    dataset = JSON.parse(await readFile(join(batchDir, "data.json"), "utf8"));
  } catch {
    return null;
  }
  const items = dataset.items ?? [];

  const decisions = await loadHumanDecisions(reviewsDir);
  const knowledge = await loadKnowledge(join(repoRoot, "knowledge"));

  let coverage = new Map<string, { note: string; status?: string }>();
  try {
    coverage = await loadCoverage(join(reviewsDir, "knowledge-coverage.json"));
  } catch {
    coverage = new Map();
  }

  const finalItems: FinalItem[] = [];
  const driftItems: string[] = [];
  let decided = 0;

  for (const item of items) {
    const choice = decisions.choices.get(item.id);
    if (!choice) continue;
    decided += 1;

    const drift = decisionDrift(choice, item);    if (drift.length > 0) {
      driftItems.push(item.id);
      continue;
    }

    const note = coverage.get(item.id)?.note ?? "";
    const knowledgeIds = resolveKnowledgeIds(note, knowledge);
    finalItems.push({
      id: item.id,
      text: item.text,
      label: item.label,
      group: item.group,
      style: item.style,
      confusable_with: item.confusable_with ?? null,
      knowledge_ids: knowledgeIds,
      knowledge_paths: knowledgeIds.map((id) => knowledge.get(id)?.path ?? "").slice(0, 3),
      knowledge_titles: knowledgeIds.map((id) => knowledge.get(id)?.title ?? id).slice(0, 3),
      knowledge_topics: knowledgeIds.map((id) => knowledge.get(id)?.topic ?? "").slice(0, 3),
      knowledge_routing_topics: knowledgeIds
        .map((id) => knowledge.get(id)?.routingTopics ?? [])
        .slice(0, 3),
      highlight_keywords: highlightKeywordsFromQuestion(item.text),
    });
  }

  const total = items.length;
  const pending = total - decided;

  let note = "";
  if (pending > 0) {
    note = `${pending} item belum diputuskan, jadi belum bisa ditampilkan sebagai data final.`;
  } else if (driftItems.length > 0) {
    const ids = driftItems.map((id) => id.replace("training-v1-candidate-", ""));
    note =
      `${driftItems.length} item masih berbeda antara keputusan dan data.json: ` +
      `${ids.join(", ")}.`;
  } else {
    note = "Semua item sudah diputuskan dan sama dengan data.json.";
  }

  return {
    batch,
    dataset_version: dataset.meta?.dataset_version ?? "",
    status: dataset.meta?.status ?? "",
    items: finalItems,
    decided,
    total,
    ready: pending === 0 && driftItems.length === 0,
    note,
  };
}

/**
 * Readiness of every batch in the pool, for the batch picker.
 */
export async function loadBatchReadiness(repoRoot: string): Promise<BatchReadiness[]> {
  const poolDir = join(repoRoot, "data", "training-v1");
  const entries = await readdir(poolDir, { withFileTypes: true });
  const batches = entries
    .filter((entry) => entry.isDirectory() && /^batch-\d+$/.test(entry.name))
    .map((entry) => entry.name)
    .sort();

  const result: BatchReadiness[] = [];
  for (const batch of batches) {
    const payload = await loadFinalBatch(repoRoot, batch);
    if (!payload) {
      result.push({
        batch,
        total: 0,
        decided: 0,
        ready: false,
        note: "Data.json tidak terbaca.",
      });
      continue;
    }
    result.push({
      batch,
      total: payload.total,
      decided: payload.decided,
      ready: payload.ready,
      note: payload.note,
    });
  }
  return result;
}

export type { KnowledgeItem };
