import "dotenv/config";
import Fastify from "fastify";
import swagger from "@fastify/swagger";
import scalarApiReference from "@scalar/fastify-api-reference";
import { askRoutes } from "./routes/ask.ts";

const PORT = parseInt(process.env["PORT"] ?? "3000", 10);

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

  await app.register(scalarApiReference, {
    routePrefix: "/docs",
    configuration: {
      title: "Hello Polinema API",
      hideClientButton: true,
    },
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
