import { NextResponse } from "next/server";
import {
  adminOrigin,
  authConfigured,
  challenge,
  cookieOptions,
  OAUTH_COOKIE,
  randomToken,
  signAdminToken,
} from "@/lib/resume-admin-auth";
export const runtime = "nodejs";
export async function GET() {
  if (!authConfigured())
    return new Response("Admin sign-in is not configured.", { status: 503 });
  const state = randomToken();
  const verifier = randomToken();
  const url = new URL("https://github.com/login/oauth/authorize");
  url.search = new URLSearchParams({
    client_id: process.env.GITHUB_ADMIN_CLIENT_ID!,
    redirect_uri: `${adminOrigin()}/api/admin/auth/callback`,
    state,
    code_challenge: challenge(verifier),
    code_challenge_method: "S256",
    allow_signup: "false",
  }).toString();
  const response = NextResponse.redirect(url);
  response.headers.set("Cache-Control", "no-store");
  response.cookies.set(
    OAUTH_COOKIE,
    await signAdminToken({ state, verifier }, "oauth", 600),
    { ...cookieOptions, maxAge: 600 },
  );
  return response;
}
