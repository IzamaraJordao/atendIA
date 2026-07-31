import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";

import {  } from "@prisma/client";

export interface AuthUser {
  id: string;
  companyId: string;
  role: UserRole;
}

export function createContext({
  req,
  res,
}: CreateExpressContextOptions) {
  return {
    req,
    res,
    user: null as AuthUser | null,
  };
}

export type Context = Awaited<
  ReturnType<typeof createContext>
>;