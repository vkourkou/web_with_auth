import { SignJWT, jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET ?? "mock-secret-change-in-production"
);

export const COOKIE_NAME = "auth_token";
export const TOKEN_TTL = 60 * 60 * 8; // 8 hours in seconds

// Mock user store — replace with a real DB in production
export const MOCK_USERS = [
  { id: "1", email: "admin@example.com", password: "password", name: "Admin User" },
  { id: "2", email: "user@example.com", password: "password", name: "Regular User" },
];

export type JWTPayload = {
  sub: string;   // user id
  email: string;
  name: string;
};

export async function signToken(payload: JWTPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${TOKEN_TTL}s`)
    .sign(SECRET);
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload as unknown as JWTPayload;
  } catch {
    return null;
  }
}
