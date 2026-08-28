import { useState } from "react";

import { QueryClientProvider } from "@tanstack/react-query";

import { httpBatchLink } from "@trpc/client";

import superjson from "superjson";

import { trpc } from "../lib/trpc";
import { queryClient } from "../lib/queryClient";

export function TrpcProvider({ children }: { children: React.ReactNode }) {
  const [client] = useState(() =>
    trpc.createClient({
      links: [
        httpBatchLink({
          url: "http://localhost:3333/trpc",
          transformer: superjson,
          headers() {
            const token = localStorage.getItem("@atendia/token");

            return token
              ? {
                  Authorization: `Bearer ${token}`,
                }
              : {};
          },
        }),
      ],
    }),
  );
  return (
    <trpc.Provider client={client} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </trpc.Provider>
  );
}
