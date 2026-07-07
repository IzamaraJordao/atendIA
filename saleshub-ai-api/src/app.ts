import express from "express";
import cors from "cors";
import helmet from "helmet";
import pinoHttp from "pino-http";

import * as trpcExpress from "@trpc/server/adapters/express";

import { appRouter } from "./routers";
import { createContext } from "./context";

const app = express();

app.use(cors());

app.use(helmet());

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