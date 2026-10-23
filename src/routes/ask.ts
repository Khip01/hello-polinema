import type { FastifyInstance } from "fastify";
import type { AskRequest, AskResponse, ErrorResponse } from "../types.ts";
import { routeMessage } from "../lib/laya.ts";
import { summarizeCard } from "../lib/summarizer.ts";
import { getCard, MENU, TOPIC_LABELS, type TopicLabel } from "../lib/cards.ts";

function isTopicLabel(v: string): v is TopicLabel {
  return (TOPIC_LABELS as readonly string[]).includes(v);
}

function getAuthToken(): string {
  return process.env["API_TOKEN"] ?? "";
}

export async function askRoutes(app: FastifyInstance) {
  app.post<{ Body: AskRequest; Reply: AskResponse | ErrorResponse }>(
    "/v1/ask",
    {
      schema: {
        body: {
          type: "object",
          required: ["message"],
          properties: {
            message: {
              type: "string",
              minLength: 1,
              maxLength: 1000,
              description: "Pesan pengguna untuk chatbot Polinema.",
            },
          },
        },
        response: {
          200: {
            type: "object",
            properties: {
              reply: { type: "string" },
              cards: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    id: { type: "string" },
                    title: { type: "string" },
                    body: { type: "string" },
                    links: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          label: { type: "string" },
                          url: { type: "string" },
                        },
                      },
                    },
                    followUp: {
                      type: "array",
                      items: { type: "string" },
                    },
                  },
                },
              },
              topics: { type: "array", items: { type: "string" } },
              rejected: { type: "boolean" },
              menu: { type: "array", items: { type: "string" } },
            },
          },
          401: {
            type: "object",
            properties: {
              error: { type: "string" },
              message: { type: "string" },
            },
          },
        },
        security: [{ bearerAuth: [] }],
        tags: ["ask"],
        summary: "Tanyakan informasi Polinema",
        description:
          "Menerima pesan pengguna, memproses routing topik, dan mengembalikan kartu informasi.",
      },
    },
    async (req, reply) => {
      const authHeader = req.headers.authorization;
      const authToken = getAuthToken();
      if (!authHeader || authHeader !== `Bearer ${authToken}`) {
        return reply.status(401).send({
          error: "unauthorized",
          message: "Token tidak valid atau tidak ada.",
        });
      }

      const { message } = req.body;
      const routing = await routeMessage(message);

      if (routing.isOffTopic || !routing.topic) {
        return reply.send({
          reply:
            "Maaf, saya hanya dapat menjawab pertanyaan seputar Politeknik Negeri Malang. " +
            "Silakan pilih topik di bawah ini.",
          cards: [],
          topics: [],
          rejected: true,
          menu: MENU,
        });
      }

      const topic = routing.topic;
      const card = getCard(topic);

      let summary: string;
      try {
        summary = await summarizeCard(card);
      } catch {
        summary = card.body;
      }

      return reply.send({
        reply: summary,
        cards: [card],
        topics: [topic],
        rejected: false,
      });
    },
  );
}
