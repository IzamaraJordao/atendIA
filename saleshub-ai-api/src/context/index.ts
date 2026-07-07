import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";

export interface AuthUser {
  id: string;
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