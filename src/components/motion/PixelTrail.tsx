"use client";

import { useEffect, useRef } from "react";
import { motionEnabled } from "@/lib/motion";

const CELL = 30;
const LIFE = 1100;
const COLORS = ["56,189,248", "61,120,255", "138,83,255"];

/** Pixels light up under the cursor across the parent section, after a short opening sweep. Idle when nothing is lit. */
export function PixelTrail({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const section = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !section || !ctx) return;

    const lit = new Map<string, { x: number; y: number; born: number; color: string }>();
    let frame = 0;

    const light = (x: number, y: number, born: number) =>
      lit.set(`${x},${y}`, { x, y, born, color: COLORS[(x * 7 + y * 13) % COLORS.length] });

    const draw = (now: number) => {
      frame = 0;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const [key, p] of lit) {
        const age = now - p.born;
        if (age > LIFE) {
          lit.delete(key);
          continue;
        }
        if (age < 0) continue;
        const strength = Math.min(1, age / 120) * (1 - age / LIFE);
        const inset = 2 + (1 - strength) * 8;
        ctx.fillStyle = `rgba(${p.color},${(strength * 0.55).toFixed(3)})`;
        ctx.fillRect(p.x * CELL + inset, p.y * CELL + inset, CELL - inset * 2, CELL - inset * 2);
      }
      if (lit.size) schedule();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      canvas.width = section.clientWidth;
      canvas.height = section.clientHeight;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(section);
    resize();

    if (motionEnabled()) {
      const columns = Math.ceil(canvas.width / CELL);
      const rows = Math.ceil(canvas.height / CELL);
      const now = performance.now();
      for (let i = 0; i < Math.min(130, columns * 4); i++) {
        const x = Math.floor(Math.random() * columns);
        light(x, Math.floor(Math.random() * rows), now + (x / columns) * 1100 + Math.random() * 350);
      }
      schedule();
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || document.documentElement.dataset.motion !== "on") return;
      const box = canvas.getBoundingClientRect();
      const x = Math.floor((event.clientX - box.left) / CELL);
      const y = Math.floor((event.clientY - box.top) / CELL);
      const now = performance.now();
      light(x, y, now);
      if (Math.random() < 0.55) light(x + Math.round(Math.random() * 4 - 2), y + Math.round(Math.random() * 4 - 2), now + 60);
      schedule();
    };
    section.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      section.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
