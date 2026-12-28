import { existsSync } from "node:fs";
import path from "node:path";
import { DATA } from "@/data/resume";

export const resumes = DATA.resumes.map((resume) => ({
  ...resume,
  slug: path.basename(resume.file, ".pdf"),
}));

export function isResumeAvailable(file: string) {
  return (
    /^\/(?:resumes\/)?[a-zA-Z0-9_-]+\.pdf$/.test(file) &&
    existsSync(path.join(process.cwd(), "public", file))
  );
}
