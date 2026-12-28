import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Terms & Conditions | Mind2Pixel", description: "The terms that apply when you use the Mind2Pixel website.", path: "/terms-and-conditions/" });

export default function TermsPage() {
  return (
    <>
      <PageHero trail={[{ label: "Terms & Conditions", href: "/terms-and-conditions/" }]} title="Terms & Conditions" lead="Last updated: 28 December 2026" />
      <section className="section"><div className="container"><div className="prose">
        <p>These terms apply to your use of the Mind2Pixel website. By using the website, you agree to them.</p>
        <h2>Our services</h2>
        <p>The website gives general information about our services. The scope, price, timeline and support for a project are set out in a separate written proposal or agreement, which takes priority over anything on this website.</p>
        <h2>Results</h2>
        <p>Marketing, search and advertising results depend on many factors outside our control. We do not guarantee a particular number of followers, leads, sales or search rankings.</p>
        <h2>Third-party platforms</h2>
        <p>Some services rely on platforms such as WhatsApp, Instagram, Facebook and WordPress. Their own terms, policies and charges apply, and their features may change.</p>
        <h2>Content and trademarks</h2>
        <p>The Mind2Pixel name, logo, text and design belong to Mind2Pixel. Client names, logos and website images shown in our portfolio belong to their respective owners.</p>
        <h2>Using this website</h2>
        <p>Please do not misuse the website, attempt to disrupt it, or send false or unlawful information through our forms.</p>
        <h2>Information on this website</h2>
        <p>We aim to keep the website accurate and available, but we cannot promise that it will always be complete, current or free from interruption.</p>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of India. Courts in Ahmedabad, Gujarat have jurisdiction.</p>
        <h2>Contact</h2>
        <p>Questions about these terms? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </div></div></section>
    </>
  );
}
