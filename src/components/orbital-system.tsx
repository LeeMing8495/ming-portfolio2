"use client";

import { useEffect, useRef, useId } from "react";

type Point = [number, number, number];
const TAU = Math.PI * 2;
function rotate([x, y, z]: Point, pitch: number, yaw: number, roll = 0): Point {
  const y1 = y * Math.cos(pitch) - z * Math.sin(pitch);
  const z1 = y * Math.sin(pitch) + z * Math.cos(pitch);
  const x2 = x * Math.cos(yaw) + z1 * Math.sin(yaw);
  const z2 = -x * Math.sin(yaw) + z1 * Math.cos(yaw);
  return [
    x2 * Math.cos(roll) - y1 * Math.sin(roll),
    x2 * Math.sin(roll) + y1 * Math.cos(roll),
    z2,
  ];
}
export function OrbitalSystem() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const helpId = useId();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = preference.matches;
    let dark = document.documentElement.classList.contains("dark");
    let width = 440,
      height = 440;
    let yaw = 0.55,
      pitch = -0.38,
      targetYaw = yaw,
      targetPitch = pitch;
    let hoverX = 0,
      hoverY = 0,
      pulseStart = -Infinity;
    let dragging = false,
      pointerId: number | null = null,
      lastX = 0,
      lastY = 0;
    let animationTime = 0;
    let inView = true,
      frame = 0,
      previous = 0,
      disposed = false;

    const project = (point: Point) => {
      const [x, y, z] = rotate(point, pitch + hoverY, yaw + hoverX);
      const perspective = 3.7 / (3.7 - z);
      const scale = Math.min(width, height) * 0.37;
      return {
        x: width / 2 + x * scale * perspective,
        y: height / 2 + y * scale * perspective,
        z,
      };
    };
    const drawPath = (
      points: Point[],
      color: string,
      opacity: number,
      lineWidth = 0.75,
    ) => {
      ctx.beginPath();
      for (let i = 0; i < points.length; i++) {
        const p = project(points[i]);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = color;
      ctx.globalAlpha = opacity;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
      ctx.globalAlpha = 1;
    };
    // An exploded product stack: interfaces, connected services, data and cloud.
    // Deliberately architectural geometry rather than rings or an atom metaphor.
    const draw = (time: number) => {
      const colors = dark
        ? ["#6ecaff", "#94a8ff", "#f0bc78"]
        : ["#28638a", "#5969a2", "#936025"];
      const ink = dark ? "#dce8f4" : "#27394c";
      ctx.clearRect(0, 0, width, height);
      const plane = (y: number, size: number): Point[] => [
        [-size, y, -size],
        [size, y, -size],
        [size, y, size],
        [-size, y, size],
        [-size, y, -size],
      ];
      const dot = (point: Point, color: string, radius = 2) => {
        const p = project(point);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, TAU);
        ctx.fill();
      };
      // Three floating square substrates, with etched traces and raised pins.
      const levels = [-0.65, 0, 0.65];
      levels.forEach((y, layer) => {
        const face = plane(y, 0.66);
        ctx.beginPath();
        face.forEach((point, i) => {
          const p = project(point);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.fillStyle = dark ? "#101f3240" : "#e9eef550";
        ctx.fill();
        drawPath(face, colors[layer], 0.8, 1.2);
        drawPath(plane(y + 0.045, 0.66), colors[layer], 0.25);
        for (let i = -2; i <= 2; i++) {
          const t = i * 0.22;
          drawPath(
            [
              [-0.66, y, t],
              [0.66, y, t],
            ],
            colors[layer],
            0.14,
          );
          drawPath(
            [
              [t, y, -0.66],
              [t, y, 0.66],
            ],
            colors[layer],
            0.14,
          );
        }
        for (const x of [-0.66, 0.66])
          for (const z of [-0.66, 0.66]) {
            dot([x, y, z], colors[layer], 2.5);
            drawPath(
              [
                [x, y, z],
                [x, y - 0.1, z],
              ],
              colors[layer],
              0.7,
            );
          }
      });
      // Interface panels on the presentation layer.
      for (let i = 0; i < 4; i++) {
        const x = -0.42 + (i % 2) * 0.46,
          z = -0.4 + Math.floor(i / 2) * 0.46;
        drawPath(
          [
            [x, -0.69, z],
            [x + 0.28, -0.69, z],
            [x + 0.28, -0.69, z + 0.32],
            [x, -0.69, z + 0.32],
            [x, -0.69, z],
          ],
          colors[0],
          0.8,
        );
        for (let j = 0; j < 3; j++)
          drawPath(
            [
              [x + 0.05, -0.7, z + 0.08 + j * 0.07],
              [x + 0.21 - j * 0.03, -0.7, z + 0.08 + j * 0.07],
            ],
            colors[0],
            0.55,
          );
      }
      // A service mesh connects API endpoints and application logic.
      const nodes: Point[] = [];
      for (let i = 0; i < 9; i++)
        nodes.push([
          ((i % 3) - 1) * 0.38,
          -0.07,
          (Math.floor(i / 3) - 1) * 0.38,
        ]);
      nodes.forEach((point, i) => {
        for (const j of [i + 1, i + 3])
          if (j < nodes.length && (j !== i + 1 || i % 3 !== 2))
            drawPath([point, nodes[j]], colors[1], 0.5);
        dot(point, colors[1], i === 4 ? 5 : 2.5);
      });
      // Two infrastructure modules represent persistent data and cloud runtime.
      for (const x of [-0.4, 0.15]) {
        const bottom: Point[] = [
          [x, 0.63, -0.24],
          [x + 0.26, 0.63, -0.24],
          [x + 0.26, 0.63, 0.24],
          [x, 0.63, 0.24],
          [x, 0.63, -0.24],
        ];
        const top = bottom.map(([a, b, c]): Point => [a, b - 0.16, c]);
        drawPath(bottom, colors[2], 0.55);
        drawPath(top, colors[2], 0.9, 1.2);
        for (let i = 0; i < 4; i++)
          drawPath([bottom[i], top[i]], colors[2], 0.6);
      }
      const elapsed = (time - pulseStart) / 1400;
      for (let i = 0; i < 4; i++) {
        const x = (i % 2 ? 1 : -1) * 0.38,
          z = (i < 2 ? 1 : -1) * 0.38;
        const path: Point[] = [
          [x, -0.65, z],
          [x, -0.32, z],
          [x * 0.5, 0, z * 0.5],
          [x * 0.5, 0.32, z * 0.5],
          [x, 0.65, z],
        ];
        drawPath(path, ink, 0.25);
        const t =
          elapsed >= 0 && elapsed < 1
            ? elapsed
            : reduced
              ? 0.5
              : (animationTime / 6000 + i * 0.25) % 1;
        const flow = i % 2 === 0 ? t : 1 - t;
        const position = flow * 4;
        const segment = Math.min(3, Math.floor(position));
        const f = position - segment;
        const point = path[segment].map(
          (v, k) => v + (path[segment + 1][k] - v) * f,
        ) as Point;
        dot(point, colors[Math.min(2, Math.floor(t * 3))], 3);
      }
      // Screen-space annotation rails remain legible while the sculpture rotates.
      const labels = [
        "01 / INTERFACES",
        "02 / SERVICES & APIS",
        "03 / DATA & CLOUD",
      ];
      ctx.font = `${width < 340 ? 9 : 11}px monospace`;
      ctx.textBaseline = "middle";
      labels.forEach((label, i) => {
        const y = height * (0.12 + i * 0.37);
        ctx.fillStyle = colors[i];
        ctx.fillText(label, 18, y);
        ctx.strokeStyle = colors[i];
        ctx.globalAlpha = 0.35;
        ctx.beginPath();
        ctx.moveTo(18, y + 13);
        ctx.lineTo(62, y + 13);
        ctx.stroke();
        ctx.globalAlpha = 1;
      });
    };
    const tick = (time: number) => {
      frame = 0;
      if (disposed || !inView || document.hidden) return;
      const dt = Math.min(time - previous || 16, 50);
      previous = time;
      if (!reduced && !dragging) {
        animationTime += dt;
        // A full turn takes roughly four minutes; dragging takes priority.
        targetYaw += dt * 0.000025;
      }
      const smoothing = reduced ? 1 : 1 - Math.exp(-dt / 75);
      yaw += (targetYaw - yaw) * smoothing;
      pitch += (targetPitch - pitch) * smoothing;
      draw(time);
      if (
        (!reduced && !dragging) ||
        Math.abs(targetYaw - yaw) > 0.0005 ||
        Math.abs(targetPitch - pitch) > 0.0005 ||
        (!reduced && time - pulseStart < 1400)
      )
        wake();
    };
    const wake = () => {
      if (!frame && !disposed && inView && !document.hidden)
        frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      if (bounds.width <= 0 || bounds.height <= 0) return;
      width = bounds.width;
      height = bounds.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Resizing clears the bitmap; paint even when animation is paused.
      draw(performance.now());
      wake();
    };
    const onDown = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      dragging = true;
      pointerId = event.pointerId;
      lastX = event.clientX;
      lastY = event.clientY;
      canvas.setPointerCapture(event.pointerId);
      canvas.dataset.dragging = "true";
      pulseStart = performance.now();
      wake();
    };
    const onMove = (event: PointerEvent) => {
      if (dragging && event.pointerId === pointerId) {
        targetYaw += (event.clientX - lastX) * 0.009;
        targetPitch = Math.max(
          -1.4,
          Math.min(1.4, targetPitch + (event.clientY - lastY) * 0.009),
        );
        lastX = event.clientX;
        lastY = event.clientY;
      } else if (event.pointerType === "mouse" && !reduced) {
        const r = canvas.getBoundingClientRect();
        hoverX = ((event.clientX - r.left) / width - 0.5) * 0.18;
        hoverY = ((event.clientY - r.top) / height - 0.5) * 0.18;
      }
      wake();
    };
    const onUp = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;
      dragging = false;
      pointerId = null;
      delete canvas.dataset.dragging;
      if (canvas.hasPointerCapture(event.pointerId))
        canvas.releasePointerCapture(event.pointerId);
      wake();
    };
    const onLeave = () => {
      if (!dragging) {
        hoverX = 0;
        hoverY = 0;
        wake();
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (
        !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home"].includes(
          event.key,
        )
      )
        return;
      event.preventDefault();
      if (event.key === "Home") {
        targetYaw = 0.55;
        targetPitch = -0.38;
      } else {
        targetYaw +=
          event.key === "ArrowRight"
            ? 0.18
            : event.key === "ArrowLeft"
              ? -0.18
              : 0;
        targetPitch = Math.max(
          -1.4,
          Math.min(
            1.4,
            targetPitch +
              (event.key === "ArrowDown"
                ? 0.18
                : event.key === "ArrowUp"
                  ? -0.18
                  : 0),
          ),
        );
      }
      wake();
    };
    const onPreference = () => {
      reduced = preference.matches;
      hoverX = hoverY = 0;
      wake();
    };
    const onVisibility = () => {
      previous = 0;
      wake();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      previous = 0;
      if (!inView && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      wake();
    });
    intersection.observe(canvas);
    const themeObserver = new MutationObserver(() => {
      dark = document.documentElement.classList.contains("dark");
      wake();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("lostpointercapture", onUp);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("keydown", onKey);
    preference.addEventListener("change", onPreference);
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      themeObserver.disconnect();
      preference.removeEventListener("change", onPreference);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("lostpointercapture", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <figure className="orbital-system">
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="img"
        aria-label="Interactive product stack: interfaces, services and APIs, data and cloud"
        aria-describedby={helpId}
      >
        Three connected layers represent user interfaces, application services
        and APIs, and data and cloud infrastructure.
      </canvas>
      <figcaption>
        <span className="orbital-caption">
          THE PRODUCT STACK / FROM INTERFACE TO INFRASTRUCTURE
        </span>
        <span id={helpId} className="sr-only">
          Drag to rotate. Arrow keys change the view. Home restores the starting
          view.
        </span>
      </figcaption>
    </figure>
  );
}
