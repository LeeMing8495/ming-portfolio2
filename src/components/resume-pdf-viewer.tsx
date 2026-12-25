"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus, Download } from "lucide-react";
import type { PDFDocumentProxy, PDFDocumentLoadingTask } from "pdfjs-dist";

export function ResumePdfViewer({
  file,
  title,
  onReady,
}: {
  file: string;
  title: string;
  onReady?: (ready: boolean) => void;
}) {
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [width, setWidth] = useState(800);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [pageText, setPageText] = useState("");
  useEffect(() => {
    onReady?.(ready && !error);
  }, [ready, error, onReady]);
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let disposed = false;
    let task: PDFDocumentLoadingTask | undefined;
    void import("pdfjs-dist")
      .then(async (library) => {
        if (disposed) return;
        library.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url,
        ).toString();
        task = library.getDocument({ url: file });
        const document = await task.promise;
        if (!disposed) setPdf(document);
      })
      .catch(() => {
        if (!disposed)
          setError(
            "The preview could not be loaded. You can still download the PDF.",
          );
      });
    return () => {
      disposed = true;
      void task?.destroy();
    };
  }, [file]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.max(200, entry.contentRect.width - 32));
    });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!pdf || !canvasHostRef.current) return;
    let disposed = false;
    let cancel: (() => void) | undefined;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvasHostRef.current.replaceChildren(canvas);
    void pdf
      .getPage(pageNumber)
      .then(async (page) => {
        if (disposed) return;
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({
          scale: (Math.min(width, 1000) / base.width) * zoom,
        });
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.ceil(viewport.width * ratio);
        canvas.height = Math.ceil(viewport.height * ratio);
        canvas.style.width = `${viewport.width}px`;
        canvas.style.height = `${viewport.height}px`;
        const render = page.render({
          canvas,
          viewport,
          transform: [ratio, 0, 0, ratio, 0, 0],
        });
        cancel = () => render.cancel();
        const [, text] = await Promise.all([
          render.promise,
          page.getTextContent(),
        ]);
        if (!disposed) {
          setPageText(
            text.items.map((item) => ("str" in item ? item.str : "")).join(" "),
          );
          setReady(true);
        }
      })
      .catch(() => {
        if (!disposed)
          setError(
            "This page could not be rendered. You can still download the PDF.",
          );
      });
    return () => {
      disposed = true;
      cancel?.();
    };
  }, [pdf, pageNumber, zoom, width]);

  const turnPage = (direction: number) => {
    setReady(false);
    setPageNumber((current) => current + direction);
    viewportRef.current?.scrollTo({ top: 0, left: 0 });
  };

  return (
    <section className="resume-viewer" aria-label={`${title} PDF viewer`}>
      <div className="resume-viewer-toolbar">
        <div className="pdf-controls">
          <button
            aria-label="Previous page"
            disabled={!pdf || pageNumber <= 1}
            onClick={() => turnPage(-1)}
          >
            <ChevronLeft size={18} />
          </button>
          <span aria-live="polite">
            Page {pageNumber} of {pdf?.numPages ?? "…"}
          </span>
          <button
            aria-label="Next page"
            disabled={!pdf || pageNumber >= pdf.numPages}
            onClick={() => turnPage(1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
        <div className="pdf-controls">
          <button
            aria-label="Zoom out"
            disabled={!pdf || zoom <= 0.75}
            onClick={() => setZoom((value) => Math.max(0.75, value - 0.25))}
          >
            <Minus size={17} />
          </button>
          <button
            disabled={!pdf}
            onClick={() => setZoom(1)}
            aria-label="Fit PDF to width"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            aria-label="Zoom in"
            disabled={!pdf || zoom >= 2}
            onClick={() => setZoom((value) => Math.min(2, value + 0.25))}
          >
            <Plus size={17} />
          </button>
        </div>
        <div className="pdf-controls">
          <a className="text-link" href={file} download>
            <Download size={16} /> Download
          </a>
        </div>
      </div>
      <div
        className="resume-pdf-viewport"
        ref={viewportRef}
        tabIndex={0}
        role="region"
        aria-label="Scrollable resume preview"
      >
        {!ready && !error && (
          <p className="resume-viewer-note" role="status">
            Loading PDF…
          </p>
        )}
        {error && (
          <p className="resume-viewer-note" role="alert">
            {error}
          </p>
        )}
        <div
          ref={canvasHostRef}
          className="resume-pdf-pages"
          data-ready={ready}
        />
      </div>
      <div className="sr-only" aria-label={`Resume text, page ${pageNumber}`}>
        {pageText}
      </div>
      <noscript>
        <p className="resume-viewer-note">
          Enable JavaScript to preview, or use Download PDF above.
        </p>
      </noscript>
    </section>
  );
}
