"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

export function ProfilePhotoMotion({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = frameRef.current;
    if (!element) return;
    let visible = false;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      element.dataset.scanning = String(
        visible && !document.hidden && !motion.matches,
      );
      if (motion.matches) {
        delete element.dataset.active;
        element.style.setProperty("--photo-rotate-x", "0deg");
        element.style.setProperty("--photo-rotate-y", "0deg");
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, []);
  const followPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    const x = Math.max(
      0,
      Math.min(1, (event.clientX - bounds.left) / bounds.width),
    );
    const y = Math.max(
      0,
      Math.min(1, (event.clientY - bounds.top) / bounds.height),
    );
    element.dataset.active = "true";
    element.style.setProperty("--photo-rotate-x", `${(0.5 - y) * 6}deg`);
    element.style.setProperty("--photo-rotate-y", `${(x - 0.5) * 6}deg`);
    element.style.setProperty("--photo-light-x", `${x * 100}%`);
    element.style.setProperty("--photo-light-y", `${y * 100}%`);
  };

  const reset = (event: PointerEvent<HTMLDivElement>) => {
    delete event.currentTarget.dataset.active;
    event.currentTarget.style.setProperty("--photo-rotate-x", "0deg");
    event.currentTarget.style.setProperty("--photo-rotate-y", "0deg");
  };

  return (
    <div
      ref={frameRef}
      className="profile-photo-interaction"
      onPointerEnter={followPointer}
      onPointerMove={followPointer}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </div>
  );
}
