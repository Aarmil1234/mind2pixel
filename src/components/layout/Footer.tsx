import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { navLinks, serviceLinks, site, whatsappLink } from "@/content/site";
import { MotionToggle } from "../motion/MotionToggle";
import { BrandIcon } from "../ui/BrandIcon";
import { Wave } from "../ui/Wave";
import { LogoMark } from "./Logo";
import styles from "./layout.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Wave edge="top" color="var(--deep)" />
      <div className={`container ${styles.footerGrid}`} data-reveal="stagger">
        <div className={styles.about}>
          <p className={styles.footerBrand}><LogoMark size={40} />{site.name}</p>
          <p className={styles.footerTagline}>{site.tagline}</p>
          <p>{site.description}</p>
          <ul className={styles.social}>
            {site.social.map((s) => <li key={s.href}><a href={s.href} aria-label={`Mind2Pixel on ${s.label}`}><BrandIcon name={s.icon} size={18} /></a></li>)}
            <li><a href={whatsappLink()} aria-label="Mind2Pixel on WhatsApp"><BrandIcon name="whatsapp" size={18} /></a></li>
          </ul>
        </div>
        <nav aria-label="Quick links">
          <h2>Quick links</h2>
          <ul>{navLinks.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Services">
          <h2>Our services</h2>
          <ul>{serviceLinks.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
        </nav>
        <div className={styles.contact}>
          <h2>Contact us</h2>
          <ul>
            <li><Phone size={17} aria-hidden="true" /><a href={site.phoneHref}>{site.phone}</a></li>
            <li><Mail size={17} aria-hidden="true" /><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><MapPin size={17} aria-hidden="true" />{site.location}</li>
          </ul>
        </div>
      </div>
      <div className={`container ${styles.legal}`}>
        <p>© {new Date().getFullYear()} {site.name}. All Rights Reserved.</p>
        <ul>
          <li><Link href="/privacy-policy/">Privacy Policy</Link></li>
          <li><Link href="/terms-and-conditions/">Terms & Conditions</Link></li>
          <li><MotionToggle className={styles.motionToggle} /></li>
        </ul>
      </div>
    </footer>
  );
}
