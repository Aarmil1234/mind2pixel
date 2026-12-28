import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { serviceIcons } from "@/components/sections/ServiceCards";
import styles from "@/components/sections/sections.module.css";
import { BrowserFrame } from "@/components/visuals/BrowserFrame";
import { ChatFlow } from "@/components/visuals/ChatFlow";
import { SearchDemo } from "@/components/visuals/SearchDemo";
import { SocialGrid } from "@/components/visuals/SocialGrid";
import { keshavShots } from "@/components/visuals/shots";
import { processSteps } from "@/content/home";
import { services, type ServiceId } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Digital Services for Businesses | Mind2Pixel",
  description: "Explore Mind2Pixel's digital services: website development, SEO, AEO and GEO, social media marketing and WhatsApp automation for businesses across India.",
  path: "/services/",
});

const visuals: Record<ServiceId, React.ReactNode> = {
  website: <BrowserFrame {...keshavShots} />,
  seo: <SearchDemo />,
  social: <SocialGrid />,
  whatsapp: <ChatFlow />,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero trail={[{ label: "Services", href: "/services/" }]} label="Our services" title="Website Development, SEO, Social Media Marketing and WhatsApp Automation." accent="WhatsApp Automation." lead="We bring everything together under one digital growth strategy." />
      <section className="section section-tight">
        <div className="container">
          {services.map((s) => (
            <article key={s.id} className={`${styles.serviceRow} ${styles[s.id]}`}>
              <div data-reveal="rise">
                <span className={styles.iconCircle}>{serviceIcons[s.id]}</span>
                <h2>{s.name}</h2>
                <p className={styles.rowTitle}>{s.home.title}</p>
                <p>{s.home.text}</p>
                <ul className={styles.bullets}>{s.home.bullets.map((b) => <li key={b}><Check size={18} aria-hidden="true" />{b}</li>)}</ul>
                <Link href={s.href} className="arrow-link">Learn More<span className="visually-hidden"> about {s.name}</span> <ArrowRight size={17} aria-hidden="true" /></Link>
              </div>
              <div className={styles.rowVisual}>{visuals[s.id]}</div>
            </article>
          ))}
        </div>
      </section>
      <div className="before-band"><ProcessSteps title="Our Working Process" steps={processSteps} /></div>
      <CtaBand title="Ready to Grow Your Business?" text="Let's build a digital strategy that works for your business. Start a conversation with Mind2Pixel and tell us what you want to achieve." cta="Get a Free Consultation" />
    </>
  );
}
