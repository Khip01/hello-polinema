/**
 * Knowledge endpoints for the review board.
 *
 * Read-only. The board uses these to show the researcher why a label is or is
 * not supported by the knowledge corpus, without leaving the item being
 * reviewed.
 */

import type { FastifyInstance } from "fastify";

import {
  getKnowledgeDocument,
  knowledgeFacets,
  searchKnowledge,
} from "../lib/knowledge-search.ts";

function splitList(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

export async function knowledgeRoutes(app: FastifyInstance): Promise<void> {
  app.get("/v1/knowledge/meta", async () => knowledgeFacets());

  app.get<{
    Querystring: {
      q?: string;
      routing?: string;
      topic?: string;
      ids?: string;
      pin?: string;
      limit?: string;
    };
  }>("/v1/knowledge/search", async (request) => {
    const query = request.query.q ?? "";
    const limitRaw = Number(request.query.limit ?? "40");
    const limit = Number.isFinite(limitRaw) ? Math.min(Math.max(limitRaw, 1), 200) : 40;

    return searchKnowledge({
      query,
      routing: splitList(request.query.routing),
      topic: request.query.topic ?? "",
      ids: splitList(request.query.ids),
      pin: splitList(request.query.pin),
      limit,
    });
  });

  app.get<{ Params: { id: string } }>("/v1/knowledge/:id", async (request, reply) => {
    const document = getKnowledgeDocument(request.params.id);
    if (!document) {
      return reply.code(404).send({
        error: "not_found",
        message: "Knowledge tidak ditemukan.",
      });
    }
    return document;
  });
}
