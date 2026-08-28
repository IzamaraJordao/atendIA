import { prisma } from "../../lib/prisma";
import type {
  CreateClientInput,
  UpdateClientInput,
  ListClientsInput,
} from "./client.schema";

export const clientRepository = {
  create(companyId: string, data: CreateClientInput) {
    return prisma.client.create({
      data: {
        companyId,
        ...data,
      },
    });
  },

  async statuses(companyId: string) {
    const result = await prisma.client.findMany({
      where: {
        companyId,
      },
      distinct: ["status"],
      select: {
        status: true,
      },
      orderBy: {
        status: "asc",
      },
    });

    return result.map((client) => client.status);
  },

  async list(companyId: string, filters: ListClientsInput) {
    const { page, perPage, search, status } = filters;

    const where = {
      companyId,
      ...(status && { status }),
      ...(search && {
        OR: [
          {
            name: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
          {
            email: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
          {
            phone: {
              contains: search,
            },
          },
        ],
      }),
    };

    const [items, total] = await Promise.all([
      prisma.client.findMany({
        where,
        skip: (page - 1) * perPage,
        take: perPage,
        orderBy: {
          createdAt: "desc",
        },
      }),

      prisma.client.count({
        where,
      }),
    ]);

    return {
      items,
      total,
      page,
      perPage,
      totalPages: Math.ceil(total / perPage),
    };
  },

  async findById(companyId: string, id: string) {
    return prisma.client.findFirst({
      where: {
        id,
        companyId,
      },
    });
  },
  async update(companyId: string, data: UpdateClientInput) {
  return prisma.client.update({
    where: {
      id: data.id,
      companyId,
    },
    data: {
      ...data,
      id: undefined,
    },
  });
},

  async delete(companyId: string, id: string) {
    await this.findById(companyId, id);

    return prisma.client.delete({
      where: {
        id,
      },
    });
  },
};