import type { FastifyInstance } from "fastify";
import type { AskRequest, AskResponse, ErrorResponse } from "../types.ts";
import { routeMessage } from "../lib/laya.ts";
import { answerWithKnowledge, generateFollowUps } from "../lib/summarizer.ts";
import { getAllKnowledge, getKnowledgeByRoutingTopic } from "../lib/knowledge.ts";
import { MENU, TOPIC_LABELS, getFollowUps, type TopicLabel, type FollowUp } from "../lib/cards.ts";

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
              description: "User message sent to the Hello Polinema chatbot.",
            },
          },
        },
        response: {
          200: {
            type: "object",
            properties: {
              reply: { type: "string" },
              topics: { type: "array", items: { type: "string" } },
              confidence: { type: "number" },
              rejected: { type: "boolean" },
              followUp: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    topic: { type: "string" },
                    text: { type: "string" },
                  },
                },
              },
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
          503: {
            type: "object",
            properties: {
              error: { type: "string" },
              message: { type: "string" },
            },
          },
        },
        security: [{ bearerAuth: [] }],
        tags: ["ask"],
        summary: "Ask for campus information",
        description:
          "Accepts an Indonesian user message, selects a broad routing area, " +
          "and returns an answer grounded in the knowledge base.",
      },
    },
    async (req, reply) => {
      const authHeader = req.headers.authorization;
      const authToken = getAuthToken();
      if (!authHeader || authHeader !== `Bearer ${authToken}`) {
        return reply.status(401).send({
          error: "unauthorized",
          message: "The token is invalid or missing.",
        });
      }

      const { message } = req.body;
      let routing;
      try {
        routing = await routeMessage(message);
      } catch (err) {
        req.log.error(err);
        return reply.status(503).send({
          error: "routing_unavailable",
          message:
            "The routing service is unavailable. " +
            "Ensure that runlaya is running, then try again.",
        });
      }

      if (routing.isOffTopic || !routing.topic) {
        return reply.send({
          reply:
            "Maaf, saya hanya dapat menjawab pertanyaan seputar Politeknik Negeri Malang. " +
            "Silakan pilih topik di bawah ini.",
          topics: [],
          confidence: routing.confidence,
          rejected: true,
          menu: MENU,
        });
      }

      const topic = routing.topic;
      const knowledge = getKnowledgeByRoutingTopic(topic);
      const staticFollowUps = getFollowUps(topic);

      if (knowledge.length === 0) {
        return reply.send({
          reply: `Maaf, knowledge untuk topik "${topic}" belum tersedia.`,
          topics: [topic],
          confidence: routing.confidence,
          rejected: false,
          followUp: staticFollowUps,
        });
      }

      let answer: string;
      try {
        answer = await answerWithKnowledge(message, knowledge);
      } catch {
        answer = knowledge.map((k) => k.content).join("\n\n");
      }

      let followUp: FollowUp[];
      try {
        followUp = await generateFollowUps(message, topic, [...TOPIC_LABELS], getAllKnowledge());
        if (followUp.length === 0) {
          followUp = staticFollowUps;
        }
      } catch {
        followUp = staticFollowUps;
      }

      return reply.send({
        reply: answer,
        topics: [topic],
        confidence: routing.confidence,
        rejected: false,
        followUp,
      });
    },
  );
}
