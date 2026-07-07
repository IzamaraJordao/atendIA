import { initTRPC, TRPCError } from "@trpc/server";
import type { Context } from "./context";
import { verifyToken } from "./lib/jwt";

const t = initTRPC.context<Context>().create();

export const router = t.router;

export const publicProcedure = t.procedure;

const authMiddleware = t.middleware(async ({ ctx, next }) => {
  const authorization = ctx.req.headers.authorization;

  if (!authorization) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Token não informado.",
    });
  }

  const token = authorization.replace("Bearer ", "");

  try {
    const payload = verifyToken(token);

    return next({
      ctx: {
        ...ctx,
        user: {
          id: payload.userId,
        },
      },
    });
  } catch {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Token inválido.",
    });
  }
});

export const protectedProcedure =
  t.procedure.use(authMiddleware);