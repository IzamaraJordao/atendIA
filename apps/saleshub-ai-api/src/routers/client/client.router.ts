import { z } from "zod";

import { router, protectedProcedure } from "../../trpc";

import {
  createClientSchema,
  updateClientSchema,
  listClientSchema,
} from "./client.schema";

import { clientService } from "./client.service";

export const clientRouter = router({
  create: protectedProcedure
    .input(createClientSchema)
    .mutation(({ ctx, input }) =>
      clientService.create(ctx.user.companyId, input),
    ),

  statuses: protectedProcedure.query(({ ctx }) =>
    clientService.statuses(ctx.user.companyId),
  ),

  list: protectedProcedure
    .input(listClientSchema)
    .query(({ ctx, input }) =>
      clientService.list(ctx.user.companyId, input),
    ),

  findById: protectedProcedure
    .input(z.string().uuid())
    .query(({ ctx, input }) =>
      clientService.findById(ctx.user.companyId, input),
    ),

  update: protectedProcedure
    .input(updateClientSchema)
    .mutation(({ ctx, input }) =>
      clientService.update(ctx.user.companyId, input),
    ),

  delete: protectedProcedure
    .input(z.string().uuid())
    .mutation(({ ctx, input }) =>
      clientService.delete(ctx.user.companyId, input),
    ),
});