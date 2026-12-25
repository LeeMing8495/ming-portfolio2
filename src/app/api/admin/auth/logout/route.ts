import { NextResponse } from "next/server";
import {
  adminOrigin,
  cookieOptions,
  sameOrigin,
  SESSION_COOKIE,
} from "@/lib/resume-admin-auth";
export async function POST(request: Request) {
  if (!sameOrigin(request)) return new Response("Forbidden", { status: 403 });
  const response = NextResponse.redirect(`${adminOrigin()}/admin/resumes`, 303);
  response.cookies.set(SESSION_COOKIE, "", { ...cookieOptions, maxAge: 0 });
  return response;
}
