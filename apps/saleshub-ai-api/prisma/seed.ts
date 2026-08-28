import bcrypt from "bcrypt";
import { PrismaClient, ClientSource, ClientStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  let company = await prisma.company.findFirst({
    where: {
      name: "AtendIA Demo",
    },
  });

  if (!company) {
    company = await prisma.company.create({
      data: {
        name: "AtendIA Demo",
        email: "contato@atendia.com",
      },
    });
  }

  const exists = await prisma.user.findUnique({
    where: {
      email: "admin@atendia.com",
    },
  });

  if (!exists) {
    const password = await bcrypt.hash("123456", 10);

    await prisma.user.create({
      data: {
        companyId: company.id,
        name: "Administrador",
        email: "admin@atendia.com",
        password,
        role: "ADMIN",
      },
    });
  }

  const clientsCount = await prisma.client.count({
    where: {
      companyId: company.id,
    },
  });

  if (clientsCount === 0) {
    const clients = Array.from({ length: 50 }).map((_, index) => ({
      companyId: company.id,
      name: `Cliente ${index + 1}`,
      email: `cliente${index + 1}@email.com`,
      phone: `1699999${String(index).padStart(4, "0")}`,
      companyName: `Empresa ${index + 1}`,
      source: ClientSource.MANUAL,
      status: ClientStatus.LEAD,
    }));

    await prisma.client.createMany({
      data: clients,
    });
  }

  console.log("Seed executado com sucesso.");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });