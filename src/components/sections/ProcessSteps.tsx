import styles from "./sections.module.css";

type Step = { title: string; text?: string };

/** Long processes wrap onto two rows on wide screens. */
const perRow = (count: number) => (count > 5 ? Math.ceil(count / 2) : count);

export function ProcessSteps({ title, intro, steps }: { title: string; intro?: string; steps: Step[] }) {
  return (
    <section className="section">
      <div className="container">
        <div className="section-title" data-reveal="rise"><h2>{title}</h2>{intro && <p>{intro}</p>}</div>
        <ol className={styles.steps} data-reveal="steps" style={{ "--per-row": perRow(steps.length) } as React.CSSProperties}>
          {steps.map((s, i) => (
            <li key={s.title} data-row-end={(i + 1) % perRow(steps.length) === 0 || undefined}>
              {s.text ? <><h3>{s.title}</h3><p>{s.text}</p></> : <p className={styles.stepOnly}>{s.title}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
