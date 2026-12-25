"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FileText, Maximize2, X } from "lucide-react";
import { ResumePdfViewer } from "@/components/resume-pdf-viewer";

type Resume = {
  title: string;
  file: string;
  slug: string;
  primary: boolean;
  available: boolean;
};

export function ResumeCards({ resumes }: { resumes: Resume[] }) {
  const [selected, setSelected] = useState<Resume | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!selected) return;
    const dialog = dialogRef.current;
    const trigger = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollPosition = { top: window.scrollY, left: window.scrollX };
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + scrollbarWidth}px`;
    }
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      trigger?.focus({ preventScroll: true });
      window.scrollTo({ ...scrollPosition, behavior: "instant" });
    };
  }, [selected]);

  return (
    <>
      <div className="resume-grid">
        {resumes.map((resume) => (
          <button
            type="button"
            className={`resume-card ${resume.primary ? "primary-resume" : ""}`}
            key={resume.slug}
            onClick={() => setSelected(resume)}
            aria-haspopup="dialog"
            aria-label={`Preview ${resume.title} resume`}
          >
            <span className="resume-top">
              <FileText size={24} />
              {resume.primary && <span className="tag">PRIMARY</span>}
            </span>
            <span className="resume-title">{resume.title}</span>
            <span className="resume-description">
              Experience, skills, and selected work.
            </span>
            {resume.available && (
              <span className="text-link">
                Preview resume <Maximize2 size={15} />
              </span>
            )}
          </button>
        ))}
      </div>
      {selected &&
        createPortal(
          <dialog
            ref={dialogRef}
            className="resume-modal"
            aria-labelledby="resume-modal-title"
            onClose={() => setSelected(null)}
            onKeyDown={(event) => {
              if (event.key !== "Tab") return;
              const controls = Array.from(
                event.currentTarget.querySelectorAll<HTMLElement>(
                  'button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
                ),
              ).filter((element) => element.getClientRects().length > 0);
              const first = controls[0];
              const last = controls[controls.length - 1];
              if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last?.focus();
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first?.focus();
              }
            }}
            onClick={(event) => {
              if (event.target !== event.currentTarget) return;
              const bounds = event.currentTarget.getBoundingClientRect();
              if (
                event.clientX < bounds.left ||
                event.clientX > bounds.right ||
                event.clientY < bounds.top ||
                event.clientY > bounds.bottom
              ) {
                event.currentTarget.close();
              }
            }}
          >
            <div className="resume-modal-heading">
              <div>
                <span className="eyebrow">RESUME PREVIEW</span>
                <h2 id="resume-modal-title">{selected.title}</h2>
              </div>
              <button
                type="button"
                className="resume-modal-close"
                aria-label="Close resume preview"
                onClick={() => dialogRef.current?.close()}
              >
                <X size={22} />
              </button>
            </div>
            {selected.available ? (
              <ResumePdfViewer
                key={selected.file}
                file={selected.file}
                title={selected.title}
              />
            ) : (
              <div className="resume-viewer-empty">
                <FileText size={32} />
                <h3>This resume is not available yet.</h3>
                <p>Please choose another role from the resumes section.</p>
              </div>
            )}
          </dialog>,
          document.body,
        )}
    </>
  );
}
