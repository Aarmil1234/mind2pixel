import type { Faq } from "@/content/services";
import { faqSchema } from "@/lib/seo";
import { JsonLd } from "../ui/JsonLd";
import styles from "./sections.module.css";

export function FaqSection({ faqs, beforeBand }: { faqs: Faq[]; beforeBand?: boolean }) {
  return (
    <section className={`section section-soft ${beforeBand ? "section-before-band" : ""}`}>
      <div className={`container ${styles.faqGrid}`}>
        <h2 data-reveal="left">Frequently Asked Questions</h2>
        <div data-reveal="stagger">
          {faqs.map((f, i) => (
            <details key={f.q} className={styles.faq} open={i === 0}>
              <summary><h3>{f.q}</h3></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={faqSchema(faqs)} />
    </section>
  );
}
