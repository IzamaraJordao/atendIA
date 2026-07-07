import { router } from "../trpc";

import { authRouter } from "../routers/auth/auth.router";
import { clientRouter } from "./client";

export const appRouter = router({
  auth: authRouter,
  client: clientRouter,
});

export type AppRouter = typeof appRouter;