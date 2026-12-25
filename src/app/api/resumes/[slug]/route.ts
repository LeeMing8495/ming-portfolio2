import { get } from "@vercel/blob";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { resumes } from "@/lib/resumes";
import { resumeBlobPath } from "@/lib/resume-storage";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const resume = resumes.find((item) => item.slug === slug);
  if (!resume) return new Response("Not found", { status: 404 });
  const headers = {
    "Content-Type": "application/pdf",
    "Content-Disposition": `inline; filename="${slug}.pdf"`,
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  };
  try {
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const result = await get(resumeBlobPath(slug), {
        access: "private",
        useCache: false,
      });
      if (result?.statusCode === 200)
        return new Response(result.stream, { headers });
      if (result) throw new Error("Unexpected storage response");
    }
  } catch {
    return new Response("Resume temporarily unavailable. Please try again.", {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }
  try {
    return new Response(
      new Uint8Array(
        await readFile(path.join(process.cwd(), "public", resume.file)),
      ),
      { headers },
    );
  } catch {
    return new Response("Resume not found", { status: 404 });
  }
}
