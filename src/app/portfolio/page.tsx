import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectCard } from "@/components/sections/ProjectCard";
import styles from "@/components/sections/sections.module.css";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Portfolio | Website & Digital Marketing Projects – Mind2Pixel",
  description: "Explore Mind2Pixel's website development, social media marketing and WhatsApp automation projects. Discover our creative and digital work.",
  path: "/portfolio/",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero trail={[{ label: "Portfolio", href: "/portfolio/" }]} label="Our portfolio" accent="Creativity." title="Our Work Speaks Through Our Creativity.">
        <p className={styles.lead}>Explore our collection of digital projects, creative campaigns and business solutions. Every project represents our commitment to understanding business requirements and delivering meaningful digital experiences.</p>
      </PageHero>
      <section className="section section-before-band">
        <div className="container">
          <h2>Website Development</h2>
          <p>Business websites, WordPress and custom development.</p>
          <div className={styles.workGrid} data-reveal="stagger">{projects.map((p) => <ProjectCard key={p.name} project={p} />)}</div>
        </div>
      </section>
      <CtaBand title="Have a Similar Project? Let's Talk." cta="Start Your Project Today" />
    </>
  );
}
