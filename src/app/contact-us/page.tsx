import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import styles from "@/components/sections/contact.module.css";
import { site, whatsappLink } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Mind2Pixel | Digital Agency Ahmedabad, Gujarat",
  description: "Contact Mind2Pixel for website development, SEO, social media marketing and WhatsApp automation services. Let's discuss your business requirements.",
  path: "/contact-us/",
});

export default function ContactPage() {
  return (
    <>
      <PageHero trail={[{ label: "Contact Us", href: "/contact-us/" }]} label="Contact us" accent="Next Big Idea." title="Let's Talk About Your Next Big Idea." lead="Have a business idea, a new project or a digital challenge? We would love to hear from you.">
        <p>Connect with Mind2Pixel and let&apos;s explore how we can help your business grow.</p>
      </PageHero>
      <section className="section">
        <div className={`container ${styles.layout}`}>
          <div>
            <h2>Contact details</h2>
            <dl className={styles.details} data-reveal="stagger">
              <div><dt>Phone</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
              <div><dt>WhatsApp</dt><dd><a href={whatsappLink()}>Start a WhatsApp chat</a></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              <div><dt>Location</dt><dd>{site.location}</dd></div>
              <div><dt>Service coverage</dt><dd>{site.coverage}</dd></div>
            </dl>
          </div>
          <div>
            <h2 style={{ marginBottom: 28 }}>Tell us about your project</h2>
            <div data-reveal="rise"><ContactForm /></div>
          </div>
        </div>
      </section>
    </>
  );
}
