import Link from "next/link";
import { LiveProjects } from "@/components/live-projects";
import {
  ArrowUpRight,
  ChevronDown,
  Building2,
  Terminal,
  Cpu,
  Database,
  Code2,
  Cloud,
  Wallet,
  Layers,
} from "lucide-react";
import { DATA, experiences, projects, capabilities } from "@/data/resume";
import { OrbitalSystem } from "@/components/orbital-system";
import { AnimatedDetails } from "@/components/animated-details";
import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCases } from "@/components/project-cases";
import { AIWorkflow } from "@/components/ai-workflow";
import { BlogList } from "@/components/blog-list";
import { Resumes } from "@/components/resumes";
import { ContactSection } from "@/components/contact-section";
import { ContactLinks } from "@/components/contact-links";
import { Badge } from "@/components/ui/badge";
function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export default function Home() {
  return (
    <main id="main" className="page-shell">
      <section id="summary" className="hero console-hero">
        <BlurFade className="identity-column">
          <div className="desk-label">
            <Terminal size={16} className="shrink-0" />
            <span>
              SENIOR SOFTWARE ENGINEER / APPLIED AI &amp; FORWARD DEPLOYED
              ENGINEERING PROFILE
            </span>
          </div>
          <div className="identity-terminal">
            <div className="terminal-bar">
              <span className="window-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>identity.ts</span>
              <span className="terminal-format">UTF-8</span>
            </div>
            <div className="terminal-content">
              <p className="terminal-prompt">
                <span>portfolio</span>
                <span className="muted">@local:~$</span> cat profile
                <span className="terminal-cursor" aria-hidden="true">
                  ▍
                </span>
              </p>
              <p className="identity-name">{DATA.name}</p>
              <h1>
                Senior Software
                <br />
                <span>Engineer.</span>
              </h1>
              <p className="hero-description">{DATA.description}</p>
              <div className="focus-chips">
                <span>
                  <Cloud size={16} /> SaaS Platforms
                </span>
                <span>
                  <Wallet size={16} /> Fintech Systems
                </span>
                <span>
                  <Layers size={16} /> Full-Stack Development
                </span>
                <span>
                  <Code2 size={16} /> Backend &amp; APIs
                </span>
                <span>
                  <Cpu size={16} /> AI Applications
                </span>
                <span>
                  <Database size={16} /> RAG &amp; Agents
                </span>
              </div>
            </div>
          </div>
          <div className="hero-actions">

            <Link className="button-secondary" href="#projects">
              Explore projects <ArrowUpRight size={18} />
            </Link>
            <Link className="button-secondary" href="#resumes">
              View Resume <ArrowUpRight size={18} />
            </Link>
          </div>
          <ContactLinks />
        </BlurFade>
        <aside className="profile-console" aria-label="Engineer profile">
          <div className="panel-heading">
            <span>ENGINEER.PROFILE</span>
          </div>
          <dl className="profile-facts">
            <div>
              <dt>FOCUS</dt>
              <dd>SaaS · Fintech · AI products · Workflow automation</dd>
            </div>
            <div>
              <dt>STACK</dt>
              <dd>
                TypeScript · Next.js · Node.js · Python · FastAPI · PostgreSQL
              </dd>
            </div>
            <div>
              <dt>APPROACH</dt>
              <dd>Product-focused, end-to-end delivery</dd>
            </div>
            <div>
              <dt>FOUNDATION</dt>
              <dd>Full-stack, APIs &amp; cloud systems</dd>
            </div>
          </dl>
        </aside>
      </section>
      <section className="systems-section" aria-labelledby="systems-heading">
        <div className="systems-copy">
          <span className="section-code">HOW I BUILD SOFTWARE</span>
          <h2 id="systems-heading">
            From real problems
            <br />
            to working products.
          </h2>
          <p>
            I turn customer needs into software—from user interfaces and backend
            services to AI workflows—with attention to reliability, integration,
            and everyday use.
          </p>
          <ol className="systems-stages">
            <li>
              <span>01</span>
              <div>
                <h3>Understand the workflow</h3>
                <p>
                  Identify the users, business rules, and constraints. Define
                  what a successful result looks like before choosing the
                  technology.
                </p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Build across the stack</h3>
                <p>
                  Connect interfaces, APIs, and data into a complete product.
                  Add AI where it provides a clear benefit.
                </p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Validate, ship, and improve</h3>
                <p>
                  Test critical paths, handle failures, and refine the product
                  through real-world feedback.
                </p>
              </div>
            </li>
          </ol>
        </div>
        <OrbitalSystem />
      </section>
      <section className="section" aria-label="Education"><div className="section-heading"><span className="section-code">EDUCATION</span><h2>{DATA.education.school}</h2><p>{DATA.education.degree}</p><p>{DATA.education.location} · {DATA.education.dates}</p></div></section>
      <div className="build-pipeline">
        <div className="section-heading">
          <span className="section-code">01 / CAPABILITIES</span>
          <h2>Engineering across the stack.</h2>
          <p>
            Full-stack development, backend systems, and applied AI—connected
            through hands-on product delivery.
          </p>
        </div>
        <div className="pipeline-grid">
          {capabilities.map(({ title, text, tools }, i) => {
            const Icon = [Layers, Database, Cpu, Cloud][i];
            return (
              <div className="pipeline-card" key={title}>
                <div>
                  <Icon size={23} />
                  <span>0{i + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <div className="tags">
                  {tools.map((t) => (
                    <Badge key={t} variant="outline">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <section id="experience" className="section">
        <span className="section-code">02 / EXPERIENCE</span>
        <SectionHeading title="Engineering in practice." />
        <div className="timeline">
          {experiences.map((work, i) => (
            <AnimatedDetails
              className="experience"
              key={work.company}
              defaultOpen={i === 0}
              summary={
                <>
                  <span className="company-mark">
                    <Building2 size={22} />
                  </span>
                  <span className="experience-heading">
                    <strong>{work.company}</strong>
                    <span>{work.role}</span>
                    <small>{work.location}</small>
                  </span>
                  <span className="experience-date">
                    {work.dates}
                    <ChevronDown size={16} />
                  </span>
                </>
              }
            >
              <div className="experience-body">
                <p className="work-context">{work.context}</p>
                <ul>
                  {work.achievements.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
                <div className="tags">
                  {work.technologies.map((t) => (
                    <Badge variant="secondary" key={t}>
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </AnimatedDetails>
          ))}
        </div>
      </section>
      <section
        id="projects"
        className="section"
        aria-labelledby="live-projects-heading"
      >
        <span className="section-code">03 / PROJECTS</span>
        <div className="section-heading">
          <h2 id="live-projects-heading">Projects</h2>
          <p>Built, shipped, and ready to explore.</p>
        </div>
        <LiveProjects />
      </section>
      <section id="case-studies" className="section">
        <span className="section-code">04 / ENGINEERING CASE STUDIES</span>
        <SectionHeading
          title="The engineering behind the work."
          description="Problems, technical decisions, and implementation details across software and AI projects."
        />
        <ProjectCases projects={projects.filter((project) => project.slug !== "docops-ai")} />
        <AnimatedDetails
          className="workflow-details"
          summary={
            <>
              How these AI systems fit together <ChevronDown size={16} />
            </>
          }
        >
          <AIWorkflow />
        </AnimatedDetails>
        <p className="metrics-note">
          Reported project outcomes. Evaluation context is noted in each case
          study.
        </p>
      </section>
      <section id="blogs" className="section">
        <span className="section-code">05 / ENGINEERING NOTES</span>
        <SectionHeading
          title="Notes from building software."
          description="Practical lessons and technical explorations across full-stack development, backend systems, and applied AI."
        />
        <BlogList />
        <Link className="text-link blog-index-link" href="/blog">
          Browse all engineering notes <ArrowUpRight size={16} />
        </Link>
      </section>
      <section id="resumes" className="section">
        <span className="section-code">06 / RESUMES</span>
        <SectionHeading
          title="Resumes"
          description="A focused view of my experience, tailored to the work your team needs."
        />
        <Resumes />
      </section>
      <ContactSection />
    </main>
  );
}
