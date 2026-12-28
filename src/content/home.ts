import type { Faq } from "./services";

export const hero = {
  title: "Your Business Deserves a Powerful Digital Presence.",
  text: "From professional websites and SEO to strategic social media marketing and intelligent WhatsApp automation, Mind2Pixel helps your business grow with the power of digital solutions.",
};

export const intro = {
  title: "Your Growth Starts With the Right Digital Strategy.",
  lead: "Your customers are online. Your business should be there too.",
  paragraphs: [
    "At Mind2Pixel, we help businesses establish a strong digital foundation through innovative technology, creative marketing and intelligent automation.",
    "Whether you need a professional website, a consistent social media presence or automated customer communication, we bring everything together under one digital growth strategy.",
  ],
  closing: "We don't just deliver digital services. We create solutions designed around your business goals.",
};

export const reasons = [
  { title: "Business-focused approach", text: "We understand your objectives before recommending solutions." },
  { title: "Creative + technical expertise", text: "We combine design, practical technology and effective marketing." },
  { title: "Tailored solutions", text: "Every solution is planned around your business requirements." },
  { title: "Connected digital support", text: "We help with multiple parts of your digital presence." },
  { title: "Transparent communication", text: "We value clear discussions, realistic timelines and professional collaboration." },
  { title: "Growth-oriented execution", text: "We focus on solutions that support long-term business goals." },
];

export const processSteps = [
  { title: "Discover", text: "We understand your business, audience, requirements and objectives." },
  { title: "Strategise", text: "We prepare a customised plan based on your requirements." },
  { title: "Create & Implement", text: "We develop, design and implement your digital solution." },
  { title: "Launch & Optimise", text: "We launch the solution and provide agreed support and optimisation." },
];

/** Add only genuine, approved reviews. The homepage section stays hidden while this is empty. */
export const testimonials: { quote: string; name: string; business: string }[] = [];

export const homeFaqs: Faq[] = [
  { q: "What services does Mind2Pixel provide?", a: "Mind2Pixel offers website development, SEO (including AEO and GEO), social media management and marketing, and WhatsApp Business Platform automation solutions." },
  { q: "Do you develop WordPress and custom websites?", a: "Yes. We offer both WordPress-based websites and custom website development based on business requirements." },
  { q: "Do you provide SEO services?", a: "Yes. We provide SEO, answer engine optimisation (AEO) and generative engine optimisation (GEO) to help customers find you on Google, in direct answers and in AI search tools." },
  { q: "Do you manage social media accounts?", a: "Yes. Our social media services include strategy, creative content, posting, account management and paid advertising campaigns." },
  { q: "Can you manage Instagram and Facebook advertisements?", a: "Yes. We provide Meta advertising campaign setup, management, optimisation and performance monitoring." },
  { q: "What is WhatsApp Business API automation?", a: "It allows businesses to manage customer communication using supported automated messages, workflows, notifications and integrations." },
  { q: "Do you work with businesses outside Ahmedabad?", a: "Yes. Mind2Pixel serves businesses across Gujarat and India." },
  { q: "How can I get a quotation?", a: "Contact us through WhatsApp, email or our enquiry form. We will understand your requirements and share a suitable proposal." },
];
