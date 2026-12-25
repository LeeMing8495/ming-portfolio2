import { resumes, isResumeAvailable } from "@/lib/resumes";
import { ResumeCards } from "@/components/resume-cards";

export function Resumes() {
  return (
    <ResumeCards
      resumes={resumes.map((resume) => ({
        ...resume,
        file: `/api/resumes/${resume.slug}`,
        available:
          Boolean(process.env.BLOB_READ_WRITE_TOKEN) ||
          isResumeAvailable(resume.file),
      }))}
    />
  );
}
