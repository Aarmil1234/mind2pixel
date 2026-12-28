import type { ReactNode } from "react";
import type { Crumb } from "@/lib/seo";
import { Breadcrumbs } from "../ui/Breadcrumbs";
import { GradientTitle } from "../ui/GradientTitle";
import { PixelTrail } from "../motion/PixelTrail";
import { Wave } from "../ui/Wave";
import styles from "./sections.module.css";

type Props = { trail: Crumb[]; title: string; accent?: string; label?: string; lead?: string; children?: ReactNode; visual?: ReactNode; waveColor?: string };

export function PageHero({ trail, title, accent, label, lead, children, visual, waveColor }: Props) {
  return (
    <section className={styles.pageHero} data-pointer="hero">
      <PixelTrail className={styles.trail} />
      <div className="container">
        <Breadcrumbs trail={trail} />
        <div className={visual ? styles.pageHeroSplit : styles.pageHeroPlain}>
          <div className={styles.enter}>
            {label && <p className="pill">{label}</p>}
            <h1><GradientTitle title={title} accent={accent} /></h1>
            {lead && <p className={styles.lead}>{lead}</p>}
            {children}
          </div>
          {visual && <div className={styles.pageHeroVisual}>{visual}</div>}
        </div>
      </div>
      <Wave curve="hero" color={waveColor} moving />
    </section>
  );
}
