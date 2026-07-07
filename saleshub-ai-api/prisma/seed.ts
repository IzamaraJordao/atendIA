import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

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

  console.log("Seed executado com sucesso.");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });