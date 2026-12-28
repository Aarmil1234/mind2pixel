import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Faq } from "@/content/services";

export const absolute = (path: string) => `${site.url}${path}`;
const orgId = `${site.url}/#organization`;

type PageSeo = { title: string; description: string; path: string; noindex?: boolean; publishedTime?: string };

export function pageMetadata({ title, description, path, noindex, publishedTime }: PageSeo): Metadata {
  const image = { url: "/og.png", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` };
  const shared = { title, description, url: absolute(path), siteName: site.name, locale: "en_IN", images: [image] };
  return {
    title,
    description,
    alternates: { canonical: absolute(path) },
    openGraph: publishedTime ? { ...shared, type: "article", publishedTime } : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      url: `${site.url}/`,
      logo: absolute("/logo.png"),
      description: site.description,
      slogan: site.tagline,
      email: site.email,
      telephone: site.phone,
      address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
      areaServed: { "@type": "Country", name: "India" },
      sameAs: site.social.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      publisher: { "@id": orgId },
      inLanguage: "en-IN",
    },
  ],
};

export type Crumb = { label: string; href: string };

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: absolute(c.href) })),
});

export const serviceSchema = (name: string, description: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  serviceType: name,
  description,
  url: absolute(path),
  provider: { "@id": orgId },
  areaServed: { "@type": "Country", name: "India" },
});

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const articleSchema = (post: { title: string; description: string; date: string; path: string }) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.description,
  datePublished: post.date,
  dateModified: post.date,
  image: absolute("/og.png"),
  mainEntityOfPage: absolute(post.path),
  author: { "@id": orgId },
  publisher: { "@id": orgId },
  inLanguage: "en-IN",
});
