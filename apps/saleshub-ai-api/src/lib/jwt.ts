import jwt, { Secret, SignOptions } from "jsonwebtoken";
import { authConfig } from "../config/auth";
import { UserRole } from "@prisma/client";

const secret: Secret = authConfig.jwtSecret;

const options: SignOptions = {
  expiresIn: authConfig.expiresIn,
};

export interface JwtPayload {
  userId: string;
  companyId: string;
  role: UserRole;
}

export function generateToken(payload: JwtPayload) {
  return jwt.sign(payload, secret, options);
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, secret) as JwtPayload;
}