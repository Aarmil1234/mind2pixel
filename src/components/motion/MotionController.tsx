"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { MOTION_EVENT, motionEnabled } from "@/lib/motion";

/** Containers whose children appear one after another. */
const GROUPS = '[data-reveal="stagger"], [data-reveal="steps"]';

/**
 * Drives all scroll and pointer motion through data attributes, so sections stay server components:
 * - data-reveal: animates in when it enters the screen (styles in animations.css)
 * - data-pointer: receives --mx/--my (0–100%) and --tx/--ty (-1–1) from the cursor
 */
export function MotionController() {
  const path = usePathname();

  useEffect(() => {
    let observer: IntersectionObserver | undefined;

    const start = () => {
      observer?.disconnect();
      const on = motionEnabled();
      const targets = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].flatMap((el) =>
        el.matches(GROUPS) ? [el, ...(el.children as unknown as HTMLElement[])] : [el],
      );
      if (on) {
        // On the first load, leave whatever is already on screen alone so nothing flashes.
        if (!document.documentElement.dataset.motion) {
          for (const el of targets) if (el.getBoundingClientRect().top < window.innerHeight * 0.9) el.dataset.shown = "instant";
        }
        observer = new IntersectionObserver(
          (entries) => {
            const entering = entries.filter((e) => e.isIntersecting);
            entering.forEach(({ target }, i) => {
              const el = target as HTMLElement;
              el.style.setProperty("--delay", `${Math.min(i, 8) * 90}ms`);
              el.dataset.shown = "";
              observer?.unobserve(el);
            });
          },
          { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
        );
        for (const el of targets) if (!("shown" in el.dataset)) observer.observe(el);
      }
      document.documentElement.dataset.motion = on ? "on" : "off";
    };

    start();
    window.addEventListener(MOTION_EVENT, start);
    return () => {
      observer?.disconnect();
      window.removeEventListener(MOTION_EVENT, start);
    };
  }, [path]);

  useEffect(() => {
    let frame = 0;
    let active: HTMLElement[] = [];

    const reset = (el: HTMLElement) => {
      el.style.setProperty("--tx", "0");
      el.style.setProperty("--ty", "0");
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (document.documentElement.dataset.motion !== "on") return;
        const hovered: HTMLElement[] = [];
        let el = (event.target as Element | null)?.closest?.<HTMLElement>("[data-pointer]") ?? null;
        while (el) {
          hovered.push(el);
          el = el.parentElement?.closest<HTMLElement>("[data-pointer]") ?? null;
        }
        active.filter((a) => !hovered.includes(a)).forEach(reset);
        active = hovered;
        for (const item of hovered) {
          const box = item.getBoundingClientRect();
          const x = (event.clientX - box.left) / box.width;
          const y = (event.clientY - box.top) / box.height;
          item.style.setProperty("--mx", `${x * 100}%`);
          item.style.setProperty("--my", `${y * 100}%`);
          item.style.setProperty("--tx", (x * 2 - 1).toFixed(3));
          item.style.setProperty("--ty", (y * 2 - 1).toFixed(3));
        }
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);

  return null;
}
