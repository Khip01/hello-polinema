import "dotenv/config";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import Fastify from "fastify";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import { askRoutes } from "./routes/ask.ts";

const PORT = parseInt(process.env["PORT"] ?? "3000", 10);
const darkCssPath = fileURLToPath(new URL("./lib/swagger-dark.css", import.meta.url));
const darkCss = readFileSync(darkCssPath, "utf-8");

async function main() {
  const app = Fastify({
    logger: {
      level: "info",
    },
  });

  await app.register(swagger, {
    openapi: {
      openapi: "3.1.0",
      info: {
        title: "Hello Polinema API",
        description:
          "Chatbot informasi Politeknik Negeri Malang. " +
          "Routing topik Laya, kartu statis, lalu peringkas.",
        version: "0.1.0",
        license: { name: "Apache-2.0" },
      },
      components: {
        securitySchemes: {
          bearerAuth: {
            type: "http",
            scheme: "bearer",
            description: "Masukkan token API.",
          },
        },
      },
    },
  });

  app.get("/openapi.json", async () => app.swagger());

  await app.register(swaggerUi, {
    routePrefix: "/docs",
    uiConfig: {
      docExpansion: "list",
      deepLinking: true,
      persistAuthorization: true,
    },
    theme: {
      title: "Hello Polinema API",
      css: [
        {
          filename: "dark-theme.css",
          content: darkCss,
        },
      ],
    },
    staticCSP: true,
  });

  await app.register(askRoutes);

  try {
    await app.listen({ port: PORT, host: "0.0.0.0" });
    console.log(`Server berjalan di http://localhost:${PORT}`);
    console.log(`Dokumentasi API di http://localhost:${PORT}/docs`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

main();
