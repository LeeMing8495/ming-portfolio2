import { createHash } from "node:crypto";
import {
  contactSchema,
  attachmentError,
  MAX_ATTACHMENT_BYTES,
} from "../../../lib/contact";

export const runtime = "nodejs";
export const maxDuration = 30;
const attempts = new Map<string, { count: number; expires: number }>();
const MAX_BODY_BYTES = MAX_ATTACHMENT_BYTES + 32 * 1024;
const fail = (message: string, status: number) =>
  Response.json({ error: message }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return fail("Please submit from this website.", 403);
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data"))
    return fail("Invalid form submission.", 415);

  // A local abuse guard; production deployments can add a shared edge rate limit.
  const now = Date.now();
  for (const [key, value] of attempts)
    if (value.expires < now) attempts.delete(key);
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const key = createHash("sha256").update(ip).digest("hex");
  const limit = attempts.get(key) || {
    count: 0,
    expires: now + 10 * 60 * 1000,
  };
  if (limit.count >= 5)
    return fail(
      "Too many attempts. Please wait a few minutes or email directly.",
      429,
    );
  if (attempts.size >= 10000 && !attempts.has(key))
    return fail("Please try again in a few minutes.", 429);
  limit.count += 1;
  attempts.set(key, limit);

  const reader = request.body?.getReader();
  if (!reader) return fail("Empty form submission.", 400);
  let size = 0;
  const chunks: Uint8Array[] = [];
  let form: FormData;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        return fail("The attachment is too large. Maximum size is 3 MB.", 413);
      }
      chunks.push(value);
    }
    form = await new Response(Buffer.concat(chunks), {
      headers: { "content-type": request.headers.get("content-type")! },
    }).formData();
  } catch {
    return fail("The form could not be read. Please try again.", 400);
  }
  const parsed = contactSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success)
    return fail(
      parsed.error.issues[0]?.message || "Please check the form fields.",
      400,
    );
  const details = parsed.data;
  const files = form
    .getAll("attachment")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);
  if (files.length > 1) return fail("Please attach only one file.", 400);
  const attachments: { filename: string; content: string }[] = [];
  if (files.length) {
    const file = files[0];
    const error = attachmentError(file);
    if (error) return fail(error, 400);
    const bytes = Buffer.from(await file.arrayBuffer());
    const extension = file.name.split(".").pop()!.toLowerCase();
    const valid =
      extension === "pdf"
        ? bytes.subarray(0, 5).toString() === "%PDF-"
        : extension === "png"
          ? bytes
              .subarray(0, 8)
              .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
          : ["jpg", "jpeg"].includes(extension)
            ? bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255
            : extension === "docx"
              ? bytes.subarray(0, 4).equals(Buffer.from([80, 75, 3, 4]))
              : !bytes.includes(0);
    if (!valid)
      return fail("The attachment does not match its file type.", 400);
    attachments.push({
      filename: file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-120),
      content: bytes.toString("base64"),
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to)
    return fail(
      "Message delivery is not available yet. Please use the email link in the contact panel.",
      503,
    );
  const text = [
    `Name: ${details.name}`,
    `Email: ${details.email}`,
    `Company: ${details.company || "Not provided"}`,
    `Country: ${details.country || "Not provided"}`,
    `Solution: ${details.solution}`,
    `Timeline: ${details.timeline}`,
    `Budget (USD): ${details.budget}`,
    "",
    "Current challenge:",
    details.message,
  ].join("\n");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `portfolio-contact-${details.submissionId}`,
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: details.email,
        subject: `Portfolio inquiry: ${details.solution}`,
        text,
        ...(attachments.length && { attachments }),
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      const message = typeof error?.message === "string" ? error.message : "";
      // Classify provider errors without logging keys, addresses, or form data.
      const reason = /only send testing emails/i.test(message)
        ? "test_recipient_restricted"
        : /domain.*not verified/i.test(message)
          ? "sender_domain_unverified"
          : /api key|access token|permission/i.test(message)
            ? "api_key_or_permission"
            : response.status === 429
              ? "provider_rate_limit"
              : response.status >= 500
                ? "provider_unavailable"
                : "provider_rejected_request";
      console.error("[contact] Resend rejected submission", {
        status: response.status,
        reason,
      });
      const advice = {
        test_recipient_restricted:
          "Resend test mode: CONTACT_TO_EMAIL must match your Resend account email. Check Resend Logs for the allowed address, then restart the server.",
        sender_domain_unverified:
          "Verify the sender domain in Resend or use onboarding@resend.dev with your Resend account email as the recipient.",
        api_key_or_permission:
          "Check RESEND_API_KEY and its sending permissions, then restart the server.",
        provider_rate_limit:
          "Resend is rate limiting requests. Wait before retrying.",
        provider_unavailable:
          "Resend is temporarily unavailable. Try again later.",
        provider_rejected_request:
          "Resend rejected the request. Open the failed POST /emails entry in Resend Logs for details.",
      };
      return fail(
        process.env.NODE_ENV === "development"
          ? advice[reason]
          : "Message sending is temporarily unavailable. Please email directly.",
        502,
      );
    }
    const result = await response.json();
    if (typeof result.id !== "string")
      return fail(
        "Your message could not be confirmed. Please try again or email directly.",
        502,
      );
    return Response.json({ ok: true });
  } catch {
    return fail(
      "We could not confirm delivery. Please try again or email directly.",
      502,
    );
  }
}
