import bcrypt from "bcrypt";
import { prisma } from "../../lib/prisma";
import { generateToken } from "../../lib/jwt";
import { LoginInput } from "./auth.schema";

export async function login(data: LoginInput) {
  const user = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (!user) {
    throw new Error("Email ou senha inválidos.");
  }

  const passwordMatch = await bcrypt.compare(
    data.password,
    user.password,
  );

  if (!passwordMatch) {
    throw new Error("Email ou senha inválidos.");
  }

  const token = generateToken(user.id);

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
}