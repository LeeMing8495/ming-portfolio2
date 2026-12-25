"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState, type MouseEvent } from "react";
import {
  Home,
  BriefcaseBusiness,
  FolderCode,
  BookOpen,
  FileText,

  Mail,
  Moon,
  Sun,
} from "lucide-react";
import { Dock, DockIcon } from "@/components/magicui/dock";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useReducedMotion } from "motion/react";

const sections = [
  "Summary",
  "Work Experience",
  "Projects",
  "Notes",
  "Resumes",
  "Contact",
];
const ids = [
  "summary",
  "experience",
  "projects",
  "blogs",
  "resumes",
  "contact",
];
export default function Navbar() {
  const reducedMotion = useReducedMotion();
  const icons = [
    Home,
    BriefcaseBusiness,
    FolderCode,
    BookOpen,
    FileText,

    Mail,
  ];
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const [active, setActive] = useState("summary");
  useEffect(() => {
    if (pathname !== "/") return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const offset =
        (document.querySelector(".top-header")?.getBoundingClientRect()
          .bottom ?? 0) + 48;
      let current = "summary";
      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= offset)
          current = id;
      }
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 8
      )
        current = "contact";
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);
  const navigateToSection = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    if (
      pathname !== "/" ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    )
      return;
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    if (window.location.hash !== `#${id}`)
      window.history.pushState(null, "", `/#${id}`);
    section.scrollIntoView({ block: "start" });
  };
  const currentSection = pathname.startsWith("/projects/")
    ? "projects"
    : pathname.startsWith("/blog")
      ? "blogs"
      : pathname.startsWith("/resumes/")
        ? "resumes"
        : pathname === "/"
          ? active
          : "";
  return (
    <>
      <header className="top-header">
        <div className="top-bar-shell">
          <Link
            href="/#summary"
            className="desk-brand"
            aria-label="Portfolio home"
          >
            <span className="brand-initials" aria-hidden="true">
              LM
            </span>
            <span className="brand-name">Lee Ming</span>
          </Link>
          <nav className="top-navigation" aria-label="Main navigation">
            {sections.map((label, i) => (
                <Link
                  key={label}
                  href={`/#${ids[i]}`}
                  onClick={(event) => navigateToSection(event, ids[i])}
                  className={currentSection === ids[i] ? "active" : undefined}
                  aria-current={
                    currentSection === ids[i] ? "location" : undefined
                  }
                >
                  {label}
                </Link>
            ))}
          </nav>

        </div>
      </header>
      <div className="dock-header">
        <nav aria-label="Quick navigation">
          <Dock
            magnification={reducedMotion ? 40 : 48}
            className="portfolio-dock"
          >
            {sections.map((label, i) => {
              const Icon = icons[i];
              return (
                <DockIcon key={label}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Link
                        href={`/#${ids[i]}`}
                        onClick={(event) => navigateToSection(event, ids[i])}
                        aria-label={label}
                        className={`dock-link ${currentSection === ids[i] ? "active" : ""}`}
                        aria-current={
                          currentSection === ids[i] ? "location" : undefined
                        }
                      >
                        <Icon size={20} />
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="top">{label}</TooltipContent>
                  </Tooltip>
                </DockIcon>
              );
            })}
            <span className="dock-divider" />
            <DockIcon>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className="dock-link theme-toggle"
                    aria-label="Toggle light and dark theme"
                    onClick={() =>
                      setTheme(resolvedTheme === "dark" ? "light" : "dark")
                    }
                  >
                    <Sun className="dark:block hidden" size={20} />
                    <Moon className="dark:hidden" size={20} />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">Change theme</TooltipContent>
              </Tooltip>
            </DockIcon>
          </Dock>
        </nav>
      </div>
    </>
  );
}
