/**
 * Assemble the review board payload for the web app.
 *
 * The payload merges three sources that the board shows side by side:
 * the candidate items, the reviewer files, and the machine computed grounding
 * status. Nothing here writes anything.
 */

import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { LABELS, type Label } from "./board-format.ts";
import { previewDecision, sourcesDisagree, type EffectivePreview } from "./board-preview.ts";
import { loadHumanDecisions } from "./human-decisions.ts";
import { highlightKeywordsFromQuestion, keywordsFromQuestion } from "./knowledge-search.ts";
import {
  checkGrounding,
  loadCoverage,
  loadKnowledge,
  type Grounding,
  type GroundingStatus,
} from "./board-grounding.ts";
import { readBoardUnlocked } from "./review-board-store.ts";

export type BoardReviewer = {
  code: string;
  reviewer: string;
  file: string;
  reviewed_at: string;
  review_type: string;
  generator: string | null;
  generator_is_reviewer: boolean;
  bias_declaration: string;
  prior_reviews_read: string[];
  reviewer_independence: string;
  summary: Record<string, number>;
};

export type BoardReviewerDecision = {
  decision: string;
  final_label_recommendation: string;
  final_group_recommendation: string;
  suggested_text: string | null;
  final_confusable_with?: string | null | undefined;
  proposed_confusable_with?: string | null | undefined;
  reason: string;
  severity: string;
};

export type BoardItem = {
  id: string;
  text: string;
  label: Label;
  group: string;
  style: string;
  confusable_with: Label | null;
  grounding: {
    status: GroundingStatus;
    detail: string;
    knowledge_ids: string[];
    knowledge_paths: string[];
    routing_topics: string[];
  };
  reviews: Record<string, BoardReviewerDecision>;
  /** Effective outcome per source, computed by the canonical preview rule. */
  previews: Record<string, EffectivePreview>;
  /** Structured reasons this item needs a closer look. */
  flags: { code: string; label: string }[];
  /** True when the reviewers do not reach the same outcome. */
  disagreement: boolean;
  /** Suggested knowledge search terms, taken from the question. */
  search_keywords: string[];
  /** Every meaningful word of the question, for highlighting the answer. */
  highlight_keywords: string[];
};

export type BoardPayload = {
  batch: string;
  dataset_version: string;
  generated_by: string;
  labels: readonly Label[];
  reviewers: BoardReviewer[];
  items: BoardItem[];
  decisions: Record<string, { chosen_source: string; human_note: string }>;
  /** Where the human decisions came from, and whether the batch is done. */
  human_review: {
    source: "board" | "human-json" | "human-md" | "none";
    note: string;
    pending_item_ids: string[];
    batch_status: string;
    validated_by_human: boolean;
    /** True when the researcher explicitly unlocked a validated batch. */
    unlocked: boolean;
  };
  summary: {
    total: number;
    decided: number;
    pending: number;
    by_source: Record<string, number>;
    needs_attention: number;
  };
};

type CandidateItem = {
  id: string;
  text: string;
  label: Label;
  group: string;
  style: string;
  confusable_with?: Label;
};

type CandidateDataset = {
  meta: {
    dataset_version: string;
    generated_by?: string;
    status?: string;
    validated_by_human?: boolean;
  };
  items: CandidateItem[];
};

type ReviewerFile = {
  file?: string;
  reviewer: string;
  reviewed_at: string;
  review_type: string;
  generator?: string;
  generator_is_reviewer?: boolean;
  bias_declaration?: string;
  prior_reviews_read?: string[];
  reviewer_independence?: string;
  summary?: Record<string, number>;
  decisions?: {
    item_id: string;
    decision: string;
    final_label_recommendation: string;
    final_group_recommendation: string;
    suggested_text: string | null;
    final_confusable_with?: string | null;
    proposed_confusable_with?: string | null;
    reason: string;
    severity: string;
  }[];
};

export type BoardContext = {
  repoRoot: string;
  batch: string;
};

export function boardPaths(context: BoardContext) {
  const batchDir = join(context.repoRoot, "data", "training-v1", context.batch);
  return {
    batchDir,
    reviewsDir: join(batchDir, "reviews"),
    dataPath: join(batchDir, "data.json"),
    knowledgeDir: join(context.repoRoot, "knowledge"),
  };
}

/** Read the candidate items, the reviewer files, and the grounding status. */
export async function loadBoard(context: BoardContext): Promise<BoardPayload> {
  const paths = boardPaths(context);
  const dataset = JSON.parse(await readFile(paths.dataPath, "utf8")) as CandidateDataset;
  const knowledge = await loadKnowledge(paths.knowledgeDir);

  let coverage = new Map<string, { note: string; status?: string }>();
  try {
    coverage = await loadCoverage(join(paths.reviewsDir, "knowledge-coverage.json"));
  } catch {
    coverage = new Map();
  }

  const reviewerFiles = await readReviewerFiles(paths.reviewsDir);
  const reviewers: BoardReviewer[] = reviewerFiles.map((file, index) => ({
    code: `R${index + 1}`,
    reviewer: file.reviewer,
    file: file.file ?? `llm-${file.reviewer}.json`,
    reviewed_at: file.reviewed_at,
    review_type: file.review_type,
    generator: file.generator ?? null,
    generator_is_reviewer: file.generator_is_reviewer === true,
    bias_declaration: file.bias_declaration ?? "",
    prior_reviews_read: file.prior_reviews_read ?? [],
    reviewer_independence: file.reviewer_independence ?? "",
    summary: file.summary ?? {},
  }));

  const decisionsByItem = new Map<string, Record<string, BoardReviewerDecision>>();
  reviewerFiles.forEach((file, index) => {
    const code = `R${index + 1}`;
    const map: Record<string, BoardReviewerDecision> = {};
    for (const decision of file.decisions ?? []) {
      map[decision.item_id] = {
        decision: decision.decision,
        final_label_recommendation: decision.final_label_recommendation,
        final_group_recommendation: decision.final_group_recommendation,
        suggested_text: decision.suggested_text,
        final_confusable_with: decision.final_confusable_with,
        proposed_confusable_with: decision.proposed_confusable_with,
        reason: decision.reason,
        severity: decision.severity,
      };
    }
    decisionsByItem.set(code, map);
  });

  const items: BoardItem[] = dataset.items.map((item) => {
    const note = coverage.get(item.id);
    const grounding: Grounding = checkGrounding(
      item,
      note?.note ?? "",
      note?.status,
      knowledge,
    );
    const reviews: Record<string, BoardReviewerDecision> = {};
    for (const [code, map] of decisionsByItem) {
      const decision = map[item.id];
      if (decision) reviews[code] = decision;
    }

    const target = {
      id: item.id,
      text: item.text,
      label: item.label,
      group: item.group,
      confusable_with: item.confusable_with ?? null,
    };

    const previews: Record<string, EffectivePreview> = {};
    for (const [code, decision] of Object.entries(reviews)) {
      previews[code] = previewDecision(target, decision);
    }

    const reviewerCodes = reviewers.map((reviewer) => reviewer.code);
    const first = reviewerCodes[0];
    const second = reviewerCodes[1];
    const disagreement =
      first !== undefined && second !== undefined
        ? sourcesDisagree(
            target,
            reviews[first],
            reviews[second],
          )
        : false;

    const flags: { code: string; label: string }[] = [];
    if (grounding.status === "label_not_in_routing") {
      flags.push({ code: "grounding", label: "Bukti dari label lain" });
    }
    if (grounding.status === "no_knowledge_match") {
      flags.push({ code: "grounding_unmapped", label: "Catatan coverage tidak terpetakan" });
    }
    if (disagreement) {
      flags.push({ code: "disagreement", label: "Beda pendapat reviewer" });
    }
    for (const decision of Object.values(reviews)) {
      if (decision.decision === "rewrite" && decision.suggested_text === item.text) {
        flags.push({ code: "identical_text", label: "Teks usulan sama dengan teks saat ini" });
        break;
      }
    }
    for (const decision of Object.values(reviews)) {
      if (decision.decision === "flag_outlier") {
        flags.push({ code: "outlier", label: "Ditandai perlu keputusan" });
        break;
      }
    }
    for (const decision of Object.values(reviews)) {
      if (decision.decision !== "accept" && decision.severity !== "none" && decision.severity !== "") {
        flags.push({ code: `severity_${decision.severity}`, label: `Severity ${decision.severity}` });
        break;
      }
    }

    return {
      id: item.id,
      text: item.text,
      label: item.label,
      group: item.group,
      style: item.style,
      confusable_with: item.confusable_with ?? null,
      grounding: {
        status: grounding.status,
        detail: grounding.detail,
        knowledge_ids: grounding.knowledge_ids,
        knowledge_paths: grounding.knowledge_paths,
        routing_topics: grounding.routing_topics,
      },
      reviews,
      previews,
      flags,
      disagreement,
      // Starting points for the knowledge search, so the researcher does not
      // have to retype the question by hand.
      search_keywords: keywordsFromQuestion(item.text),
      // Highlighting needs every word of the question, not just the rarest
      // few, so the answer can be read against the whole question.
      highlight_keywords: highlightKeywordsFromQuestion(item.text),
    };
  });

  const decisions: Record<string, { chosen_source: string; human_note: string }> = {};
  const human = await loadHumanDecisions(paths.reviewsDir);
  for (const [itemId, choice] of human.choices) {
    decisions[itemId] = {
      chosen_source: choice.chosen_source,
      human_note: choice.human_note,
    };
  }
  // Catatan yang disimpan tanpa memilih sumber tetap milik item dan harus
  // ikut dikirim ke UI, walau item itu belum dihitung sebagai keputusan.
  for (const [itemId, note] of human.notes) {
    if (decisions[itemId]) {
      if (!decisions[itemId].human_note) decisions[itemId].human_note = note;
    } else {
      decisions[itemId] = { chosen_source: "", human_note: note };
    }
  }

  const bySource: Record<string, number> = { Gen: 0 };
  for (const reviewer of reviewers) bySource[reviewer.code] = 0;
  let decided = 0;
  for (const item of items) {
    const choice = decisions[item.id];
    if (!choice?.chosen_source) continue;
    decided += 1;
    bySource[choice.chosen_source] = (bySource[choice.chosen_source] ?? 0) + 1;
  }

  const needsAttention = items.filter((item) => item.flags.length > 0).length;

  return {
    batch: context.batch,
    dataset_version: dataset.meta.dataset_version,
    generated_by: dataset.meta.generated_by ?? "",
    labels: LABELS,
    reviewers,
    items,
    decisions,
    human_review: {
      source: human.source,
      note: human.note,
      pending_item_ids: human.pending,
      batch_status: dataset.meta.status ?? "",
      validated_by_human: dataset.meta.validated_by_human === true,
      unlocked: await readBoardUnlocked(paths.reviewsDir),
    },
    summary: {
      total: items.length,
      decided,
      pending: items.length - decided,
      by_source: bySource,
      needs_attention: needsAttention,
    },
  };
}

async function readReviewerFiles(reviewsDir: string): Promise<ReviewerFile[]> {
  const { readdir } = await import("node:fs/promises");
  const entries = await readdir(reviewsDir, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile() && entry.name.startsWith("llm-") && entry.name.endsWith(".json"))
    .map((entry) => entry.name)
    .sort();

  const result: ReviewerFile[] = [];
  for (const file of files) {
    const parsed = JSON.parse(await readFile(join(reviewsDir, file), "utf8")) as ReviewerFile;
    result.push({ ...parsed, file });
  }
  return result;
}
