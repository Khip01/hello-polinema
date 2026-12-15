/**
 * HTTP routes for the training review board web app.
 *
 * The app is a local tool for the researcher. It reads the candidate batch and
 * the reviewer files, and it writes only the human decisions inside
 * `reviews/`. It never writes `data.json`.
 */

import type { FastifyInstance } from "fastify";
import { fileURLToPath } from "node:url";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

import { loadBoard, type BoardContext } from "../lib/review-board.ts";
import { loadBatchReadiness, loadFinalBatch } from "../lib/final-batch.ts";
import { previewDecision } from "../lib/board-preview.ts";
import { renderBoardMarkdown, type BoardGrounding, type BoardRow } from "../lib/board-markdown.ts";
import {
  backupFile,
  backupStamp,
  pruneBackups,
  readJsonIfExists,
  writeBoardUnlocked,
  writeFileAtomic,
  type BoardDecisionsFile,
  type BoardItemDecision,
} from "../lib/review-board-store.ts";

const REPO_ROOT = fileURLToPath(new URL("../../", import.meta.url));

function contextFor(batch: string): BoardContext {
  return { repoRoot: REPO_ROOT, batch };
}

/** Reject anything that is not a plain batch folder name. */
function isSafeBatch(batch: string): boolean {
  return /^batch-\d+$/.test(batch);
}

export async function reviewBoardRoutes(app: FastifyInstance): Promise<void> {
  app.get("/v1/review-batches", async () => {
    const poolDir = join(REPO_ROOT, "data", "training-v1");
    const entries = await readdir(poolDir, { withFileTypes: true });
    const batches = entries
      .filter((entry) => entry.isDirectory() && /^batch-\d+$/.test(entry.name))
      .map((entry) => entry.name)
      .sort();

    const result = [];
    for (const batch of batches) {
      const dataPath = join(poolDir, batch, "data.json");
      try {
        const raw = JSON.parse(await readFile(dataPath, "utf8")) as {
          meta?: { status?: string };
          items?: unknown[];
        };
        result.push({
          batch,
          item_count: raw.items?.length ?? 0,
          status: raw.meta?.status ?? "",
        });
      } catch {
        result.push({ batch, item_count: 0, status: "" });
      }
    }
    return { batches: result };
  });

  app.get<{ Querystring: { batch?: string } }>("/v1/review-board", async (request, reply) => {
    const batch = request.query.batch ?? "batch-002";
    if (!isSafeBatch(batch)) {
      return reply.code(400).send({ error: "invalid_batch", message: "Nama batch tidak valid." });
    }
    const payload = await loadBoard(contextFor(batch));
    return reply.send(payload);
  });

  /**
   * Readiness of every batch, for the data mode.
   *
   * The data mode only shows batches whose decisions are complete and already
   * applied to `data.json`. This endpoint tells the client which batches
   * qualify and why the others do not.
   */
  app.get("/v1/final-batches", async (_request, reply) => {
    const batches = await loadBatchReadiness(REPO_ROOT);
    return reply.send({ batches });
  });

  /**
   * The final content of one batch, read only.
   *
   * This endpoint never writes anything. It answers what the approved
   * `data.json` says, so the researcher can read the result without the
   * review noise.
   */
  app.get<{ Params: { batch: string } }>(
    "/v1/final-batch/:batch",
    async (request, reply) => {
      const { batch } = request.params;
      if (!isSafeBatch(batch)) {
        return reply.code(400).send({ error: "invalid_batch", message: "Nama batch tidak valid." });
      }
      const payload = await loadFinalBatch(REPO_ROOT, batch);
      if (!payload) {
        return reply.code(404).send({ error: "not_found", message: "Batch tidak ditemukan." });
      }
      return reply.send(payload);
    },
  );

  app.get<{ Params: { batch: string; file: string } }>(
    "/v1/review-board/:batch/reviewer/:file",
    async (request, reply) => {
      const { batch, file } = request.params;
    if (!isSafeBatch(batch) || !/^llm-[a-z0-9.-]+\.md$/.test(file)) {
      return reply.code(400).send({ error: "invalid_request", message: "Permintaan tidak valid." });
    }
    const { readFile } = await import("node:fs/promises");
    const path = join(REPO_ROOT, "data", "training-v1", batch, "reviews", file);
    try {
      return reply.type("text/markdown").send(await readFile(path, "utf8"));
    } catch {
      return reply.code(404).send({ error: "not_found", message: "Berkas review tidak ditemukan." });
    }
  });

  /**
   * Lock state of a batch. A batch that the researcher already validated is
   * locked by default; the researcher can unlock it explicitly to keep working.
   */
  app.get<{ Params: { batch: string } }>(
    "/v1/review-board/:batch/access",
    async (request, reply) => {
      const { batch } = request.params;
      if (!isSafeBatch(batch)) {
        return reply.code(400).send({ error: "invalid_batch", message: "Nama batch tidak valid." });
      }
      const payload = await loadBoard(contextFor(batch));
      return {
        batch,
        validated_by_human: payload.human_review.validated_by_human,
        unlocked: payload.human_review.unlocked,
        editable: !payload.human_review.validated_by_human || payload.human_review.unlocked,
      };
    },
  );

  app.post<{
    Params: { batch: string };
    Body: { unlocked?: boolean };
  }>("/v1/review-board/:batch/access", async (request, reply) => {
    const { batch } = request.params;
    if (!isSafeBatch(batch)) {
      return reply.code(400).send({ error: "invalid_batch", message: "Nama batch tidak valid." });
    }
    const unlocked = request.body?.unlocked === true;
    const reviewsDir = join(REPO_ROOT, "data", "training-v1", batch, "reviews");
    await writeBoardUnlocked(reviewsDir, unlocked);
    const payload = await loadBoard(contextFor(batch));
    return {
      batch,
      validated_by_human: payload.human_review.validated_by_human,
      unlocked: payload.human_review.unlocked,
      editable: !payload.human_review.validated_by_human || payload.human_review.unlocked,
    };
  });

  /**
   * Save one human decision. The write is atomic and a backup is kept, so a
   * failed request cannot lose earlier work.
   */
  app.post<{
    Params: { batch: string };
    Body: {
      item_id?: string;
      chosen_source?: string | null;
      human_note?: string;
    };
  }>("/v1/review-board/:batch/decision", async (request, reply) => {
    const { batch } = request.params;
    if (!isSafeBatch(batch)) {
      return reply.code(400).send({ error: "invalid_batch", message: "Nama batch tidak valid." });
    }

    const body = request.body ?? {};
    const itemId = body.item_id;
    if (!itemId || typeof itemId !== "string") {
      return reply.code(400).send({ error: "invalid_item", message: "item_id wajib diisi." });
    }

    const chosenSource = body.chosen_source ?? null;
    const humanNote = typeof body.human_note === "string" ? body.human_note : "";

    const payload = await loadBoard(contextFor(batch));
    const item = payload.items.find((candidate) => candidate.id === itemId);
    if (!item) {
      return reply.code(404).send({ error: "not_found", message: "Item tidak ditemukan." });
    }

    // A batch the researcher already validated stays locked so its recorded
    // history is not overwritten by accident. The researcher can unlock it
    // explicitly from the board, and that choice lives in `reviews/`, not in
    // `data.json`.
    if (payload.human_review.validated_by_human && !payload.human_review.unlocked) {
      return reply.code(409).send({
        error: "batch_locked",
        message:
          "Batch ini sudah selesai direview manusia dan sedang dikunci. Buka kuncinya dulu kalau memang ingin mengubah keputusan.",
      });
    }

    const validSources = ["Gen", ...payload.reviewers.map((reviewer) => reviewer.code)];
    if (chosenSource !== null && !validSources.includes(chosenSource)) {
      return reply.code(400).send({
        error: "invalid_source",
        message: `Sumber "${chosenSource}" tidak dikenal. Pilihan: ${validSources.join(", ")}.`,
      });
    }

    const reviewsDir = join(REPO_ROOT, "data", "training-v1", batch, "reviews");
    const decisionsPath = join(reviewsDir, "board-decisions.json");
    const existing = await readJsonIfExists<BoardDecisionsFile>(decisionsPath);

    const decisions: BoardItemDecision[] = (existing?.decisions ?? []).filter(
      (decision) => decision.item_id !== itemId,
    );

    if (chosenSource !== null) {
      const reviewer = payload.reviewers.find((candidate) => candidate.code === chosenSource);
      const review = reviewer ? item.reviews[reviewer.code] : undefined;
      const preview = previewDecision(item, review);
      decisions.push({
        item_id: itemId,
        chosen_source: chosenSource,
        chosen_reviewer: reviewer?.reviewer ?? null,
        decision: preview.action,
        final_text: preview.final_text,
        final_label: preview.final_label,
        final_group: preview.final_group,
        final_confusable_with: preview.final_confusable_with,
        reason: preview.reason,
        human_note: humanNote,
      });
    } else {
      const previous = (existing?.decisions ?? []).find((decision) => decision.item_id === itemId);
      if (previous) {
        decisions.push({ ...previous, human_note: humanNote });
      } else if (humanNote) {
        // A note without a chosen source is not a decision. The source stays
        // empty so the item still counts as undecided.
        decisions.push({
          item_id: itemId,
          chosen_source: "",
          chosen_reviewer: null,
          decision: "accept",
          final_text: item.text,
          final_label: item.label,
          final_group: item.group,
          final_confusable_with: item.confusable_with,
          reason: "",
          human_note: humanNote,
        });
      }
    }

    const bySource: Record<string, number> = { Gen: 0 };
    for (const reviewer of payload.reviewers) bySource[reviewer.code] = 0;
    let decidedCount = 0;
    for (const decision of decisions) {
      if (!decision.chosen_source) continue;
      decidedCount += 1;
      bySource[decision.chosen_source] = (bySource[decision.chosen_source] ?? 0) + 1;
    }

    const pending = payload.items
      .filter(
        (candidate) =>
          !decisions.some(
            (decision) => decision.item_id === candidate.id && decision.chosen_source,
          ),
      )
      .map((candidate) => candidate.id);

    const output: BoardDecisionsFile = {
      dataset_version: payload.dataset_version,
      batch,
      collected_at: new Date().toISOString().slice(0, 10),
      status: pending.length === 0 ? "complete" : "incomplete",
      all_items_reviewed: pending.length === 0,
      pending_item_ids: pending,
      reviewers: payload.reviewers.map((reviewer) => ({
        code: reviewer.code,
        reviewer: reviewer.reviewer,
        file: reviewer.file,
      })),
      summary: {
        total_items: payload.items.length,
        decided: decidedCount,
        pending: pending.length,
        needs_attention: payload.summary.needs_attention,
        ...bySource,
      },
      decisions,
    };

    const stamp = backupStamp();
    await backupFile(decisionsPath, stamp);
    await writeFileAtomic(decisionsPath, `${JSON.stringify(output, null, 2)}\n`);

    // Regenerate the markdown so it never drifts from the JSON. The JSON is
    // the source of truth, the markdown is the readable copy.
    const rows: BoardRow[] = payload.items.map((item) => ({
      id: item.id,
      text: item.text,
      label: item.label,
      group: item.group,
      style: item.style,
      confusable_with: item.confusable_with ?? undefined,
    }));
    const grounding = new Map<string, BoardGrounding>(
      payload.items.map((item) => [
        item.id,
        {
          item_id: item.id,
          status: item.grounding.status,
          detail: item.grounding.detail,
        },
      ]),
    );
    const carriedChoices = new Map<string, { chosen_source: string; human_note: string }>(
      output.decisions.map((decision) => [
        decision.item_id,
        { chosen_source: decision.chosen_source, human_note: decision.human_note },
      ]),
    );
    const markdown = renderBoardMarkdown({
      batch,
      datasetVersion: payload.dataset_version,
      generatedBy: payload.generated_by,
      rows,
      reviewers: payload.reviewers.map((reviewer) => ({
        code: reviewer.code,
        reviewer: reviewer.reviewer,
        reviewed_at: reviewer.reviewed_at,
        review_type: reviewer.review_type,
        generator_is_reviewer: reviewer.generator_is_reviewer,
      })),
      grounding,
      reviewerColumns: payload.reviewers.map((reviewer) => reviewer.code),
      existing: carriedChoices,
      decidedCount: decidedCount,
      pendingCount: pending.length,
      needsAttention: payload.summary.needs_attention,
    });
    const boardPath = join(reviewsDir, "board.md");
    await backupFile(boardPath, stamp);
    await writeFileAtomic(boardPath, markdown);
    await pruneBackups(reviewsDir);

    return reply.send({
      ok: true,
      item_id: itemId,
      chosen_source: chosenSource,
      summary: output.summary,
      status: output.status,
    });
  });
}
