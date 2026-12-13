/**
 * Standalone local server for the training review board.
 *
 * This is a private tool for the researcher on this machine. It binds to
 * 127.0.0.1 only, serves the board UI, and writes human decisions inside
 * `reviews/`. It never writes `data.json` and it never touches the public
 * chatbot API.
 *
 * Run with: npm run review:board
 */

import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import Fastify from "fastify";

import { reviewBoardRoutes } from "./routes/review-board.ts";
import { knowledgeRoutes } from "./routes/knowledge.ts";

const PORT = parseInt(process.env["REVIEW_BOARD_PORT"] ?? "4310", 10);
const HOST = "127.0.0.1";
const REPO_ROOT = fileURLToPath(new URL("../", import.meta.url));
const PUBLIC_DIR = join(REPO_ROOT, "src", "public");

async function main(): Promise<void> {
  const app = Fastify({ logger: false });

  app.get("/", async (_request, reply) => {
    return reply.type("text/html").send(await readFile(join(PUBLIC_DIR, "board.html"), "utf8"));
  });

  app.get("/board.css", async (_request, reply) => {
    return reply.type("text/css").send(await readFile(join(PUBLIC_DIR, "board.css"), "utf8"));
  });

  app.get("/board.js", async (_request, reply) => {
    return reply
      .type("text/javascript")
      .send(await readFile(join(PUBLIC_DIR, "board.js"), "utf8"));
  });

  app.get("/api/health", async () => ({ ok: true }));

  await app.register(reviewBoardRoutes);
  await app.register(knowledgeRoutes);

  try {
    await app.listen({ port: PORT, host: HOST });
    console.log(`Board review tersedia di http://${HOST}:${PORT}`);
    console.log("Hanya mendengarkan di localhost. Tekan Ctrl+C untuk berhenti.");
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

main();
