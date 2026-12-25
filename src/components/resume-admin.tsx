"use client";
import { useEffect, useState } from "react";
import { FileText, Upload, Check, ExternalLink } from "lucide-react";
import { ResumePdfViewer } from "@/components/resume-pdf-viewer";

type Role = { slug: string; title: string };
export function ResumeAdmin({
  roles,
  storageReady,
}: {
  roles: Role[];
  storageReady: boolean;
}) {
  const [slug, setSlug] = useState(roles[0].slug);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [previewReady, setPreviewReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [version, setVersion] = useState(0);
  const role = roles.find((item) => item.slug === slug)!;
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);
  useEffect(() => {
    if (!file) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [file]);
  function reset() {
    setFile(null);
    setPreview("");
    setPreviewReady(false);
    setError("");
    setMessage("");
  }
  async function publish() {
    if (!file || !previewReady || busy) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch(`/api/admin/resumes/${slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/pdf" },
        body: file,
      });
      const result = await response.json();
      if (!response.ok || !result.published)
        throw new Error(result.error || "Publishing could not be confirmed.");
      reset();
      setVersion(Date.now());
      setMessage(
        `${role.title} resume published. The public viewer now shows this PDF.`,
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Publishing could not be confirmed. Check the current resume before retrying.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="resume-admin-workspace">
      {!storageReady && (
        <p role="alert" className="admin-error">
          Connect a private Vercel Blob store before publishing. You can still
          preview a PDF here.
        </p>
      )}
      <fieldset disabled={busy} className="admin-role-picker">
        <legend>1. Choose a role</legend>
        <div className="admin-roles">
          {roles.map((item) => (
            <label
              key={item.slug}
              className={slug === item.slug ? "selected" : ""}
            >
              <input
                type="radio"
                name="role"
                checked={slug === item.slug}
                onChange={() => {
                  reset();
                  setSlug(item.slug);
                }}
              />
              <FileText size={20} />
              <span>{item.title}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <section className="admin-upload">
        <h2>2. Upload and preview</h2>
        <p>
          Choose an unlocked PDF, up to 3 MB. Your draft stays in this browser
          until you publish.
        </p>
        <label className="admin-file-label">
          <Upload size={22} />
          <span>{file ? file.name : "Choose a PDF"}</span>
          <input
            key={`${slug}-${version}`}
            aria-label="Choose a PDF"
            type="file"
            accept="application/pdf,.pdf"
            disabled={busy}
            onChange={(event) => {
              reset();
              const selected = event.target.files?.[0];
              if (!selected) return;
              if (
                !selected.name.toLowerCase().endsWith(".pdf") ||
                selected.size === 0 ||
                selected.size > 3 * 1024 * 1024
              ) {
                setError("Choose a PDF up to 3 MB.");
                event.target.value = "";
                return;
              }
              setPreview(URL.createObjectURL(selected));
              setFile(selected);
            }}
          />
        </label>
        {file && (
          <button
            type="button"
            className="text-link"
            disabled={busy}
            onClick={() => {
              reset();
              setVersion(Date.now());
            }}
          >
            Discard draft
          </button>
        )}
      </section>
      <div className="admin-preview-heading">
        <h2>{file ? "Draft preview" : "Currently published"}</h2>
        <a
          className="text-link"
          href={`/api/resumes/${slug}?v=${version}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open current PDF <ExternalLink size={16} />
        </a>
      </div>
      {file ? (
        preview && (
          <ResumePdfViewer
            key={preview}
            file={preview}
            title={`${role.title} draft`}
            onReady={setPreviewReady}
          />
        )
      ) : (
        <ResumePdfViewer
          key={`${slug}-${version}`}
          file={`/api/resumes/${slug}?v=${version}`}
          title={role.title}
        />
      )}
      <div className="admin-publish">
        <div>
          <h2>3. Publish resume</h2>
          <p>
            This replaces the public PDF for <strong>{role.title}</strong>.
          </p>
        </div>
        <button
          type="button"
          className="button-primary"
          disabled={busy || !file || !previewReady || !storageReady}
          onClick={publish}
        >
          {busy ? (
            "Publishing…"
          ) : (
            <>
              <Check size={18} /> Publish
            </>
          )}
        </button>
      </div>
      <p
        aria-live="polite"
        role={error ? "alert" : "status"}
        className={error ? "admin-error" : "admin-success"}
      >
        {error || message}
      </p>
    </div>
  );
}
