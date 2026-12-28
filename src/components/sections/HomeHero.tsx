import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { hero } from "@/content/home";
import { PixelTrail } from "../motion/PixelTrail";
import { Wave } from "../ui/Wave";
import styles from "./hero.module.css";

export function HomeHero() {
  return (
    <section className={styles.hero} data-pointer="hero">
      <picture className={styles.visual}>
        <source media="(max-width: 960px)" srcSet="/images/hero-devices-small.webp" />
        <img src="/images/hero-devices.webp" alt="Mind2Pixel website shown on a laptop and a phone" width={1424} height={1104} fetchPriority="high" />
      </picture>
      <PixelTrail className={styles.trail} />
      <div className={styles.squares} aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <div className={`container ${styles.content}`}>
        <p className="pill">Your digital growth partner</p>
        <h1>
          <span className={styles.verbs}>
            <span className={styles.line}><span>We Build.</span></span>{" "}
            <span className={styles.line}><span>We Manage.</span></span>{" "}
            <span className={styles.line}><span>We <span className="gradient-text">Automate.</span></span></span>
          </span>{" "}
          <span className={styles.promise}>{hero.title}</span>
        </h1>
        <p className={styles.text}>{hero.text}</p>
        <div className="actions">
          <Link href="/contact-us/" className="button">Get a Free Consultation <ArrowRight size={18} aria-hidden="true" /></Link>
          <Link href="/services/" className="button button-ghost">Explore Our Services</Link>
        </div>
      </div>
      <Wave curve="hero" moving />
    </section>
  );
}
