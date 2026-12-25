import Image from "next/image";
import { ArrowUpRight, BookOpen, Search, FileCheck2 } from "lucide-react";

export function LiveProjects() {
  return (
    <>
    <article className="live-project">
      <a
        className="live-project-preview"
        href="https://enterprise-knowledgebase.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit KnowledgeBase website (opens in a new tab)"
      >
        <div className="live-project-browser" aria-hidden="true">
          <span className="live-project-dots">
            <i />
            <i />
            <i />
          </span>
          <span>enterprise-knowledgebase.vercel.app</span>
          <ArrowUpRight size={16} />
        </div>
        <Image
          src="/images/projects/knowledgebase.webp"
          alt="KnowledgeBase website showing its knowledge assistant alongside a cited source document."
          width={1440}
          height={960}
          sizes="(max-width: 800px) 100vw, 60vw"
        />
        <span className="live-project-preview-link">
          Explore KnowledgeBase <ArrowUpRight size={18} />
        </span>
      </a>
      <div className="live-project-copy">
        <span className="live-project-label">
          <span aria-hidden="true" /> LIVE WEBSITE
        </span>
        <h3>KnowledgeBase</h3>
        <p className="live-project-subtitle">
          Your documents. Answers with evidence.
        </p>
        <p>
          A RAG workspace for bringing team knowledge together, asking
          questions, and following citations back to the original documents.
        </p>
        <ul className="live-project-features">
          <li>
            <BookOpen size={20} />
            <span>
              <strong>Organized knowledge</strong>Document collections keep
              conversations focused.
            </span>
          </li>
          <li>
            <Search size={20} />
            <span>
              <strong>Hybrid retrieval</strong>Semantic and keyword search with
              reranking.
            </span>
          </li>
          <li>
            <FileCheck2 size={20} />
            <span>
              <strong>Traceable answers</strong>Page-level PDF citations connect
              answers to sources.
            </span>
          </li>
        </ul>
        <a
          className="button-primary live-project-cta"
          href="https://enterprise-knowledgebase.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit website <ArrowUpRight size={18} />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </article>
    <article className="live-project mt-10">
      <div className="live-project-preview">
        <div className="live-project-browser"><span>DocOps AI / Invoice Document Intelligence</span></div>
        <Image src="/images/projects/docops-ai.webp" alt="DocOps AI invoice document intelligence preview" width={1672} height={941} sizes="(max-width: 800px) 100vw, 60vw" />
      </div>
      <div className="live-project-copy">
        <span className="live-project-label">IN DEVELOPMENT · NOVEMBER 2026 – PRESENT</span>
        <h3>DocOps AI</h3>
        <p className="live-project-subtitle">Invoice Document Intelligence</p>
        <p>A Python pipeline using invoice2data, Docling, and PaddleOCR to extract invoice fields and line items from varied layouts.</p>
        <ul className="live-project-features">
          <li><FileCheck2 size={20} /><span><strong>Field and line-item extraction</strong>Process invoices across different document layouts.</span></li>
          <li><Search size={20} /><span><strong>Table recovery</strong>Test OCR agreement and table geometry to improve line-item coverage.</span></li>
          <li><BookOpen size={20} /><span><strong>Numeric validation</strong>Use arithmetic checks to preserve numeric accuracy.</span></li>
        </ul>
        <p>Python · invoice2data · Docling · PaddleOCR</p>
      </div>
    </article>
    </>
  );
}
