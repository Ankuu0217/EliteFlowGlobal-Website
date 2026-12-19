/**
 * EliteFlowGlobal — single source of site copy & contact details.
 * Ankit: edit contact details, pricing placeholders and FAQs here first;
 * pages import from this file so one edit updates the whole site.
 * NOTE: no invented prices, stats, logos or testimonials anywhere —
 * add real ones here only when you have permission/numbers to publish.
 */

export const site = {
  name: "EliteFlowGlobal",
  title: "Eliteflow Global — AI automation for growing businesses",
  tagline: "Less busywork. More business.",
  email: "info@eliteflowglobal.com",
  phoneDisplay: "+91 90680 39239",
  phoneHref: "tel:+919068039239",
  locations: ["Gurugram", "Mumbai", "Bengaluru"],
  footerLocation: "Gurugram, Haryana",
};

export const navLinks = [
  { label: "Platform", href: "/platform" },
  { label: "Campaigns", href: "/campaigns" },
  { label: "Ads", href: "/ads" },
  { label: "Pricing", href: "/pricing" },
  { label: "Source Code", href: "/source-code" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
];

export const capabilities = [
  "WhatsApp API access",
  "Broadcast campaigns",
  "Click-to-WhatsApp ads",
  "Shared team inbox",
  "AI follow-up agents",
  "Template library",
  "Chatbots & automation",
  "Delivery analytics",
  "CRM integrations",
  "White-label portal",
];

export const services = [
  {
    icon: "MessageCircle",
    title: "WhatsApp API & Portal",
    body: "Your own verified business number on the official WhatsApp Business Platform, run from our messaging portal — no phone-on-a-desk chaos.",
    href: "/platform",
  },
  {
    icon: "Megaphone",
    title: "Campaigns & Broadcasting",
    body: "Segment your audience, personalise every message and broadcast offers, updates and reminders to opted-in customers at scale.",
    href: "/campaigns",
  },
  {
    icon: "MousePointerClick",
    title: "Click-to-WhatsApp Ads",
    body: "Meta ads that open a WhatsApp chat instead of a landing page. The conversation starts while intent is still hot.",
    href: "/ads",
  },
  {
    icon: "Bot",
    title: "AI Automation & Agents",
    body: "Lead follow-up agents, support chat and voice agents, and workflow automation that reply in seconds — nights and weekends included.",
    href: "/platform#automation",
  },
  {
    icon: "Code2",
    title: "Source Code & White-Label",
    body: "Subscribe to the platform, white-label it for your agency, or license the source code and run it as your own product.",
    href: "/source-code",
  },
  {
    icon: "BarChart3",
    title: "Insights & Optimisation",
    body: "Delivered, read and replied analytics on every campaign, plus a senior team that tunes creative, copy and targeting with you.",
    href: "/campaigns#analytics",
  },
];

export const howItWorks = [
  {
    step: "01",
    title: "Connect your number",
    body: "We set up your WhatsApp Business Platform access and portal workspace, verify your business profile and import your contacts.",
  },
  {
    step: "02",
    title: "Approve your templates",
    body: "Pick from our template library or write your own. We handle submission and approval so your first broadcast is compliant.",
  },
  {
    step: "03",
    title: "Broadcast & advertise",
    body: "Send segmented campaigns and run click-to-WhatsApp ads. Every reply lands in one shared inbox your whole team can work.",
  },
  {
    step: "04",
    title: "Automate the follow-up",
    body: "AI agents answer, qualify and nudge — while dashboards show exactly what delivered, what got read and what converted.",
  },
];

export const industries = [
  {
    slug: "ecommerce",
    name: "E-commerce & D2C",
    image: "/images/ecommerce.svg",
    journey: "Abandoned cart → recovery chat → order updates → repeat purchase offer",
    body: "Recover carts with a friendly nudge, confirm orders instantly, share delivery updates and bring buyers back with broadcast offers they actually open.",
  },
  {
    slug: "education",
    name: "Education & Coaching",
    image: "/images/education.svg",
    journey: "Admission enquiry → counselling call → fee reminder → batch updates",
    body: "Answer admission enquiries in seconds, book counselling calls inside the chat and keep parents and students updated without phone tag.",
  },
  {
    slug: "healthcare",
    name: "Healthcare & Clinics",
    image: "/images/healthcare.svg",
    journey: "Booking → appointment reminder → follow-up → review request",
    body: "Appointment reminders that cut no-shows, post-visit follow-ups and report-ready notifications — handled politely, automatically.",
  },
  {
    slug: "realestate",
    name: "Real Estate",
    image: "/images/realestate.svg",
    journey: "Ad click → instant chat → site-visit booking → broker handoff",
    body: "Every property enquiry gets an instant reply, a qualified conversation and a booked site visit before a competitor even calls back.",
  },
  {
    slug: "finance",
    name: "Finance & Services",
    image: "/images/finance.svg",
    journey: "Payment alert → due-date reminder → document collection → support",
    body: "Payment alerts, due-date reminders and document collection over the channel clients already trust and check all day.",
  },
  {
    slug: "local",
    name: "Restaurants & Local Business",
    image: "/images/local.svg",
    journey: "Offer broadcast → reservation → order → loyalty repeat",
    body: "Fill tables and slots with broadcast offers, take reservations in chat and turn one-time visitors into regulars.",
  },
];

export const homeFaqs = [
  {
    q: "Do I need my own WhatsApp Business number?",
    a: "Yes — and that's a good thing. Your campaigns run on your own verified business number through the official WhatsApp Business Platform, so your brand, your audience and your chat history stay yours. We handle the setup with you.",
  },
  {
    q: "How is this different from the free WhatsApp Business app?",
    a: "The free app is built for one person on one phone. Our portal adds bulk broadcasting to opted-in lists, a shared team inbox, automation and AI agents, template management, analytics and API access — the things a growing team actually needs.",
  },
  {
    q: "Will my number get banned for broadcasting?",
    a: "Broadcasting is safe when it's done properly: opted-in contacts, approved message templates and sensible sending quality. We set you up the compliant way and monitor quality signals with you, which is exactly how the platform is designed to be used.",
  },
  {
    q: "Can I buy the platform instead of subscribing?",
    a: "Yes. Agencies and resellers can white-label the portal under their own brand, and we also license the source code if you want to run and extend the product yourself. See the Source Code page for the models.",
  },
  {
    q: "What does the free AI audit include?",
    a: "A free 30-minute working session where we map where leads leak and busywork piles up in your business, followed by a practical automation roadmap within 72 hours. No obligation to buy anything after.",
  },
];

export const pricingTiers = [
  {
    name: "Launch",
    blurb: "For businesses sending their first WhatsApp campaigns.",
    priceNote: "Custom — talk to sales",
    features: [
      "WhatsApp API number & portal workspace",
      "Broadcast campaigns to opted-in lists",
      "Template library & approval support",
      "Shared inbox for a small team",
      "Delivered / read / replied analytics",
      "Email & chat support",
    ],
    featured: false,
  },
  {
    name: "Growth",
    blurb: "For teams turning WhatsApp into a revenue channel.",
    priceNote: "Custom — talk to sales",
    features: [
      "Everything in Launch",
      "Click-to-WhatsApp ad setup & guidance",
      "Chatbot flows & keyword automation",
      "Audience segmentation & scheduling",
      "CRM / e-commerce integrations",
      "Priority support",
    ],
    featured: true,
  },
  {
    name: "Scale",
    blurb: "For high-volume senders and multi-location brands.",
    priceNote: "Custom — talk to sales",
    features: [
      "Everything in Growth",
      "AI follow-up & support agents",
      "Multiple numbers / locations",
      "API & webhook access for developers",
      "Advanced reporting & exports",
      "Dedicated success manager",
    ],
    featured: false,
  },
  {
    name: "Enterprise & White-Label",
    blurb: "For agencies, resellers and platforms.",
    priceNote: "Custom — talk to sales",
    features: [
      "White-label portal under your brand",
      "Client workspaces & admin controls",
      "Source-code licensing options",
      "Deployment on your cloud or ours",
      "Onboarding & team training",
      "Custom SLA & support terms",
    ],
    featured: false,
  },
];

export const processSteps = [
  { title: "AI Audit", body: "We find where leads leak and hours disappear." },
  { title: "Blueprint", body: "A practical roadmap — what to automate first, and why." },
  { title: "Build & Launch", body: "Portal, templates, campaigns and agents go live." },
  { title: "Learn & Adapt", body: "We read the replies and refine copy, flows and targeting." },
  { title: "Scale & Report", body: "Volume grows with dashboards everyone can trust." },
];

export const aiServices = [
  "Marketing automation",
  "AI agents",
  "Creative AI",
  "Content systems",
  "Search visibility",
  "Insights & dashboards",
];
