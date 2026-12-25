import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { ResumePdfViewer } from "@/components/resume-pdf-viewer";
import { resumes, isResumeAvailable } from "@/lib/resumes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return resumes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const resume = resumes.find((item) => item.slug === slug);
  return {
    title: resume ? `${resume.title} Resume` : "Resume not found",
    description: resume
      ? `View and download the ${resume.title} resume.`
      : undefined,
    robots: { index: false, follow: true },
  };
}

export default async function ResumePage({ params }: Props) {
  const { slug } = await params;
  const resume = resumes.find((item) => item.slug === slug);
  if (!resume) notFound();
  const available =
    Boolean(process.env.BLOB_READ_WRITE_TOKEN) ||
    isResumeAvailable(resume.file);
  const file = `/api/resumes/${resume.slug}`;

  return (
    <main id="main" className="resume-viewer-shell">
      <Link className="text-link" href="/#resumes">
        <ArrowLeft size={16} /> Back to resumes
      </Link>
      <div className="resume-viewer-heading">
        <div>
          <span className="eyebrow">RESUME</span>
          <h1>{resume.title}</h1>
        </div>
        {available && (
          <a className="button-primary" href={file} download>
            <Download size={17} /> Download PDF
          </a>
        )}
      </div>
      {available ? (
        <ResumePdfViewer key={resume.file} file={file} title={resume.title} />
      ) : (
        <div className="resume-viewer-empty">
          <FileText size={32} />
          <h2>This resume is not available yet.</h2>
          <p>Please choose another role from the resumes section.</p>
          <Link className="text-link" href="/#resumes">
            View other resumes <ArrowLeft size={16} />
          </Link>
        </div>
      )}
    </main>
  );
}
