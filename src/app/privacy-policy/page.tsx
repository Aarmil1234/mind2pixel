import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy Policy | Mind2Pixel", description: "How Mind2Pixel collects, uses and protects the information you share through this website.", path: "/privacy-policy/" });

export default function PrivacyPage() {
  return (
    <>
      <PageHero trail={[{ label: "Privacy Policy", href: "/privacy-policy/" }]} title="Privacy Policy" lead="Last updated: 28 December 2026" />
      <section className="section"><div className="container"><div className="prose">
        <p>This policy explains what information Mind2Pixel collects through this website, why we collect it and the choices you have.</p>
        <h2>Information you give us</h2>
        <p>When you send an enquiry, we receive your name, business name, email address, phone number, the service you are interested in, your budget if you provide it, and your project details. If you contact us by WhatsApp, phone or email, we receive the information you share there.</p>
        <h2>How we use it</h2>
        <p>We use this information to reply to your enquiry, prepare a proposal and provide services you ask for. We do not sell your personal information.</p>
        <h2>Services that process your information</h2>
        <ul>
          <li><strong>EmailJS</strong> delivers enquiry form messages to our email inbox.</li>
          <li><strong>WhatsApp</strong>, provided by Meta, handles messages you send us there under its own privacy policy.</li>
          <li><strong>Our hosting providers</strong> may record technical information, such as your IP address and browser, to deliver and protect the website.</li>
          {site.gaId && <li><strong>Google Analytics</strong> uses cookies to help us understand how visitors use the website.</li>}
        </ul>
        {!site.gaId && <><h2>Cookies</h2><p>We do not currently use advertising or analytics cookies on this website.</p></>}
        <h2>How long we keep it</h2>
        <p>We keep enquiry information for as long as we need it to respond to you, provide our services and meet legal obligations.</p>
        <h2>Your choices</h2>
        <p>You can ask to see, correct or delete the personal information we hold about you, or withdraw your consent to being contacted. Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        <h2>Links to other websites</h2>
        <p>Our portfolio links to websites run by other organisations. Their own privacy policies apply there.</p>
        <h2>Contact</h2>
        <p>{site.name}, {site.location}. Email: <a href={`mailto:${site.email}`}>{site.email}</a>. Phone: <a href={site.phoneHref}>{site.phone}</a>.</p>
      </div></div></section>
    </>
  );
}
