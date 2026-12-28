import { useId } from "react";

/** The supplied logo artwork, traced from the 1024px master. */
export function LogoMark({ size = 36 }: { size?: number }) {
  const id = useId();
  return (
    <svg viewBox="213 221 598 579" width={size} height={(size * 579) / 598} aria-hidden="true">
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="213" y1="0" x2="811" y2="0">
        <stop offset="0" stopColor="#3C8CFF" /><stop offset=".35" stopColor="#467BFF" />
        <stop offset=".5" stopColor="#6463FF" /><stop offset=".7" stopColor="#8A53FF" /><stop offset="1" stopColor="#9752FF" />
      </linearGradient>
      <g fill={`url(#${id})`}>
        <polygon points="213,221 512,432 811,221 811,652 738,703 738,369 512,528 286,369 286,703 213,652" />
        <polygon points="351,511 512,625 673,511 673,605 512,717 421,652 421,800 351,749" />
      </g>
    </svg>
  );
}
