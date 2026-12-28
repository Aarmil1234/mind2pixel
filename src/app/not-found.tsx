import Link from "next/link";
import styles from "@/components/sections/sections.module.css";

export const metadata = { title: "Page not found | Mind2Pixel", robots: { index: false } };

export default function NotFound() {
  return (
    <section className={styles.pageHero}>
      <div className="container">
        <div className={styles.pageHeroPlain}>
          <h1>We can&apos;t find that page.</h1>
          <p className={styles.lead}>The link may be old or mistyped.</p>
          <div className="actions"><Link href="/" className="button">Go to the homepage</Link><Link href="/contact-us/" className="button button-ghost">Contact us</Link></div>
        </div>
      </div>
    </section>
  );
}
