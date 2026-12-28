import { ArrowRight, ChartNoAxesCombined, Monitor, SearchCheck } from "lucide-react";
import Link from "next/link";
import { services, type ServiceId } from "@/content/services";
import { BrandIcon } from "../ui/BrandIcon";
import { ServiceCardArt } from "../visuals/ServiceCardArt";
import styles from "./sections.module.css";

export const serviceIcons: Record<ServiceId, React.ReactNode> = {
  website: <Monitor size={26} />,
  seo: <SearchCheck size={26} />,
  social: <ChartNoAxesCombined size={26} />,
  whatsapp: <BrandIcon name="whatsapp" size={28} />,
};

export function ServiceCards() {
  return (
    <div className={styles.serviceCards} data-reveal="stagger">
      {services.map((s) => (
        <article key={s.id} className={`${styles.serviceCard} ${styles[s.id]}`} data-pointer="tilt">
          <ServiceCardArt id={s.id} />
          <span className={styles.iconCircle}>{serviceIcons[s.id]}</span>
          <h3>{s.name}</h3>
          <p>{s.home.title}</p>
          <Link href={s.href} className="arrow-link">Learn More<span className="visually-hidden"> about {s.name}</span> <ArrowRight size={17} aria-hidden="true" /></Link>
        </article>
      ))}
    </div>
  );
}
