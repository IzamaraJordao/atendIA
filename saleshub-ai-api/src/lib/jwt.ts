import jwt, { Secret, SignOptions } from "jsonwebtoken";
import { authConfig } from "../config/auth";

const secret: Secret = authConfig.jwtSecret;

const options: SignOptions = {
  expiresIn: authConfig.expiresIn,
};

export interface JwtPayload {
  userId: string;
}

export function generateToken(userId: string) {
  return jwt.sign(
    {
      userId,
    },
    secret,
    options,
  );
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, secret) as JwtPayload;
}