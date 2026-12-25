"use client";

import { cn } from "@/lib/utils";
import { useReducedMotion } from "motion/react";
import type { PointerEvent } from "react";

export function MagicCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const moveSpotlight = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spotlight-x",
      `${event.clientX - bounds.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--spotlight-y",
      `${event.clientY - bounds.top}px`,
    );
  };
  return (
    <div className={cn("magic-card", className)} onPointerMove={moveSpotlight}>
      {children}
    </div>
  );
}
export function BorderBeam() {
  return <span className="border-beam" aria-hidden="true" />;
}
