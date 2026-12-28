import type { ReactNode } from "react";
import { Wave } from "../ui/Wave";
import styles from "./sections.module.css";

/** Navy band with curved edges and soft blue ribbons. */
export function WaveBand({ children, below = "#fff" }: { children: ReactNode; below?: string }) {
  return (
    <section className={styles.band}>
      <Wave edge="top" color="var(--deep)" />
      <svg className={styles.ribbons} viewBox="0 0 700 420" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="ribbon" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#2563EB" stopOpacity="0" /><stop offset="1" stopColor="#2F86FF" /></linearGradient></defs>
        <path d="M700 0C560 60 560 180 430 250S180 330 0 420H420C520 330 640 330 700 240Z" fill="url(#ribbon)" opacity=".45" />
        <path d="M700 90C610 150 600 240 500 300S320 380 240 420H560C610 370 670 350 700 320Z" fill="url(#ribbon)" opacity=".7" />
      </svg>
      <div className={`container ${styles.bandInner}`} data-reveal="rise">{children}</div>
      <Wave color={below} />
    </section>
  );
}
