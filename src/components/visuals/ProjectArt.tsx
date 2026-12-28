import { ChartCandlestick, LayoutGrid } from "lucide-react";
import styles from "./visuals.module.css";

export type ProjectArtKind = "catalog" | "trading";

/** Neutral illustration for projects that sit behind a login and have no public page to screenshot. */
export function ProjectArt({ kind, name }: { kind: ProjectArtKind; name: string }) {
  const Icon = kind === "catalog" ? LayoutGrid : ChartCandlestick;
  return (
    <div className={`${styles.art} ${styles[kind]}`} aria-hidden="true">
      <Icon size={34} strokeWidth={1.75} />
      <span>{name}</span>
      <div className={styles.artShapes}>{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
    </div>
  );
}
