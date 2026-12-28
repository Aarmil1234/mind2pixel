import { Search, Sparkles } from "lucide-react";
import type { ServiceId } from "@/content/services";
import { BrandIcon, type Brand } from "../ui/BrandIcon";
import styles from "./visuals.module.css";

const brands: Brand[] = ["instagram", "facebook", "linkedin", "youtube"];

export function BrandTile({ name, size = 34 }: { name: Brand; size?: number }) {
  return <span className={`${styles.brandTile} ${styles[name]}`} style={{ width: size, height: size }}><BrandIcon name={name} size={size * 0.6} /></span>;
}

function Megaphone() {
  return (
    <svg viewBox="0 0 160 150" className={styles.megaphone}>
      <defs>
        <linearGradient id="horn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#AFC3EE" /></linearGradient>
        <radialGradient id="bell"><stop offset="0" stopColor="#0F2E87" /><stop offset=".62" stopColor="#1F57D6" /><stop offset="1" stopColor="#5C9BFF" /></radialGradient>
      </defs>
      <g transform="rotate(-16 80 75)">
        <path d="M44 92l12 42c2 7 20 5 18-3l-9-40z" fill="#2458D3" />
        <rect x="8" y="56" width="34" height="40" rx="12" fill="#2A63E4" />
        <path d="M36 54L118 14V138L36 98Z" fill="url(#horn)" />
        <ellipse cx="118" cy="76" rx="25" ry="62" fill="url(#bell)" />
        <ellipse cx="121" cy="76" rx="9" ry="20" fill="#DCE8FF" />
      </g>
    </svg>
  );
}

export function ServiceCardArt({ id }: { id: ServiceId }) {
  if (id === "website") {
    return (
      <div className={`${styles.cardArt} ${styles.siteArt}`} aria-hidden="true">
        <div className={styles.laptop}><img src="/work/keshav.webp" alt="" width={1440} height={900} loading="lazy" /></div>
      </div>
    );
  }
  if (id === "seo") {
    return (
      <div className={`${styles.cardArt} ${styles.searchArt}`} aria-hidden="true">
        <div className={styles.miniSearch}>
          <span><Search size={15} /><b /></span>
          <i /><i /><i />
        </div>
        <div className={styles.aiChip}><Sparkles size={24} /></div>
      </div>
    );
  }
  if (id === "social") {
    return (
      <div className={`${styles.cardArt} ${styles.socialArt}`} aria-hidden="true">
        <div className={styles.brandRow}>{brands.map((b) => <BrandTile key={b} name={b} />)}</div>
        <Megaphone />
      </div>
    );
  }
  return (
    <div className={`${styles.cardArt} ${styles.chatArt}`} aria-hidden="true">
      <div className={styles.miniPhone}><b /><i /><i /><i /><i /></div>
      <span className={styles.badge}><BrandIcon name="whatsapp" size={34} /></span>
    </div>
  );
}
