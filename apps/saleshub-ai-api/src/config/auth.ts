export const authConfig = {
  jwtSecret: process.env.JWT_SECRET!,

  expiresIn: "7d" as const,
};