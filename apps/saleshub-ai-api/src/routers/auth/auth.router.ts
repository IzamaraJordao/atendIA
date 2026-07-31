import { router, publicProcedure, protectedProcedure } from "../../trpc";
import { loginSchema } from "./auth.schema";
import { login } from "./auth.service";

export const authRouter = router({
  login: publicProcedure
    .input(loginSchema)
    .mutation(async ({ input }) => {
      return await login(input);
    }),

  me: protectedProcedure.query(async ({ ctx }) => {
    return {
      user: ctx.user,
    };
  }),
});