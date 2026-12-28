/** Prints a title with one phrase in the brand gradient. */
export function GradientTitle({ title, accent }: { title: string; accent?: string }) {
  const at = accent ? title.lastIndexOf(accent) : -1;
  if (!accent || at < 0) return title;
  return <>{title.slice(0, at)}<span className="gradient-text">{accent}</span>{title.slice(at + accent.length)}</>;
}
