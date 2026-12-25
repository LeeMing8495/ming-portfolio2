import { z } from "zod";

export const SOLUTIONS = [
  "RAG & knowledge search",
  "AI customer support",
  "Document & workflow automation",
  "LLM agents & tool integration",
  "Backend & cloud engineering",
  "Other / let's discuss",
] as const;
export const TIMELINES = [
  "As soon as possible",
  "Within 1 month",
  "1–3 months",
  "3+ months",
  "Exploring options",
] as const;
export const BUDGETS = [
  "Under $1,000",
  "$1,000–$5,000",
  "$5,000–$10,000",
  "$10,000+",
  "Let's discuss",
] as const;
export const MAX_ATTACHMENT_BYTES = 3 * 1024 * 1024;
export const ATTACHMENT_ACCEPT = ".pdf,.jpg,.jpeg,.png,.docx,.txt";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254),
  company: z.string().trim().max(160).default(""),
  country: z.string().trim().max(80).default(""),
  solution: z.enum(SOLUTIONS, { error: "Please select an AI solution." }),
  timeline: z.enum(TIMELINES, { error: "Please select a timeline." }),
  budget: z.enum(BUDGETS, { error: "Please select a budget range." }),
  message: z
    .string()
    .trim()
    .min(20, "Please describe your challenge in at least 20 characters.")
    .max(5000),
  submissionId: z.string().uuid(),
  website: z.string().max(0),
});

export function attachmentError(file: File) {
  if (file.size > MAX_ATTACHMENT_BYTES)
    return "Please choose an attachment smaller than 3 MB.";
  if (!/\.(pdf|jpe?g|png|docx|txt)$/i.test(file.name))
    return "Choose a PDF, JPG, PNG, DOCX, or TXT file.";
  return "";
}
