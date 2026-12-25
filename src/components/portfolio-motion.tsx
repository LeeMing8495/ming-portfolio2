"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Progressive enhancement: content stays visible without JavaScript. */
export function PortfolioMotion() {
  const pathname = usePathname();
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    let observer: IntersectionObserver | undefined;
    const setup = () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      if (preference.matches) return;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            observer?.unobserve(entry.target);
            const animation = entry.target.animate(
              [
                {
                  opacity: 0.35,
                  transform: "translateY(18px)",
                  filter: "blur(3px)",
                },
                { opacity: 1, transform: "translateY(0)", filter: "blur(0)" },
              ],
              { duration: 650, easing: "cubic-bezier(.2,.7,.2,1)" },
            );
            animations.add(animation);
            animation.onfinish = () => animations.delete(animation);
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
      );
      document
        .querySelectorAll(
          ".pipeline-card, .section-heading, .experience, .project-card, .blog-empty, .resume-card, .contact-section, .case-section",
        )
        .forEach((el) => observer?.observe(el));
    };
    setup();
    preference.addEventListener("change", setup);
    return () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      preference.removeEventListener("change", setup);
    };
  }, [pathname]);
  return null;
}
