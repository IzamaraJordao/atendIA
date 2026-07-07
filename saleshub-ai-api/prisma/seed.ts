import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const exists = await prisma.user.findUnique({
    where: {
      email: "admin@atendia.com",
    },
  });

  if (exists) {
    console.log("Usuário administrador já existe.");
    return;
  }

  const password = await bcrypt.hash("123456", 10);

  await prisma.user.create({
    data: {
      name: "Administrador",
      email: "admin@atendia.com",
      password,
    },
  });

  console.log("Administrador criado com sucesso!");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });