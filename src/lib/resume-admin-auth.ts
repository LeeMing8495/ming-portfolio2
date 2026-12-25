import { randomBytes, createHash } from "node:crypto";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

export const OWNER = { login: "supereact", id: 173239745 };
const secure = process.env.NODE_ENV === "production";
export const SESSION_COOKIE = secure ? "__Host-resume-admin" : "resume-admin";
export const OAUTH_COOKIE = secure ? "__Host-resume-oauth" : "resume-oauth";
export const cookieOptions = {
  httpOnly: true,
  secure,
  sameSite: "lax" as const,
  path: "/",
};
export const randomToken = () => randomBytes(32).toString("base64url");
export const challenge = (value: string) =>
  createHash("sha256").update(value).digest("base64url");

export function adminOrigin() {
  const value = process.env.ADMIN_BASE_URL || process.env.NEXT_PUBLIC_SITE_URL;
  if (!value && !secure) return "http://localhost:3000";
  const url = new URL(value || "");
  if (
    url.username ||
    url.password ||
    (secure && url.protocol !== "https:") ||
    !["http:", "https:"].includes(url.protocol)
  )
    throw new Error("Invalid admin origin");
  return url.origin;
}
export function authConfigured() {
  try {
    return Boolean(
      process.env.GITHUB_ADMIN_CLIENT_ID &&
      process.env.GITHUB_ADMIN_CLIENT_SECRET &&
      secret() &&
      adminOrigin(),
    );
  } catch {
    return false;
  }
}
function secret() {
  const value = process.env.ADMIN_SESSION_SECRET;
  if (!value || value.length < 32)
    throw new Error("Admin session secret is not configured");
  return new TextEncoder().encode(value);
}
export async function signAdminToken(
  payload: Record<string, unknown>,
  purpose: string,
  seconds: number,
) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer("resume-admin")
    .setAudience(purpose)
    .setIssuedAt()
    .setExpirationTime(`${seconds}s`)
    .sign(secret());
}
export async function verifyAdminToken(value: string, purpose: string) {
  const result = await jwtVerify(value, secret(), {
    algorithms: ["HS256"],
    issuer: "resume-admin",
    audience: purpose,
  });
  return result.payload;
}
export async function adminSession() {
  try {
    if (!authConfigured()) return null;
    const token = (await cookies()).get(SESSION_COOKIE)?.value;
    if (!token) return null;
    const session = await verifyAdminToken(token, "session");
    return session.login === OWNER.login && session.id === OWNER.id
      ? session
      : null;
  } catch {
    return null;
  }
}
export function sameOrigin(request: Request) {
  try {
    return request.headers.get("origin") === adminOrigin();
  } catch {
    return false;
  }
}
