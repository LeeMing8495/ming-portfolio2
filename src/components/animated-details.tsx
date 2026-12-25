"use client";

import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

/** Native disclosure semantics, enhanced with interruptible height transitions. */
export function AnimatedDetails({
  summary,
  children,
  className,
  defaultOpen = false,
}: {
  summary: ReactNode;
  children: ReactNode;
  className?: string;
  defaultOpen?: boolean;
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<Animation | null>(null);
  const targetOpen = useRef(defaultOpen);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => animationRef.current?.finish();
    const onPreferenceChange = () => {
      if (preference.matches) finish();
    };
    preference.addEventListener("change", onPreferenceChange);
    window.addEventListener("resize", finish);
    return () => {
      preference.removeEventListener("change", onPreferenceChange);
      window.removeEventListener("resize", finish);
      animationRef.current?.cancel();
    };
  }, []);

  const toggle = (event: MouseEvent<HTMLElement>) => {
    const details = detailsRef.current;
    const content = contentRef.current;
    if (!details || !content) return;
    event.preventDefault();
    const nextOpen = animationRef.current ? !targetOpen.current : !details.open;
    const startHeight = details.getBoundingClientRect().height;
    animationRef.current?.cancel();
    animationRef.current = null;
    targetOpen.current = nextOpen;
    details.dataset.expanded = String(nextOpen);
    details.open = nextOpen;
    content.inert = !nextOpen;
    const endHeight = details.getBoundingClientRect().height;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      delete details.dataset.folding;
      return;
    }
    // Keep content mounted while closing; hide it only after the fold completes.
    details.open = true;
    details.dataset.folding = "true";
    const animation = details.animate(
      [{ height: `${startHeight}px` }, { height: `${endHeight}px` }],
      { duration: 360, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" },
    );
    animationRef.current = animation;
    animation.onfinish = () => {
      details.open = nextOpen;
      animation.cancel();
      animationRef.current = null;
      delete details.dataset.folding;
    };
  };

  return (
    <details
      ref={detailsRef}
      className={cn("fold-card", className)}
      open={defaultOpen}
    >
      <summary onClick={toggle}>{summary}</summary>
      <div ref={contentRef} className="fold-content">
        {children}
      </div>
    </details>
  );
}
