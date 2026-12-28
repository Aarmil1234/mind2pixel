import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { site, whatsappLink } from "@/content/site";
import type { ServiceId } from "@/content/services";
import { Wave } from "../ui/Wave";
import { GrowthBars } from "../visuals/GrowthBars";
import styles from "./sections.module.css";

type Props = { title: string; text?: string; cta: string; service?: ServiceId };

export function CtaBand({ title, text, cta, service }: Props) {
  return (
    <section className={styles.cta}>
      <Wave edge="top" color="var(--deep)" />
      <div className={`container ${styles.ctaGrid}`}>
        <div data-reveal="left">
          <h2>{title}</h2>
          {text && <p>{text}</p>}
          <div className="actions">
            <Link href={`/contact-us/${service ? `?service=${service}` : ""}`} className="button">{cta} <ArrowRight size={18} aria-hidden="true" /></Link>
            <a href={whatsappLink()} className="button button-ghost">WhatsApp: {site.phone}</a>
          </div>
        </div>
        <div className={styles.bars} data-reveal="draw"><GrowthBars /></div>
      </div>
    </section>
  );
}
