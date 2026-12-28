import styles from "./visuals.module.css";

export function GrowthBars() {
  return (
    <svg viewBox="0 0 420 340" className={styles.growth} aria-hidden="true">
      <defs>
        <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3F9BFF" /><stop offset="1" stopColor="#1B3FB8" stopOpacity=".55" /></linearGradient>
        <linearGradient id="barAlt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7F42F5" /><stop offset="1" stopColor="#3B1C9A" stopOpacity=".5" /></linearGradient>
        <linearGradient id="arrow" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#2563EB" stopOpacity="0" /><stop offset=".5" stopColor="#2563EB" /><stop offset="1" stopColor="#4FB4FF" /></linearGradient>
      </defs>
      {[[70, 300, 40, "barAlt"], [142, 268, 72, "barAlt"], [214, 222, 118, "bar"], [286, 170, 170, "bar"], [358, 128, 212, "bar"]].map(([x, y, h, fill]) => (
        <g key={x}>
          <rect x={x} y={y} width="50" height={h} rx="3" fill={`url(#${fill})`} />
          <rect x={x} y={y} width="50" height="5" rx="2" fill="#9CCBFF" opacity=".7" />
        </g>
      ))}
      <path className={styles.arrowLine} pathLength={1} d="M10 296C150 276 262 196 334 78" fill="none" stroke="url(#arrow)" strokeWidth="17" />
      <path className={styles.arrowHead} d="M296 72L374 12L370 112Z" fill="#4FB4FF" />
    </svg>
  );
}
