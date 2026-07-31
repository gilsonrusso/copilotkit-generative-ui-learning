import { LangGraphHttpAgent } from "@ag-ui/langgraph";
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";
import cors from "@fastify/cors";
import dotenv from "dotenv";
import Fastify from "fastify";
import { Readable } from "node:stream";
import type { ReadableStream as WebReadableStream } from "node:stream/web";

dotenv.config();

const port = Number(process.env.PORT || 4000);
const pythonAgentUrl = process.env.PYTHON_AGENT_URL || "http://localhost:8002";

async function main() {
  const fastify = Fastify({ logger: true });

  // Allow CORS requests
  await fastify.register(cors, {
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["*"],
  });

  // LangGraphHttpAgent connects directly to self-hosted AG-UI FastAPI endpoints
  const agent = new LangGraphHttpAgent({
    agentId: "default",
    url: pythonAgentUrl,
  });

  const runtime = new CopilotRuntime({
    agents: {
      default: agent,
    },
    runner: new InMemoryAgentRunner(),
  });

  // Canonical non-deprecated fetch-native single-route runtime handler
  const handler = createCopilotRuntimeHandler({
    runtime,
    basePath: "/copilotkit",
    mode: "single-route",
  });

  // Fastify route handler delegating to CopilotKit fetch handler
  fastify.all("/copilotkit*", async (request, reply) => {
    const host = request.headers.host || `localhost:${port}`;
    const url = new URL(request.url, `http://${host}`);

    const webReq = new Request(url, {
      method: request.method,
      headers: request.headers as any,
      body: ["GET", "HEAD"].includes(request.method)
        ? undefined
        : JSON.stringify(request.body ?? {}),
    });

    const webRes = await handler(webReq);

    reply.status(webRes.status);
    webRes.headers.forEach((val, key) => reply.header(key, val));

    if (webRes.body) {
      const nodeStream = Readable.fromWeb(
        webRes.body as unknown as WebReadableStream,
      );
      return reply.send(nodeStream);
    }
    return reply.send();
  });

  try {
    await fastify.listen({ port, host: "0.0.0.0" });
    console.log(
      `🚀 CopilotKit Fastify Gateway running at http://localhost:${port}/copilotkit`,
    );
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}

main();
