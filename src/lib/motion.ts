const KEY = "mind2pixel-motion";
export const MOTION_EVENT = "motionchange";

const stored = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const motionEnabled = () => !prefersReducedMotion() && stored() !== "off";

export function setMotion(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Storage can be blocked; the choice then lasts for this page only.
  }
  document.documentElement.dataset.motion = on ? "on" : "off";
  window.dispatchEvent(new Event(MOTION_EVENT));
}
