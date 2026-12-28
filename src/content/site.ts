const whatsappNumber = "916354920939";

export const site = {
  name: "Mind2Pixel",
  url: "https://mind2pixel.in",
  tagline: "We Build. We Manage. We Automate.",
  description:
    "Mind2Pixel helps businesses build a powerful digital presence through website development, SEO, social media management and marketing, and WhatsApp automation.",
  phone: "+91 63549 20939",
  phoneHref: "tel:+916354920939",
  email: "info@mind2pixel.in",
  location: "Ahmedabad, Gujarat, India",
  coverage: "Gujarat and clients across India",
  social: [
    { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/Mind2pixel" },
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/mind2pixel/" },
  ],
  googleVerification: [
    "zwqcTE2u2w27Mt_I-QGZHy1ga_zVJvwiogofGfcuoyQ",
    "jBHIL-jDlxSN6WR3cH648wY3AyLjUeE7PsN-FfPXSPU",
  ],
  /** Set NEXT_PUBLIC_GA_ID at build time to switch Google Analytics 4 on. */
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  /** EmailJS IDs are public by design. The recipient is set in the EmailJS template. */
  emailjs: {
    serviceId: "service_sqt6r6f",
    templateId: "template_u7vlcw9",
    publicKey: "yySbwvzdOikCcD5ha",
  },
} as const;

export const whatsappLink = (message = "Hi Mind2Pixel, I would like to discuss a project.") =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export const serviceLinks = [
  { label: "Website Development", href: "/website-development/" },
  { label: "SEO, AEO & GEO", href: "/seo-services/" },
  { label: "Social Media Management & Marketing", href: "/social-media-marketing/" },
  { label: "WhatsApp Automation", href: "/whatsapp-automation/" },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Services", href: "/services/", children: serviceLinks },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact Us", href: "/contact-us/" },
];
