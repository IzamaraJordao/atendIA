import { z } from "zod";
import { ClientStatus, ClientSource } from "@prisma/client";

import { isValidDocument } from "../../lib/document";

export const createClientSchema = z.object({
  name: z.string().min(3),

  email: z.string().email().optional().or(z.literal("")),

  phone: z.string().optional(),

  document: z
    .string()
    .optional()
    .refine(isValidDocument, { message: "CPF/CNPJ inválido" }),

  companyName: z.string().optional(),

  position: z.string().optional(),

  source: z.enum(ClientSource).optional(),

  status: z.enum(ClientStatus).optional(),

  notes: z.string().optional(),
});

export const updateClientSchema = createClientSchema.extend({
  id: z.string().uuid(),
});

export const deleteClientSchema = z.object({
  id: z.string().uuid(),
});

export const listClientSchema = z.object({
  page: z.number().int().min(1).default(1),
  perPage: z.number().int().min(1).max(100).default(10),
  search: z.string().optional(),
  status: z.enum(ClientStatus).optional(),
});

export type CreateClientInput = z.infer<typeof createClientSchema>;
export type UpdateClientInput = z.infer<typeof updateClientSchema>;
export type ListClientsInput = z.infer<typeof listClientSchema>;
