"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import {
  Bot,
  Send,
  Paperclip,
  X,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";
import {
  SOLUTIONS,
  TIMELINES,
  BUDGETS,
  attachmentError,
  ATTACHMENT_ACCEPT,
} from "@/lib/contact";

export function ContactForm({
  email,
  deliveryReady,
}: {
  email: string;
  deliveryReady: boolean;
}) {
  const [attachment, setAttachment] = useState<File | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const submissionRef = useRef("");
  const noticeRef = useRef<HTMLParagraphElement>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !deliveryReady) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setError("");
    setSent(false);
    setPending(true);
    const data = new FormData(form);
    if (!submissionRef.current) submissionRef.current = crypto.randomUUID();
    data.set("submissionId", submissionRef.current);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: data,
        signal: AbortSignal.timeout(25000),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.ok !== true)
        throw new Error(
          result.error ||
            "Your message could not be confirmed. Please try again or email directly.",
        );
      setSent(true);
      form.reset();
      setAttachment(null);
      submissionRef.current = "";
    } catch (cause) {
      setError(
        cause instanceof Error && cause.name !== "TimeoutError"
          ? cause.message
          : "We could not confirm delivery. Please retry or email directly.",
      );
    } finally {
      setPending(false);
      requestAnimationFrame(() => noticeRef.current?.focus());
    }
  }

  return (
    <div className="inquiry-panel">
      <div className="inquiry-heading">
        <h3>
          <Bot size={25} /> Let’s talk about your project
        </h3>
        <p>
          Share the challenge you’re working on and what a useful result would
          look like.
        </p>
      </div>
      <form
        onSubmit={submit}
        onChange={() => {
          submissionRef.current = "";
          setSent(false);
        }}
      >
        <fieldset disabled={pending} className="inquiry-fields">
          <label className="contact-honeypot" aria-hidden="true">
            Leave this blank
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
          <label>
            Name <span aria-hidden="true">*</span>
            <input
              name="name"
              autoComplete="name"
              placeholder="Your name"
              minLength={2}
              maxLength={120}
              required
            />
          </label>
          <label>
            Email <span aria-hidden="true">*</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              maxLength={254}
              required
            />
          </label>
          <label>
            Company <small>(optional)</small>
            <input
              name="company"
              autoComplete="organization"
              placeholder="Your company"
              maxLength={160}
            />
          </label>
          <label>
            Country <small>(optional)</small>
            <input
              name="country"
              autoComplete="country-name"
              placeholder="Your country"
              maxLength={80}
            />
          </label>
          <label>
            AI solution <span aria-hidden="true">*</span>
            <select name="solution" defaultValue="" required>
              <option value="" disabled>
                Select a solution type
              </option>
              {SOLUTIONS.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
          <label>
            Timeline <span aria-hidden="true">*</span>
            <select name="timeline" defaultValue="" required>
              <option value="" disabled>
                Select a timeline
              </option>
              {TIMELINES.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
          <label className="inquiry-full">
            Budget <small>(USD)</small> <span aria-hidden="true">*</span>
            <select name="budget" defaultValue="" required>
              <option value="" disabled>
                Select a budget range
              </option>
              {BUDGETS.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
          <label className="inquiry-full">
            Current challenge <span aria-hidden="true">*</span>
            <textarea
              name="message"
              placeholder="Describe the business problem or workflow you’d like to improve."
              minLength={20}
              maxLength={5000}
              rows={6}
              required
            />
          </label>
          <div className="inquiry-full">
            <label htmlFor="contact-attachment">
              Attachment <small>(optional)</small>
            </label>
            <div className="attachment-picker">
              <Paperclip size={20} aria-hidden="true" />
              <input
                id="contact-attachment"
                name="attachment"
                type="file"
                accept={ATTACHMENT_ACCEPT}
                ref={fileRef}
                aria-describedby="attachment-help"
                onChange={(event) => {
                  const file = event.target.files?.[0] || null;
                  const problem = file ? attachmentError(file) : "";
                  if (problem) {
                    setError(problem);
                    event.target.value = "";
                    setAttachment(null);
                    return;
                  }
                  setAttachment(file);
                  setError("");
                }}
              />
            </div>
            <p id="attachment-help">
              PDF, JPG, PNG, DOCX, or TXT · Maximum 3 MB
            </p>
            {attachment && (
              <div className="attachment-selected">
                <span>{attachment.name}</span>
                <button
                  type="button"
                  aria-label="Remove attachment"
                  onClick={() => {
                    if (fileRef.current) fileRef.current.value = "";
                    setAttachment(null);
                    submissionRef.current = "";
                  }}
                >
                  <X size={16} />
                </button>
              </div>
            )}
          </div>
        </fieldset>
        {!deliveryReady && (
          <p className="contact-delivery-note">
            Online messages are temporarily unavailable.{" "}
            <a href={`mailto:${email}`}>Please email me directly.</a>
          </p>
        )}
        <button
          className="button-primary inquiry-submit"
          type="submit"
          disabled={pending || !deliveryReady}
        >
          {pending ? (
            <LoaderCircle size={19} className="contact-spinner" />
          ) : (
            <Send size={19} />
          )}
          {pending ? "Sending…" : "Send message"}
        </button>
        <p
          className={`inquiry-result ${error ? "is-error" : ""}`}
          role={error ? "alert" : "status"}
          tabIndex={-1}
          ref={noticeRef}
        >
          {sent && (
            <>
              <CheckCircle2 size={18} /> Message sent. Thank you for getting in
              touch.
            </>
          )}
          {error}
        </p>
        <p className="contact-privacy">
          Your details and attachment will be used to respond to this inquiry.{" "}
          <Link href="/privacy">Privacy Policy</Link>
        </p>
      </form>
    </div>
  );
}
