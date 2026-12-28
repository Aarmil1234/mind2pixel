import { ArrowRight, CircleCheck } from "lucide-react";
import Link from "next/link";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { HomeHero } from "@/components/sections/HomeHero";
import { PostList } from "@/components/sections/PostList";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { WaveBand } from "@/components/sections/WaveBand";
import styles from "@/components/sections/sections.module.css";
import { WorkspacePhoto } from "@/components/visuals/WorkspacePhoto";
import { homeFaqs, intro, processSteps, reasons, testimonials } from "@/content/home";
import { posts } from "@/content/posts";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mind2Pixel – Digital Solutions & Marketing Agency",
  description: "Mind2Pixel is a digital solutions agency in Ahmedabad, Gujarat, offering website development, SEO, social media marketing and WhatsApp automation.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <section className="section section-tight section-joined">
        <div className="container">
          <div className="section-title" data-reveal="rise">
            <p className="eyebrow">Our services</p>
            <h2>Everything Your Business Needs to Grow Digitally.</h2>
          </div>
          <ServiceCards />
        </div>
      </section>
      <section className="section section-tight">
        <div className={`container ${styles.split}`}>
          <WorkspacePhoto />
          <div>
            <p className="eyebrow">Why choose us</p>
            <h2 data-reveal="right">Why choose Mind2Pixel?</h2>
            <ul className={styles.checks} data-reveal="stagger">
              {reasons.map((r) => <li key={r.title}><CircleCheck size={22} aria-hidden="true" /><div><strong>{r.title}</strong><span>{r.text}</span></div></li>)}
            </ul>
            <div className="actions"><Link href="/contact-us/" className="button">Book a Consultation <ArrowRight size={18} aria-hidden="true" /></Link></div>
          </div>
        </div>
      </section>
      <section className="section section-tight">
        <div className="container">
          <div className={styles.sectionHead} data-reveal="rise">
            <div>
              <p className="eyebrow">Our portfolio</p>
              <h2>Ideas Into Digital Experiences.</h2>
              <p>Every project tells a story. Explore how we bring brands to life through websites, creative campaigns and digital automation.</p>
            </div>
            <Link href="/portfolio/" className="button button-line">View All Projects <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <div className={styles.work} data-reveal="stagger">{projects.slice(0, 4).map((p) => <ProjectCard key={p.name} project={p} compact />)}</div>
        </div>
      </section>
      <ProcessSteps title="Our Working Process" steps={processSteps} />
      <WaveBand>
        {testimonials.length > 0 ? (
          <>
            <h2>What Our Clients Say.</h2>
            <div className={styles.quotes}>{testimonials.map((t) => <blockquote key={t.name}><p>{t.quote}</p><footer>{t.name}, {t.business}</footer></blockquote>)}</div>
          </>
        ) : (
          <div className={styles.introBand}>
            <h2>{intro.title}</h2>
            <div>
              <p className={styles.introLead}>{intro.lead}</p>
              {intro.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <p><strong>{intro.closing}</strong></p>
            </div>
          </div>
        )}
      </WaveBand>
      <section className="section section-joined">
        <div className="container">
          <div className={styles.sectionHead} data-reveal="rise">
            <div>
              <h2>Latest Insights</h2>
              <p>Practical insights, guides and ideas to help your business build a stronger online presence.</p>
            </div>
            <Link href="/blog/" className="button button-line">View All Blogs <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <PostList posts={posts.slice(0, 3)} />
        </div>
      </section>
      <FaqSection faqs={homeFaqs} beforeBand />
      <CtaBand title="Ready to Grow Your Business?" text="Let's build a digital strategy that works for your business. Start a conversation with Mind2Pixel and tell us what you want to achieve." cta="Start Your Project Today" />
    </>
  );
}
