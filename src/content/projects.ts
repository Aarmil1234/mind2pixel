import type { ProjectArtKind } from "@/components/visuals/ProjectArt";

export type Project = {
  name: string;
  industry: string;
  services: string;
  overview: string;
  /** Screenshot in /public/work. Projects without a public page use `art` instead. */
  image?: string;
  art?: ProjectArtKind;
  url?: string;
  /** Optional: add only facts the client has approved. */
  challenge?: string;
  solution?: string;
  outcome?: string;
};

export const projects: Project[] = [
  {
    name: "Keshav Interior",
    industry: "Interior design",
    services: "WordPress website",
    overview: "A WordPress website presenting an interior designer's residential and commercial services.",
    image: "/work/keshav.webp",
    url: "https://keshavinterior.com/",
  },
  {
    name: "Amul Catalog",
    industry: "Dairy and food",
    services: "Custom web development",
    overview: "A React product catalogue covering Amul's product range, available to signed-in users.",
    art: "catalog",
  },
  {
    name: "Vulcal",
    industry: "Fashion and ethnic wear",
    services: "Shopify store",
    overview: "A Shopify store for an ethnic wear boutique and its collections.",
    image: "/work/vulcal.webp",
    url: "https://vulcal.com/",
  },
  {
    name: "NCEL Trading Platform",
    industry: "Co-operative exports",
    services: "Custom web development",
    overview: "A React trading platform built for National Cooperative Exports Limited.",
    art: "trading",
  },
  {
    name: "Akshar Packaging",
    industry: "Packaging and manufacturing",
    services: "WordPress website",
    overview: "A WordPress website showcasing a packaging manufacturer's products and industry applications.",
    image: "/work/akshar.webp",
    url: "https://aksharpackaging.com/",
  },
  {
    name: "Queueless",
    industry: "Healthcare",
    services: "Custom web development",
    overview: "A React website for a hospital appointment and queue management system.",
    image: "/work/queueless.webp",
    url: "https://queueless.co.in/",
  },
  {
    name: "Sayaji Tempo",
    industry: "Commercial vehicles",
    services: "WordPress website",
    overview: "A WordPress website for a Force Motors authorised dealer in Vadodara.",
    image: "/work/sayaji.webp",
    url: "https://sayajitempo.com/",
  },
];
