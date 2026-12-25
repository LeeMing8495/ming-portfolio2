"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, FolderCode } from "lucide-react";
import type { Project } from "@/data/resume";
import { MagicCard } from "@/components/magicui/magic-card";
import { ProjectDiagram } from "@/components/ai-workflow";
import { Badge } from "@/components/ui/badge";
const filters = [
  "All projects",
  "RAG systems",
  "Automation",
  "AI agents",
] as const;
type Filter = (typeof filters)[number];
function group(project: Project): Filter {
  if (project.technologies.includes("RAG")) return "RAG systems";
  if (project.technologies.includes("Agent Automation")) return "AI agents";
  return "Automation";
}
export function ProjectCases({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All projects");
  const shown = projects.filter(
    (p) => filter === "All projects" || group(p) === filter,
  );
  return (
    <>
      <div
        className="project-filters"
        role="group"
        aria-label="Filter projects"
      >
        {filters.map((label) => (
          <button
            type="button"
            key={label}
            aria-pressed={filter === label}
            onClick={() => setFilter(label)}
          >
            {label}
            {label === "All projects" && (
              <span>{projects.length.toString().padStart(2, "0")}</span>
            )}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        Showing {shown.length} projects
      </p>
      <div className="project-grid">
        {shown.map((project) => {
          const i = projects.findIndex((p) => p.slug === project.slug);
          return (
            <MagicCard key={project.slug} className="project-card">
              <div className="case-file-bar">
                <span>
                  <FolderCode size={15} /> CASE_
                  {(i + 1).toString().padStart(2, "0")}
                </span>
                <span>{group(project)}</span>
              </div>
              {project.image ? <Image src={project.image} alt={`${project.title} preview placeholder`} width={960} height={540} className="w-full h-auto" /> : <ProjectDiagram
                steps={project.workflow}
                index={i}
                label={
                  project.architecture
                    ? "AGENT HARNESS / EXECUTION FLOW"
                    : undefined
                }
              />}
              <div className="project-content">
                <span className="eyebrow">{project.category}</span>
                <h3>
                  <Link href={`/projects/${project.slug}`}>
                    {project.title}
                  </Link>
                </h3>
                <p>{project.description}</p>
                <div className="case-notes">
                  <span>BUILT WITH</span>
                  <div className="tags">
                    {project.technologies.map((t) => (
                      <Badge variant="outline" key={t}>
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="project-metrics">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
                <Link className="case-link" href={`/projects/${project.slug}`}>
                  Read case study <ArrowUpRight size={18} />
                </Link>
              </div>
            </MagicCard>
          );
        })}
      </div>
    </>
  );
}
