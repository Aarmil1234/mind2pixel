import styles from "./ui.module.css";

const curves = {
  hero: "M0 78C240 112 520 74 800 46S1270 34 1440 112V121H0Z",
  gentle: "M0 40C260 96 480 104 760 66S1240 10 1440 58V121H0Z",
};

/** Curved edge between two sections. `color` is the section the curve belongs to. */
export function Wave({ curve = "gentle", color = "#fff", edge = "bottom", moving }: { curve?: keyof typeof curves; color?: string; edge?: "top" | "bottom"; moving?: boolean }) {
  return (
    <svg className={`${styles.wave} ${styles[edge]}`} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      {moving && <path className={styles.echo} fill={color} opacity=".25" d={curves[curve]} />}
      <path className={moving ? styles.moving : undefined} fill={color} d={curves[curve]} />
    </svg>
  );
}
