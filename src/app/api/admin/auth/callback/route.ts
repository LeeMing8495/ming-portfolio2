import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  adminOrigin,
  authConfigured,
  cookieOptions,
  OAUTH_COOKIE,
  OWNER,
  SESSION_COOKIE,
  signAdminToken,
  verifyAdminToken,
} from "@/lib/resume-admin-auth";
export const runtime = "nodejs";
export async function GET(request: Request) {
  if (!authConfigured())
    return new Response("Admin sign-in is not configured.", { status: 503 });
  const response = NextResponse.redirect(
    `${adminOrigin()}/admin/resumes?error=signin`,
  );
  response.headers.set("Cache-Control", "no-store");
  response.cookies.set(OAUTH_COOKIE, "", { ...cookieOptions, maxAge: 0 });
  try {
    const params = new URL(request.url).searchParams;
    const cookie = (await cookies()).get(OAUTH_COOKIE)?.value;
    if (!cookie || !params.get("code") || params.has("error")) return response;
    const pending = await verifyAdminToken(cookie, "oauth");
    if (
      pending.state !== params.get("state") ||
      typeof pending.verifier !== "string"
    )
      return response;
    const tokenResponse = await fetch(
      "https://github.com/login/oauth/access_token",
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          client_id: process.env.GITHUB_ADMIN_CLIENT_ID,
          client_secret: process.env.GITHUB_ADMIN_CLIENT_SECRET,
          code: params.get("code"),
          redirect_uri: `${adminOrigin()}/api/admin/auth/callback`,
          code_verifier: pending.verifier,
        }),
      },
    );
    if (!tokenResponse.ok) return response;
    const token = await tokenResponse.json();
    if (typeof token.access_token !== "string") return response;
    const identity = await fetch("https://api.github.com/user", {
      headers: {
        Authorization: `Bearer ${token.access_token}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "leeming-resume-admin",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    if (!identity.ok) return response;
    const user = await identity.json();
    if (user.id !== OWNER.id || user.login !== OWNER.login) return response;
    response.headers.set("Location", `${adminOrigin()}/admin/resumes`);
    response.cookies.set(
      SESSION_COOKIE,
      await signAdminToken(
        { id: OWNER.id, login: OWNER.login },
        "session",
        28800,
      ),
      { ...cookieOptions, maxAge: 28800 },
    );
    return response;
  } catch {
    return response;
  }
}
