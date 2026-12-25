import { PDFDocument } from "pdf-lib";
export const MAX_RESUME_BYTES = 3 * 1024 * 1024;
export const resumeBlobPath = (slug: string) => `resumes/published/${slug}.pdf`;
export async function validateResume(bytes: Uint8Array) {
  if (!bytes.length || bytes.length > MAX_RESUME_BYTES)
    throw new Error("Choose a PDF up to 3 MB.");
  if (new TextDecoder().decode(bytes.slice(0, 5)) !== "%PDF-")
    throw new Error("Choose a valid PDF file.");
  try {
    const pdf = await PDFDocument.load(bytes, {
      ignoreEncryption: false,
      throwOnInvalidObject: true,
    });
    if (pdf.isEncrypted || pdf.getPageCount() < 1)
      throw new Error("Invalid PDF");
  } catch {
    throw new Error(
      "The PDF is damaged or password protected. Export an unlocked PDF and try again.",
    );
  }
}
export async function readUpload(request: Request) {
  if (Number(request.headers.get("content-length")) > MAX_RESUME_BYTES)
    throw new Error("Choose a PDF up to 3 MB.");
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Choose a PDF file.");
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_RESUME_BYTES) {
        await reader.cancel();
        throw new Error("Choose a PDF up to 3 MB.");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  return new Uint8Array(Buffer.concat(chunks));
}
