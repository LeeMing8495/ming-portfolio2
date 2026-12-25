"use client";

import { useEffect, useRef } from "react";

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  driftX: number;
  driftY: number;
  phase: number;
  size: number;
};

export function BackgroundSparkles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0,
      height = 0,
      frame = 0,
      lastTime = 0;
    let dark = document.documentElement.classList.contains("dark");
    let sparks: Spark[] = [];
    let pointer: { x: number; y: number } | null = null;

    const draw = (time: number, dt = 0) => {
      context.clearRect(0, 0, width, height);
      const colors = dark
        ? ["103,223,238", "145,174,224", "121,198,167"]
        : ["49,90,214", "85,105,145", "40,128,137"];
      for (const spark of sparks) {
        if (dt) {
          if (pointer) {
            const dx = spark.x - pointer.x,
              dy = spark.y - pointer.y;
            const distance = Math.hypot(dx, dy);
            if (distance < 145) {
              const force = (1 - distance / 145) * 340;
              spark.vx +=
                (distance > 0.1 ? dx / distance : Math.cos(spark.phase)) *
                force *
                dt;
              spark.vy +=
                (distance > 0.1 ? dy / distance : Math.sin(spark.phase)) *
                force *
                dt;
            }
          }
          const damping = Math.exp(-2 * dt);
          spark.vx *= damping;
          spark.vy *= damping;
          spark.x += (spark.driftX + spark.vx) * dt;
          spark.y += (spark.driftY + spark.vy) * dt;
          if (spark.x < -15) spark.x = width + 15;
          if (spark.x > width + 15) spark.x = -15;
          if (spark.y < -15) spark.y = height + 15;
          if (spark.y > height + 15) spark.y = -15;
        }
      }
      sparks.forEach((spark, index) => {
        for (let j = index + 1; j < sparks.length; j++) {
          const other = sparks[j];
          const distance = Math.hypot(spark.x - other.x, spark.y - other.y);
          if (distance < 115) {
            context.strokeStyle = `rgba(${colors[0]},${(1 - distance / 115) * (dark ? 0.11 : 0.08)})`;
            context.lineWidth = 0.6;
            context.beginPath();
            context.moveTo(spark.x, spark.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }
        const alpha =
          (dark ? 0.3 : 0.23) +
          (Math.sin(time / 1800 + spark.phase) + 1) * 0.12;
        const color = colors[index % colors.length];
        context.fillStyle = `rgba(${color},${alpha})`;
        context.beginPath();
        context.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
        context.fill();
        if (index % 7 === 0) {
          context.strokeStyle = `rgba(${color},${alpha * 0.7})`;
          context.lineWidth = 0.7;
          const radius = spark.size * 3;
          context.beginPath();
          context.moveTo(spark.x - radius, spark.y);
          context.lineTo(spark.x + radius, spark.y);
          context.moveTo(spark.x, spark.y - radius);
          context.lineTo(spark.x, spark.y + radius);
          context.stroke();
        }
      });
    };
    const tick = (time: number) => {
      if (document.hidden || motion.matches) {
        frame = 0;
        return;
      }
      if (!lastTime || time - lastTime >= 32) {
        const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
        draw(time, dt);
        lastTime = time;
      }
      frame = requestAnimationFrame(tick);
    };
    const syncMotion = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      pointer = null;
      if (!document.hidden) {
        draw(0);
        if (!motion.matches) frame = requestAnimationFrame(tick);
      }
    };
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      sparks = Array.from(
        {
          length: Math.max(
            18,
            Math.min(75, Math.round((width * height) / 17000)),
          ),
        },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0,
          vy: 0,
          driftX: (Math.random() - 0.5) * 8,
          driftY: (Math.random() - 0.5) * 8,
          phase: Math.random() * Math.PI * 2,
          size: 0.8 + Math.random() * 1.1,
        }),
      );
      draw(0);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && !motion.matches)
        pointer = { x: event.clientX, y: event.clientY };
    };
    const clearPointer = () => {
      pointer = null;
    };
    const themeObserver = new MutationObserver(() => {
      dark = document.documentElement.classList.contains("dark");
      if (motion.matches) draw(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    resize();
    syncMotion();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", clearPointer);
    document.documentElement.addEventListener("pointerleave", clearPointer);
    document.addEventListener("visibilitychange", syncMotion);
    motion.addEventListener("change", syncMotion);
    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", clearPointer);
      document.documentElement.removeEventListener(
        "pointerleave",
        clearPointer,
      );
      document.removeEventListener("visibilitychange", syncMotion);
      motion.removeEventListener("change", syncMotion);
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      className="background-sparkles"
      aria-hidden="true"
    />
  );
}
