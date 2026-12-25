import { put } from "@vercel/blob";
import { adminSession, sameOrigin } from "@/lib/resume-admin-auth";
import { resumes } from "@/lib/resumes";
import {
  readUpload,
  resumeBlobPath,
  validateResume,
} from "@/lib/resume-storage";
export const runtime = "nodejs";
export const maxDuration = 30;
export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const json = (error: string, status: number) =>
    Response.json(
      { error },
      { status, headers: { "Cache-Control": "no-store" } },
    );
  if (!(await adminSession()))
    return json("Your session expired. Sign in again.", 401);
  if (!sameOrigin(request)) return json("This request is not allowed.", 403);
  const { slug } = await params;
  if (!resumes.some((resume) => resume.slug === slug))
    return json("Unknown resume role.", 404);
  if (!process.env.BLOB_READ_WRITE_TOKEN)
    return json("Resume storage is not configured yet.", 503);
  if (request.headers.get("content-type") !== "application/pdf")
    return json("Choose a PDF file.", 415);
  let bytes: Uint8Array;
  try {
    bytes = await readUpload(request);
    await validateResume(bytes);
  } catch (error) {
    return json(error instanceof Error ? error.message : "Invalid PDF.", 400);
  }
  try {
    await put(resumeBlobPath(slug), Buffer.from(bytes), {
      access: "private",
      contentType: "application/pdf",
      addRandomSuffix: false,
      allowOverwrite: true,
    });
    return Response.json(
      { published: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return json(
      "Publishing could not be confirmed. Check the current resume before retrying.",
      502,
    );
  }
}
