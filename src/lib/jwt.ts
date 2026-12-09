import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "ornate_admin_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

export type AdminSession = {
  id: number;
  email: string;
  name: string;
  role: string;
};

function secretKey(): Uint8Array {
  const secret =
    process.env.ADMIN_JWT_SECRET ??
    process.env.JWT_SECRET ??
    "ornate-designs-development-secret-please-change-in-production";
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(session: AdminSession): Promise<string> {
  return new SignJWT({ ...session })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setIssuer("ornate-designs")
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(secretKey());
}

export async function verifySessionToken(token: string): Promise<AdminSession | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey(), { issuer: "ornate-designs" });
    if (
      typeof payload.id !== "number" ||
      typeof payload.email !== "string" ||
      typeof payload.name !== "string"
    ) {
      return null;
    }
    return {
      id: payload.id,
      email: payload.email,
      name: payload.name,
      role: typeof payload.role === "string" ? payload.role : "admin",
    };
  } catch {
    return null;
  }
}
