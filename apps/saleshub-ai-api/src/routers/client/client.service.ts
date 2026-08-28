import { TRPCError } from "@trpc/server";

import { clientRepository } from "./client.repository";

import {
  CreateClientInput,
  UpdateClientInput,
  ListClientsInput,
} from "./client.schema";

export const clientService = {
  create(companyId: string, data: CreateClientInput) {
    return clientRepository.create(companyId, data);
  },

  statuses(companyId: string) {
    return clientRepository.statuses(companyId);
  },

  list(companyId: string, filters: ListClientsInput) {
    return clientRepository.list(companyId, filters);
  },

  async findById(companyId: string, id: string) {
    const client = await clientRepository.findById(companyId, id);

    if (!client) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Cliente não encontrado",
      });
    }

    return client;
  },

  async update(companyId: string, data: UpdateClientInput) {
    await this.findById(companyId, data.id);

    return clientRepository.update(companyId, data);
  },

  async delete(companyId: string, id: string) {
    await this.findById(companyId, id);

    return clientRepository.delete(companyId, id);
  },
};