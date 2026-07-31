import { initTRPC, TRPCError } from "@trpc/server";
import type { Context } from "../context";
import { verifyToken } from "../lib/jwt";
import { UserRole } from "@prisma/client";

import superjson from "superjson";

const t = initTRPC.context<Context>().create({
  transformer: superjson,
});

export const router = t.router;
export const publicProcedure = t.procedure;

const authMiddleware = t.middleware(({ ctx, next }) => {
  const authorization = ctx.req.headers.authorization;

  if (!authorization) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
    });
  }

  try {
    const token = authorization.replace("Bearer ", "");

    const payload = verifyToken(token);

    return next({
      ctx: {
        ...ctx,
        user: {
          id: payload.userId,
          companyId: payload.companyId,
          role: payload.role,
        },
      },
    });
  } catch {
    throw new TRPCError({
      code: "UNAUTHORIZED",
    });
  }
});
export const protectedProcedure = t.procedure.use(authMiddleware);
const adminMiddleware = t.middleware(({ ctx, next }) => {
  if (ctx.user?.role !== UserRole.ADMIN) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Apenas administradores.",
    });
  }

  return next();
});

export const adminProcedure = protectedProcedure.use(adminMiddleware);

const managerMiddleware = t.middleware(({ ctx, next }) => {
  if (
    ctx.user?.role !== UserRole.ADMIN &&
    ctx.user?.role !== UserRole.MANAGER
  ) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Permissão insuficiente.",
    });
  }

  return next();
});

export const managerProcedure = protectedProcedure.use(managerMiddleware);
