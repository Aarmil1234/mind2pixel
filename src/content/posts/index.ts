import type { ComponentType } from "react";
import BestItCompany from "./best-it-company-in-ahmedabad";
import BestSeoCompany from "./best-seo-company-in-ahmedabad";
import ConnectedMarketing from "./website-social-media-whatsapp-marketing";

export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  topic: string;
  date: string;
  cover: "workspace" | "search" | "channels";
  Body: ComponentType;
};

export const posts: Post[] = [
  {
    slug: "best-it-company-in-ahmedabad",
    title: "How to Choose the Best IT Company in Ahmedabad for Your Business",
    seoTitle: "Best IT Company in Ahmedabad: How to Choose | Mind2Pixel",
    description:
      "Comparing the top 10 IT companies in Ahmedabad? Use this practical checklist to judge portfolios, quotes, ownership and support before you sign.",
    topic: "Choosing a partner",
    date: "2026-12-28",
    cover: "workspace",
    Body: BestItCompany,
  },
  {
    slug: "best-seo-company-in-ahmedabad",
    title: "How to Find the Best SEO Company in Ahmedabad (and Avoid the Wrong One)",
    seoTitle: "Best SEO Company in Ahmedabad: What to Ask | Mind2Pixel",
    description:
      "What good SEO work includes, the questions to ask an SEO company in Ahmedabad, and the promises that should make you walk away.",
    topic: "SEO",
    date: "2026-12-28",
    cover: "search",
    Body: BestSeoCompany,
  },
  {
    slug: "website-social-media-whatsapp-marketing",
    title: "How to Combine Websites, Social Media and WhatsApp Marketing",
    seoTitle: "Website, Social Media & WhatsApp Marketing Guide | Mind2Pixel",
    description:
      "A practical digital marketing plan that connects your website, social media management and WhatsApp automation, so enquiries don't get lost.",
    topic: "Digital marketing",
    date: "2026-12-28",
    cover: "channels",
    Body: ConnectedMarketing,
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const postPath = (slug: string) => `/blog/${slug}/`;
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
