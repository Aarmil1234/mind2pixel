import { ArrowRight, CircleCheck } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { posts } from "@/content/posts";
import { services, type Service } from "@/content/services";
import { serviceSchema } from "@/lib/seo";
import { JsonLd } from "../ui/JsonLd";
import { CtaBand } from "./CtaBand";
import { FaqSection } from "./FaqSection";
import { offeringIcons } from "./offeringIcons";
import { PageHero } from "./PageHero";
import { PostList } from "./PostList";
import { ProcessSteps } from "./ProcessSteps";
import { WaveBand } from "./WaveBand";
import styles from "./sections.module.css";

export function ServicePage({ service: s, accent, visual }: { service: Service; accent: string; visual: ReactNode }) {
  const related = posts.filter((p) => s.relatedPosts.includes(p.slug));
  const others = services.filter((o) => o.id !== s.id);
  return (
    <>
      <PageHero trail={[{ label: "Services", href: "/services/" }, { label: s.name, href: s.href }]} label={s.name} title={s.hero.title} accent={accent} lead={s.hero.lead} visual={visual}>
        {s.hero.paragraphs.map((p) => <p key={p}>{p}</p>)}
        <div className="actions"><Link href={`/contact-us/?service=${s.id}`} className="button">{s.hero.cta} <ArrowRight size={18} aria-hidden="true" /></Link></div>
      </PageHero>

      {s.explainer && (
        <section className="section section-tight">
          <div className={`container ${styles.explainer}`} data-reveal="rise"><h2>{s.explainer.title}</h2><p>{s.explainer.text}</p></div>
        </section>
      )}

      <section className={`section ${s.explainer ? "section-joined" : ""}`}>
        <div className="container">
          <div className="section-title" data-reveal="rise"><h2>{s.offerings.title}</h2></div>
          {s.offerings.groups.map((g, i) => {
            const Title = g.label ? "h4" : "h3";
            return (
              <div key={i} className={styles.offerGroup}>
                {g.label && <h3 className={styles.groupLabel}>{g.label}</h3>}
                <div className={`${styles.offers} ${styles[s.id]}`} data-count={g.items.length} data-reveal="stagger">
                  {g.items.map((o) => {
                    const Icon = offeringIcons[o.title];
                    return <div key={o.title}>{Icon && <span className={styles.iconCircle}><Icon size={22} aria-hidden="true" /></span>}<div><Title>{o.title}</Title><p>{o.text}</p></div></div>;
                  })}
                </div>
              </div>
            );
          })}
          {s.offerings.note && <p className={styles.note}>{s.offerings.note}</p>}
        </div>
      </section>

      <WaveBand>
        <div className={styles.whyBand}>
          <h2>{s.why.title}</h2>
          <ul className={styles.checks}>{s.why.items.map((w) => <li key={w}><CircleCheck size={22} aria-hidden="true" />{w}</li>)}</ul>
        </div>
      </WaveBand>

      <ProcessSteps title={s.process.title} steps={s.process.steps.map((title) => ({ title }))} />
      <FaqSection faqs={s.faqs} />

      <section className="section section-before-band">
        <div className="container">
          <h2 data-reveal="rise">Related insights</h2>
          <PostList posts={related} />
          <p className={styles.alsoSee}>
            Also from Mind2Pixel:{" "}
            {others.map((o, i) => <span key={o.id}>{i > 0 && " and "}<Link href={o.href}>{o.name}</Link></span>)}
          </p>
        </div>
      </section>

      <CtaBand {...s.closing} service={s.id} />
      <JsonLd data={serviceSchema(s.name, s.seo.description, s.href)} />
    </>
  );
}
