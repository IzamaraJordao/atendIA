import { router } from "../trpc";

import { authRouter } from "./auth/auth.router";
import { clientRouter } from "./client";

export const appRouter = router({
  auth: authRouter,
  clients: clientRouter,
});

export type AppRouter = typeof appRouter;