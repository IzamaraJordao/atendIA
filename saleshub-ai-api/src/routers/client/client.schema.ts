import { z } from "zod";

export const createClientSchema = z.object({
  name: z.string().min(3, "Nome é obrigatório"),
  email: z.string().email().optional(),
  phone: z.string().optional(),
});

export const updateClientSchema = createClientSchema.extend({
  id: z.string().uuid(),
});

export const listClientsSchema = z.object({
  page: z.number().default(1),
  perPage: z.number().default(10),
  search: z.string().optional(),
  status: z
    .enum([
      "LEAD",
      "CONTACTED",
      "PROPOSAL",
      "NEGOTIATION",
      "CUSTOMER",
      "LOST",
    ])
    .optional(),
});

export type CreateClientInput = z.infer<typeof createClientSchema>;
export type UpdateClientInput = z.infer<typeof updateClientSchema>;
export type ListClientsInput = z.infer<typeof listClientsSchema>;