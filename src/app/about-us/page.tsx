import { Handshake, Lightbulb, Rocket, ShieldCheck, TrendingUp } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import styles from "@/components/sections/sections.module.css";
import { WaveBand } from "@/components/sections/WaveBand";
import { WorkspacePhoto } from "@/components/visuals/WorkspacePhoto";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Mind2Pixel | Digital Solutions Agency in Gujarat",
  description: "Get to know Mind2Pixel, a digital solutions agency offering website development, SEO, social media marketing and WhatsApp automation across India.",
  path: "/about-us/",
});

const values = [
  { title: "Creativity", text: "We believe in ideas that make brands stand out.", Icon: Lightbulb, tone: "website" },
  { title: "Innovation", text: "We embrace technology to solve business challenges.", Icon: Rocket, tone: "social" },
  { title: "Transparency", text: "We value honest communication.", Icon: Handshake, tone: "website" },
  { title: "Commitment", text: "We focus on quality and professional execution.", Icon: ShieldCheck, tone: "social" },
  { title: "Growth", text: "We build solutions with long-term business objectives in mind.", Icon: TrendingUp, tone: "website" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero trail={[{ label: "About Us", href: "/about-us/" }]} label="Turning digital ideas into business growth" title="About Mind2Pixel" accent="Mind2Pixel">
        <p className={styles.lead}>We believe every business deserves a strong digital presence. At Mind2Pixel, we bring together technology, creativity and marketing to help businesses connect with customers and grow confidently.</p>
      </PageHero>
      <section className="section">
        <div className={`container ${styles.split}`}>
          <WorkspacePhoto />
          <div data-reveal="right">
            <h2 style={{ marginBottom: 16 }}>Who We Are</h2>
            <p>Mind2Pixel is a digital solutions agency based in Ahmedabad, Gujarat, India. We work with startups, small businesses and established companies to create digital experiences that support their business goals.</p>
            <p>Our expertise includes website development, SEO (with AEO and GEO), social media management and marketing, and WhatsApp Business Platform automation. We focus on understanding each client&apos;s needs and providing practical, creative and reliable digital solutions.</p>
          </div>
        </div>
      </section>
      <WaveBand>
        <div className={styles.statements}>
          <div><h2>Our Mission</h2><p>To empower businesses with accessible, innovative and effective digital solutions that strengthen their online presence and support sustainable growth.</p></div>
          <div><h2>Our Vision</h2><p>To become a trusted digital growth partner for businesses across India by combining creativity, technology and customer-focused strategies.</p></div>
        </div>
      </WaveBand>
      <section className="section section-joined section-before-band">
        <div className="container">
          <div className="section-title" data-reveal="rise"><h2>Our Values</h2></div>
          <div className={styles.values} data-reveal="stagger">
            {values.map(({ title, text, Icon, tone }) => <div key={title} className={styles[tone]}><span className={styles.iconCircle}><Icon size={24} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </div>
      </section>
      <CtaBand title="Let's Work Together." cta="Get a Free Consultation" />
    </>
  );
}
