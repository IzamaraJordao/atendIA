import { createTRPCReact } from "@trpc/react-query";
import type { AppRouter } from "@atendia/api";

export const trpc = createTRPCReact<AppRouter>();
