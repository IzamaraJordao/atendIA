import { router, publicProcedure } from "../trpc";

export const healthRouter = router({
  ping: publicProcedure.query(() => {
    return {
      status: "ok",
      message: "🚀 AtendIA API Online",
      timestamp: new Date(),
    };
  }),
});