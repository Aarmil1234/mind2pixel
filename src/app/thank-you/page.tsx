import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Thank You | Mind2Pixel", description: "Your enquiry has been received.", path: "/thank-you/", noindex: true });

export default function ThankYouPage() {
  return (
    <PageHero trail={[{ label: "Thank You", href: "/thank-you/" }]} title="Thank you for contacting Mind2Pixel!" lead="Your enquiry has been received. Our team will get in touch with you.">
      <div className="actions">
        <Link href="/portfolio/" className="button">View our portfolio</Link>
        <Link href="/" className="button button-ghost">Back to home</Link>
      </div>
    </PageHero>
  );
}
