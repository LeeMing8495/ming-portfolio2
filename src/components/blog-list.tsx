import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BookOpen, Code2 } from "lucide-react";
import { publishedPosts } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
export function BlogList() {
  return publishedPosts.length ? (
    <div className="project-grid">
      {publishedPosts.map((post) => (
        <Link
          className="article-card"
          key={post._meta.path}
          href={`/blog/${post._meta.path}`}
        >
          <div className={`article-art${post.image ? " article-cover" : ""}`}>
            {post.image ? (
              <Image
                src={post.image}
                alt={post.imageAlt || post.title}
                fill
                sizes="(max-width: 800px) 90vw, 580px"
              />
            ) : (
              <Code2 size={42} />
            )}
          </div>
          <div className="tags">
            {post.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <h3>{post.title}</h3>
          <p>{post.summary}</p>
          <small>
            <time dateTime={post.publishedAt}>
              {formatDate(post.publishedAt)}
            </time>{" "}
            · ~{post.readingTimeLabel} read
          </small>
          <ArrowUpRight size={18} />
        </Link>
      ))}
    </div>
  ) : (
    <div className="blog-empty">
      <div className="empty-icon">
        <BookOpen size={28} />
      </div>
      <div>
        <span className="eyebrow">NOTES FROM THE WORKBENCH</span>
        <h3>Ideas worth writing down.</h3>
        <p>
          Technical writing on retrieval, AI agents, and production engineering
          is on the way. No articles published yet.
        </p>
      </div>
      <span className="coming-soon">
        In the works <span className="status-dot" />
      </span>
    </div>
  );
}
