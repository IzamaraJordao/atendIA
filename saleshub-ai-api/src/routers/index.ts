import { router } from "../trpc";
import { authRouter } from "./auth/auth.router";
import { healthRouter } from "./health.router";

export const appRouter = router({
  health: healthRouter,
  auth: authRouter,
});

export type AppRouter = typeof appRouter;