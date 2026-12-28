export type Faq = { q: string; a: string };
export type Offering = { title: string; text: string };
export type ServiceId = "website" | "seo" | "social" | "whatsapp";

export type Service = {
  id: ServiceId;
  name: string;
  href: string;
  seo: { title: string; description: string };
  home: { title: string; text: string; bullets: string[] };
  hero: { title: string; lead: string; paragraphs: string[]; cta: string };
  explainer?: { title: string; text: string };
  offerings: { title: string; groups: { label?: string; items: Offering[] }[]; note?: string };
  process: { title: string; steps: string[] };
  why: { title: string; items: string[] };
  faqs: Faq[];
  closing: { title: string; text: string; cta: string };
  relatedPosts: string[];
};

export const services: Service[] = [
  {
    id: "website",
    name: "Website Development",
    href: "/website-development/",
    seo: {
      title: "Website Development Company Gujarat | Mind2Pixel",
      description:
        "Looking for a website development company in Gujarat? Mind2Pixel builds professional WordPress and custom websites for businesses across India.",
    },
    home: {
      title: "Your Website. Your Digital Identity.",
      text: "We create professional, responsive and user-friendly websites that represent your brand, showcase your services and turn visitors into potential customers. From WordPress websites to custom-developed solutions, we build websites around your business requirements.",
      bullets: [
        "Business website development",
        "WordPress website development",
        "Custom website development",
        "Landing page development",
        "E-commerce website development",
        "Website redesign and optimisation",
        "Responsive and mobile-friendly design",
        "Basic on-page SEO setup",
      ],
    },
    hero: {
      title: "Professional Website Development That Builds Your Digital Identity.",
      lead: "Your website is often the first impression customers have of your business. Make it count.",
      paragraphs: [
        "Mind2Pixel creates modern, responsive and user-friendly websites that communicate your brand, showcase your services and help generate business enquiries.",
        "From WordPress websites to custom-developed solutions, we build websites designed around your business requirements.",
      ],
      cta: "Get a Website Development Quote",
    },
    offerings: {
      title: "What We Offer",
      groups: [
        {
          items: [
            { title: "Business Website Development", text: "Professional websites that establish credibility, communicate your services and help customers connect with your business." },
            { title: "WordPress Website Development", text: "Flexible and manageable WordPress websites with custom layouts, functionality and content management." },
            { title: "Custom Website Development", text: "Custom-built website solutions designed around specific business requirements and functionality." },
            { title: "E-commerce Website Development", text: "Online stores designed to showcase products, manage product information and support online selling." },
            { title: "Landing Page Development", text: "Conversion-focused landing pages for marketing campaigns, promotions, lead generation and specific business offers." },
            { title: "Website Redesign", text: "Give your existing website a fresh, modern appearance with improved structure, usability and responsive design." },
          ],
        },
      ],
    },
    process: {
      title: "Our Website Development Process",
      steps: [
        "Requirement discussion and discovery.",
        "Website planning and structure.",
        "UI/UX design.",
        "Development and implementation.",
        "Testing and quality checks.",
        "Website launch and handover.",
      ],
    },
    why: {
      title: "Why Choose Mind2Pixel for Website Development?",
      items: [
        "Responsive website experiences.",
        "Modern and professional design.",
        "WordPress and custom development options.",
        "Business-focused layouts.",
        "Basic SEO-friendly structure.",
        "Clear communication throughout the project.",
      ],
    },
    faqs: [
      { q: "How much does website development cost?", a: "Pricing depends on the website type, number of pages, features and design requirements. Contact us for a customised quotation." },
      { q: "How long does it take to build a website?", a: "The timeline depends on project complexity, content availability and functionality. We provide an estimated timeline after understanding your requirements." },
      { q: "Will my website work on mobile devices?", a: "We aim to build responsive websites that adapt to mobile, tablet and desktop screens." },
      { q: "Can I update my website myself?", a: "WordPress websites can generally be managed through an administration dashboard. Custom website editing capabilities depend on the agreed implementation." },
      { q: "Do you provide website maintenance?", a: "Maintenance and ongoing support can be discussed as part of your project proposal." },
    ],
    closing: {
      title: "Ready to Build Your Website?",
      text: "Let's create a professional online presence for your business.",
      cta: "Discuss Your Website Project",
    },
    relatedPosts: ["best-it-company-in-ahmedabad", "best-seo-company-in-ahmedabad"],
  },
  {
    id: "seo",
    name: "SEO, AEO & GEO",
    href: "/seo-services/",
    seo: {
      title: "SEO Company in Ahmedabad | SEO, AEO & GEO | Mind2Pixel",
      description:
        "Mind2Pixel offers SEO, AEO and GEO services in Ahmedabad and across India, so customers can find you on Google, in direct answers and in AI search tools.",
    },
    home: {
      title: "Get Found on Google and in AI Search.",
      text: "People search in more than one way now. Some type into Google, some read the direct answer at the top, and some ask an AI assistant. We help your business show up clearly in all three with SEO, answer engine optimisation (AEO) and generative engine optimisation (GEO).",
      bullets: [
        "SEO audits and keyword research",
        "Technical SEO fixes",
        "On-page and content optimisation",
        "Local SEO and Google Business Profile",
        "Answer engine optimisation (AEO)",
        "Structured data and FAQ content",
        "Generative engine optimisation (GEO)",
        "Search Console tracking and reporting",
      ],
    },
    hero: {
      title: "SEO Services That Get You Found on Google and AI Search.",
      lead: "Your next customer is already searching. Make sure they can find you.",
      paragraphs: [
        "Mind2Pixel is an SEO company in Ahmedabad helping businesses across India improve how they appear in search results, direct answers and AI tools.",
        "We bring SEO, AEO and GEO together in one plan, so the same clear, useful content works everywhere your customers look.",
      ],
      cta: "Get an SEO Proposal",
    },
    explainer: {
      title: "What Are SEO, AEO and GEO?",
      text: "SEO (search engine optimisation) helps your pages appear in Google results. AEO (answer engine optimisation) shapes your content so it can be used as a direct answer, such as a featured snippet or voice reply. GEO (generative engine optimisation) helps AI tools like ChatGPT, Gemini and Google's AI Overviews understand your business and mention it accurately.",
    },
    offerings: {
      title: "Our Search Services",
      note: "Search engines and AI tools decide what they show. We improve your chances with sound work and do not promise fixed rankings.",
      groups: [
        {
          label: "SEO: Search Engine Optimisation",
          items: [
            { title: "SEO Audit & Strategy", text: "A clear review of what is holding your website back, with fixes listed in order of priority." },
            { title: "Keyword Research", text: "Finding the searches your customers use, and matching each one to the right page." },
            { title: "Technical SEO", text: "Improving indexing, speed, mobile usability, redirects and site structure." },
            { title: "On-Page SEO & Content", text: "Better titles, headings, internal links and page content that answers what people came for." },
            { title: "Local SEO", text: "Google Business Profile setup and consistent business details for searches near you." },
            { title: "Tracking & Reporting", text: "Search Console and analytics reports that explain what changed and what comes next." },
          ],
        },
        {
          label: "AEO: Answer Engine Optimisation",
          items: [
            { title: "Question Research", text: "Collecting the real questions customers ask before they buy." },
            { title: "Answer-Ready Content", text: "Short, direct answers and FAQ sections that are easy to quote." },
            { title: "Structured Data", text: "Schema markup that tells search engines exactly what each page is about." },
          ],
        },
        {
          label: "GEO: Generative Engine Optimisation",
          items: [
            { title: "AI Visibility Check", text: "Seeing how AI tools describe your business today, and where they get it wrong." },
            { title: "Clear Business Facts", text: "Keeping your services, location and details consistent wherever AI tools may read them." },
            { title: "Citable Content", text: "Original, specific pages that give AI tools a good reason to mention you as a source." },
          ],
        },
      ],
    },
    process: {
      title: "Our SEO Process",
      steps: [
        "Website, competitor and AI visibility audit.",
        "Keyword and question research.",
        "Technical fixes.",
        "Page and content improvements.",
        "Local listings and structured data.",
        "Monthly reporting and next steps.",
      ],
    },
    why: {
      title: "Why Choose Mind2Pixel for SEO?",
      items: [
        "SEO, AEO and GEO in one plan.",
        "Developers who can fix technical issues.",
        "Work explained in plain language.",
        "You keep ownership of your accounts.",
        "No bulk link buying.",
        "No false ranking guarantees.",
      ],
    },
    faqs: [
      { q: "What is the difference between SEO, AEO and GEO?", a: "SEO helps your pages rank in search results. AEO helps your content become the direct answer to a question. GEO helps AI tools understand and mention your business. They share the same foundation: a sound website with clear, useful content." },
      { q: "How long does SEO take to show results?", a: "Usually months rather than weeks. It depends on your competition, the condition of your website and how quickly changes go live." },
      { q: "Can you guarantee the first position on Google?", a: "No. Google decides its own rankings, so nobody can honestly guarantee a position. We focus on work that improves your visibility over time and report on it openly." },
      { q: "Can you make ChatGPT or Gemini recommend my business?", a: "No one can control what an AI tool says. We can make your business information clear, consistent and easy to cite, which gives these tools better material to work with." },
      { q: "Do I need SEO if I already run ads?", a: "They do different jobs. Ads bring visitors while you pay for them. SEO builds visibility that can continue between campaigns. Many businesses use both." },
      { q: "Do you offer local SEO in Ahmedabad?", a: "Yes. We work on local SEO for businesses in Ahmedabad and Gujarat, and on wider SEO for clients across India." },
    ],
    closing: {
      title: "Ready to Be Found?",
      text: "Tell us what you sell and where your customers are. We'll review your website and suggest where to start.",
      cta: "Discuss Your SEO",
    },
    relatedPosts: ["best-seo-company-in-ahmedabad", "best-it-company-in-ahmedabad"],
  },
  {
    id: "social",
    name: "Social Media Management & Marketing",
    href: "/social-media-marketing/",
    seo: {
      title: "Social Media Marketing Agency Gujarat | Mind2Pixel",
      description:
        "Grow your brand with Mind2Pixel's social media management and marketing services. We offer content creation, Instagram management, Facebook marketing and Meta Ads across India.",
    },
    home: {
      title: "Build Your Brand. Engage Your Audience. Grow Your Business.",
      text: "Your social media presence is more than just posting content. It is about building relationships, communicating your brand value and reaching the right audience. We help businesses create meaningful social media strategies through creative content, consistent management and performance-focused advertising.",
      bullets: [
        "Social media strategy and planning",
        "Instagram and Facebook management",
        "Creative post and carousel design",
        "Reels and short-form video content",
        "Content calendars and scheduling",
        "Caption and hashtag strategy",
        "Community management",
        "Meta Ads campaign management",
        "Campaign monitoring and reporting",
      ],
    },
    hero: {
      title: "Make Your Brand Stand Out on Social Media.",
      lead: "Social media is where your customers discover, explore and connect with businesses.",
      paragraphs: [
        "Mind2Pixel helps brands build a consistent social media presence through creative content, strategic planning, professional account management and targeted advertising.",
        "We combine creativity and marketing strategy to help your business reach the right audience.",
      ],
      cta: "Grow Your Brand With Us",
    },
    offerings: {
      title: "Our Social Media Services",
      groups: [
        {
          label: "Organic management",
          items: [
            { title: "Social Media Strategy", text: "We create social media strategies aligned with your brand identity, business objectives and target audience." },
            { title: "Social Media Account Management", text: "We help manage your business presence across platforms such as Instagram and Facebook." },
            { title: "Creative Content Design", text: "Professional posts, promotional graphics, carousels and branded visuals that communicate your message." },
            { title: "Reels & Short-Form Video Content", text: "Engaging short-form video content to help communicate your brand, products and services." },
            { title: "Content Planning & Scheduling", text: "Structured content calendars and planned publishing to maintain consistency." },
            { title: "Caption & Hashtag Strategy", text: "Relevant captions, calls to action and hashtag research to support your content strategy." },
            { title: "Community Management", text: "Support with comments, messages and customer engagement according to the agreed scope." },
          ],
        },
        {
          label: "Paid advertising",
          items: [
            { title: "Meta Ads Management", text: "Campaign planning, setup, audience targeting, monitoring and optimisation across Facebook and Instagram advertising placements." },
          ],
        },
      ],
    },
    process: {
      title: "Our Social Media Marketing Process",
      steps: [
        "Brand and audience research.",
        "Competitor and content analysis.",
        "Strategy and monthly content planning.",
        "Creative development and approvals.",
        "Publishing and account management.",
        "Advertising campaign execution, if included.",
        "Performance reporting and optimisation.",
      ],
    },
    why: {
      title: "Why Choose Mind2Pixel?",
      items: [
        "Creative and consistent content.",
        "Brand-focused communication.",
        "Strategic social media planning.",
        "Organic and paid marketing.",
        "Professional campaign management.",
        "Performance monitoring.",
      ],
    },
    faqs: [
      { q: "Which platforms do you manage?", a: "Our core social media management offering focuses on Instagram and Facebook. Other platforms can be discussed depending on project requirements." },
      { q: "Do you create social media posts?", a: "Yes. We offer branded graphic content, carousels and short-form video content according to the agreed content plan." },
      { q: "Do you manage paid advertisements?", a: "Yes. We offer Meta Ads management, including campaign setup and optimisation." },
      { q: "Do you guarantee followers or sales?", a: "No responsible marketing agency can guarantee a particular number of followers, leads or sales. We focus on strategy, quality execution and performance improvement." },
      { q: "Do you provide monthly social media packages?", a: "Yes. Monthly packages can be customised based on platforms, content volume, advertising requirements and management scope." },
    ],
    closing: {
      title: "Let's Make Your Brand Impossible to Ignore.",
      text: "Build a stronger social media presence with Mind2Pixel.",
      cta: "Get a Social Media Marketing Proposal",
    },
    relatedPosts: ["website-social-media-whatsapp-marketing", "best-seo-company-in-ahmedabad"],
  },
  {
    id: "whatsapp",
    name: "WhatsApp Automation",
    href: "/whatsapp-automation/",
    seo: {
      title: "WhatsApp Business API Automation Services India | Mind2Pixel",
      description:
        "Automate business communication with Mind2Pixel. WhatsApp Business API solutions for automated replies, lead management, customer notifications and follow-ups.",
    },
    home: {
      title: "Turn Conversations Into Business Opportunities.",
      text: "Customers expect quick responses and convenient communication. With WhatsApp Business Platform solutions, Mind2Pixel helps businesses streamline conversations, automate repetitive communication and manage customer enquiries more efficiently.",
      bullets: [
        "WhatsApp Business Platform/API setup assistance",
        "Automated welcome messages",
        "Automated responses and workflows",
        "Customer enquiry management",
        "Lead capture and qualification",
        "Follow-up automation",
        "Appointment and reminder notifications",
        "CRM and third-party integrations where supported",
        "Approved template message workflows",
      ],
    },
    hero: {
      title: "Smarter Conversations. Better Customer Experiences.",
      lead: "Your customers shouldn't have to wait endlessly for a response.",
      paragraphs: [
        "Mind2Pixel helps businesses simplify customer communication through WhatsApp Business Platform automation.",
        "From automated welcome messages and enquiry management to follow-ups and business notifications, we help streamline everyday communication.",
      ],
      cta: "Automate Your Business Communication",
    },
    explainer: {
      title: "What Is WhatsApp Business API Automation?",
      text: "WhatsApp Business Platform enables businesses to communicate with customers at scale through supported messaging integrations and automation workflows. With the right setup, businesses can streamline repetitive communication, manage enquiries and provide more organised customer interactions.",
    },
    offerings: {
      title: "Our WhatsApp Automation Solutions",
      note: "Messaging follows Meta's policies, approved message templates where required and customer opt-in.",
      groups: [
        {
          items: [
            { title: "WhatsApp Business Platform Setup", text: "Assistance with business onboarding, platform configuration and integration requirements." },
            { title: "Automated Welcome Messages", text: "Greet customers automatically when they initiate a conversation through supported workflows." },
            { title: "Automated Responses", text: "Configure automated responses to common customer questions and enquiries." },
            { title: "Lead Capture & Management", text: "Capture customer information and organise incoming enquiries through supported integrations." },
            { title: "Automated Follow-ups", text: "Create appropriate follow-up workflows to help businesses maintain customer communication." },
            { title: "Appointment & Reminder Notifications", text: "Send approved notifications and reminders through eligible messaging workflows." },
            { title: "CRM Integration", text: "Connect WhatsApp communication with supported CRM platforms and business systems." },
            { title: "Customer Support Workflows", text: "Create organised communication flows that help businesses handle customer requests efficiently." },
          ],
        },
      ],
    },
    process: {
      title: "How WhatsApp Automation Works",
      steps: [
        "A customer sends a WhatsApp message.",
        "An automated workflow receives the enquiry.",
        "The system responds or captures lead information according to configured rules.",
        "The enquiry is routed to the relevant team or system.",
        "The business continues the conversation and manages the customer request.",
      ],
    },
    why: {
      title: "Why Businesses Need WhatsApp Automation",
      items: [
        "Respond to enquiries more efficiently.",
        "Reduce repetitive manual communication.",
        "Organise customer enquiries.",
        "Support lead management.",
        "Send approved business notifications.",
        "Improve customer communication workflows.",
      ],
    },
    faqs: [
      { q: "What is WhatsApp Business API?", a: "It is a business messaging platform from Meta that allows businesses to integrate WhatsApp messaging with supported software, workflows and customer communication systems." },
      { q: "Can WhatsApp automatically reply to customers?", a: "Yes. Supported automation workflows can send responses based on customer messages, triggers and configured business rules." },
      { q: "Can I integrate WhatsApp with my CRM?", a: "Yes, where the CRM and integration platform support the required WhatsApp Business Platform capabilities." },
      { q: "Can I send promotional messages?", a: "Promotional messaging is subject to Meta's policies, approved message templates where required, customer opt-in and applicable messaging rules." },
      { q: "Is WhatsApp automation suitable for small businesses?", a: "It can be useful for small and growing businesses that receive regular customer enquiries or need structured communication." },
      { q: "Does WhatsApp automation require a monthly subscription?", a: "Platform, provider, software and messaging charges may apply depending on the setup and usage. These should be clearly explained in your proposal." },
    ],
    closing: {
      title: "Ready to Make Your WhatsApp Communication Smarter?",
      text: "Let's create a WhatsApp automation solution around your business needs.",
      cta: "Get a WhatsApp Automation Consultation",
    },
    relatedPosts: ["website-social-media-whatsapp-marketing", "best-it-company-in-ahmedabad"],
  },
];

export const getService = (id: ServiceId) => services.find((s) => s.id === id)!;
