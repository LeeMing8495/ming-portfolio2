import { projects } from "@/data/resume";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProjectDiagram } from "@/components/ai-workflow";
import type { Metadata } from "next";
export const generateStaticParams = () =>
  projects.map((p) => ({ slug: p.slug }));
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project
    ? { title: project.title, description: project.description }
    : { title: "Project not found" };
}
export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return (
    <main id="main" className="detail-shell">
      <Link className="text-link" href="/#case-studies">
        ← Engineering case studies
      </Link>
      <div className="eyebrow">{project.category}</div>
      <h1>{project.title}</h1>
      <p className="detail-lead">{project.description}</p>
      <div className="project-metrics">
        {project.metrics.map((m) => (
          <div key={m.label}>
            <strong>{m.value}</strong>
            <span>{m.label}</span>
          </div>
        ))}
      </div>
      {[
        ["Problem", project.problem],
        ["My Role", project.role],
        ["Solution", project.solution],
      ].map(([title, text]) => (
        <section className="case-section" key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      <section className="case-section">
        <h2>Architecture</h2>
        <p>
          {project.architecture?.summary ??
            "A conceptual view of the workflow, rather than a disclosure of internal infrastructure."}
        </p>
        <ProjectDiagram
          steps={project.workflow}
          label={
            project.architecture ? "AGENT HARNESS / EXECUTION FLOW" : undefined
          }
        />
        {project.architecture && (
          <>
            <h3 className="harness-heading">Inside the harness</h3>
            <div className="harness-modules">
              {project.architecture.modules.map((module) => (
                <article key={module.name}>
                  <h4>{module.name}</h4>
                  <p>{module.description}</p>
                </article>
              ))}
            </div>
            <h3 className="harness-heading">From task to patch</h3>
            <ol className="harness-stages">
              {project.architecture.stages.map((stage, i) => (
                <li key={stage.title}>
                  <span className="harness-step-number" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4>{stage.title}</h4>
                    <p>{stage.description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="harness-loop">
              Review feedback → another edit and focused check → submit again,
              while the remaining budget permits.
            </p>
            <details className="harness-details">
              <summary>Validation boundaries</summary>
              <p>{project.architecture.limits}</p>
            </details>
          </>
        )}
      </section>
      <section className="case-section">
        <h2>Technical Challenges</h2>
        <p>{project.challenges}</p>
      </section>
      <section className="case-section">
        <h2>Outcomes</h2>
        <ul>
          {project.metrics.map((m) => (
            <li key={m.label}>
              {m.value} {m.label}
              {project.slug === "customer-support" && m.value === "95%"
                ? " compared with manual support"
                : ""}
              .
            </li>
          ))}
        </ul>
        <p className="metrics-note">
          {project.architecture
            ? "Reported result across 150 previously unseen database engineering tasks. The benchmark name and evaluation protocol have not been provided; the result has not been independently verified."
            : "Reported results supplied for this portfolio; not independently verified. Evaluation datasets, sample sizes, and measurement periods have not been provided."}
        </p>
      </section>
      <section className="case-section">
        <h2>Technologies</h2>
        <div className="tags">
          {project.technologies.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </section>
      {(project.github || project.demo) && (
        <div className="contact-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              Live Demo ↗
            </a>
          )}
        </div>
      )}
      <Link className="button-secondary" href="/#case-studies">
        ← Back to engineering case studies
      </Link>
    </main>
  );
}
