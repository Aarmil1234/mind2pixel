"use client";

import { useEffect, useState } from "react";
import { MOTION_EVENT, motionEnabled, prefersReducedMotion, setMotion } from "@/lib/motion";

/** Lets visitors stop the site's looping animations. Hidden when their device already asks for less motion. */
export function MotionToggle({ className }: { className?: string }) {
  const [on, setOn] = useState<boolean | null>(null);

  useEffect(() => {
    const sync = () => setOn(prefersReducedMotion() ? null : motionEnabled());
    sync();
    window.addEventListener(MOTION_EVENT, sync);
    return () => window.removeEventListener(MOTION_EVENT, sync);
  }, []);

  if (on === null) return null;
  return <button type="button" className={className} onClick={() => setMotion(!on)}>{on ? "" : ""}</button>;
}
