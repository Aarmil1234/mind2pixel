import type { MetadataRoute } from "next";
import { postPath, posts } from "@/content/posts";
import { navLinks, serviceLinks } from "@/content/site";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...navLinks, ...serviceLinks].map((l) => l.href).concat("/privacy-policy/", "/terms-and-conditions/");
  return [...pages.map((p) => ({ url: absolute(p) })), ...posts.map((p) => ({ url: absolute(postPath(p.slug)), lastModified: p.date }))];
}
