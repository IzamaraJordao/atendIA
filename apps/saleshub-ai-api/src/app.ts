import express from "express";
import cors from "cors";
import helmet from "helmet";
import pinoHttp from "pino-http";

import * as trpcExpress from "@trpc/server/adapters/express";

import { appRouter } from "./routers";
import { createContext } from "./context";

const app = express();

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);

// evita bloqueio (ERR_BLOCKED_BY_RESPONSE.NotSameOrigin) do fetch do navegador,
// já que a API roda em uma origem/porta diferente do front
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
);

app.use(express.json());

app.use(
  "/trpc",
  trpcExpress.createExpressMiddleware({
    router: appRouter,
    createContext,
  }),
);

app.use(
  pinoHttp({
    transport: {
      target: "pino-pretty",
    },
  }),
);

export { app };