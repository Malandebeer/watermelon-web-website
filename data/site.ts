const contactEmail = "watermelon.web.build@gmail.com";
const contactEmailHref =
  "mailto:watermelon.web.build@gmail.com?subject=Watermelon%20website%20enquiry";
const siteUrl = "https://www.watermelon-web.com";
const projectStartPath = "/start-project";
const projectSubmittedPath = "/project-submitted";
const projectSubmittedHref = new URL(projectSubmittedPath, siteUrl).toString();
const defaultFilloutHref = "https://watermelonweb.fillout.com/t/6wJL5xuFrjus";
const filloutHref = process.env.NEXT_PUBLIC_FILLOUT_URL?.trim();
const rawProjectFormHref = filloutHref
  ? filloutHref.startsWith("http")
    ? filloutHref
    : `https://${filloutHref}`
  : defaultFilloutHref;
const projectStartHref = new URL(projectStartPath, siteUrl).pathname;

function resolveProjectFormHref() {
  try {
    const projectFormUrl = new URL(rawProjectFormHref);
    projectFormUrl.searchParams.set("redirect_url", projectSubmittedHref);
    return projectFormUrl.toString();
  } catch {
    const fallbackFormUrl = new URL(defaultFilloutHref);
    fallbackFormUrl.searchParams.set("redirect_url", projectSubmittedHref);
    return fallbackFormUrl.toString();
  }
}

const projectFormHref = resolveProjectFormHref();

/** Plan CTAs open the project brief rather than an email draft. */
const projectAction = {
  cta: "Start a project",
  href: projectStartHref,
  external: false as const,
};

export const siteContent = {
  brand: {
    name: "Watermelon Web",
    shortName: "Watermelon",
    descriptor: "Watermelon Web",
  },
  seo: {
    siteUrl,
    title: "Websites for Small Businesses | Watermelon Web",
    description:
      "Websites and web apps for small businesses, designed and built by a one-person studio in South Africa. From R499 a month.",
    ogImage: "/og-v2.png",
    ogImageWidth: 1731,
    ogImageHeight: 909,
    ogImageAlt: "Watermelon Web — make your business hard to scroll past",
    lastModified: "2026-07-12T00:00:00+02:00",
  },
  navigation: [
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Support", href: "/support" },
  ],
  hero: {
    eyebrow: "Minimal website studio",
    titleParts: ["Clean websites", "that get to the point."],
    titleA11y: "Clean websites that get to the point.",
    description:
      "I design and build websites and small web apps for businesses that need to look good online without the agency runaround.",
    primaryAction: { label: "Start a project", href: projectStartHref },
    secondaryAction: { label: "See the work", href: "#work" },
    posterTags: ["Strategy", "Design", "Build", "Launch"],
    proof: [
      { value: "4-6 wks", label: "typical launch" },
      { value: "R499/mo", label: "flat website plan" },
      { value: "1:1", label: "direct build partner" },
    ],
    studioPanel: {
      label: "Live build path",
      title: "Brief to polished launch",
      items: ["Brand direction", "Homepage", "Service pages", "SEO + speed", "Launch care"],
    },
    meta: [
      { label: "What you get", value: "Custom design, responsive build, SEO setup, and launch support." },
      { label: "How it works", value: "You talk directly to the person designing and coding it. No account managers." },
      { label: "Timeline", value: "Most websites go live in four to six weeks from kickoff." },
      { label: "From", value: "R499 / month flat, or R2 000 once-off for an existing-site upgrade." },
    ],
  },
  ticker: [
    "Design-first websites",
    "Premium first impressions",
    "Fast modern builds",
    "AI-informed planning",
    "Conversion structure",
    "SEO foundations",
    "Launch support",
    "Available now",
  ],
  services: {
    eyebrow: "Services",
    title: "A modern website system, not just pages.",
    description:
      "The best current sites combine striking visuals, clear offers, fast performance, and practical business tools. This is the menu for getting there without agency drag.",
    items: [
      {
        kicker: "01",
        title: "Signature Website",
        copy: "A custom marketing site with the kind of first impression people screenshot, remember, and trust.",
        points: ["Art direction", "Story flow", "Responsive UX"],
      },
      {
        kicker: "02",
        title: "High-performance Build",
        copy: "Production code with clean components, fast pages, and a structure that search engines can understand.",
        points: ["Next.js", "Speed", "Deployment"],
      },
      {
        kicker: "03",
        title: "Booking + Web Apps",
        copy: "Dashboards, portals, booking flows, and business tools designed around how your team actually works.",
        points: ["Dashboards", "Portals", "Workflows"],
      },
      {
        kicker: "04",
        title: "Commerce Polish",
        copy: "Product-led storefronts with sharper storytelling, cleaner browsing, and less friction before checkout.",
        points: ["Product UX", "Mobile", "Checkout"],
      },
      {
        kicker: "05",
        title: "Visibility Foundations",
        copy: "Metadata, sitemap, semantic structure, speed, and local-search basics built into the site from day one.",
        points: ["Metadata", "Schema", "Structure"],
      },
      {
        kicker: "06",
        title: "Launch + Care",
        copy: "Ongoing updates, content tweaks, performance checks, and small improvements after the site goes live.",
        points: ["Updates", "Care", "Support"],
      },
    ],
  },
  work: {
    eyebrow: "Projects",
    title: "Selected work.",
    description: "Live sites I've designed and built.",
    items: [
      {
        title: "Eloff Prokureurs",
        domain: "eloffprokureurs.com",
        href: "https://eloffprokureurs.com",
      },
      {
        title: "Nieu-Script",
        domain: "nieu-script.com",
        href: "https://nieu-script.com",
      },
      {
        title: "Guestlink Connect",
        domain: "guestlink-connect.space",
        href: "https://guestlink-connect.space",
      },
      {
        title: "WayCoTa Phakamisa",
        domain: "1phakamisa.co.za",
        href: "https://www.1phakamisa.co.za",
      },
      {
        title: "Watermelon Live Audio",
        domain: "watermelonaudio.store",
        href: "https://www.watermelonaudio.store",
      },
    ],
  },
  process: {
    eyebrow: "Process",
    title: "From rough idea to polished launch.",
    description:
      "Small enough to stay direct, with enough structure to keep the work moving and the details looked after.",
    steps: [
      { number: "01", title: "Position", copy: "Audience, offer, proof, pages, and the feeling the site needs to create." },
      { number: "02", title: "Shape", copy: "Sitemap, page flow, visual direction, mobile behavior, and content hierarchy." },
      { number: "03", title: "Build", copy: "Responsive, accessible, maintainable production code with performance baked in." },
      { number: "04", title: "Launch", copy: "Optimize, deploy, connect forms, metadata, analytics, domains, and the practical bits." },
      { number: "05", title: "Improve", copy: "Refine, extend, and keep the site sharp as the business changes." },
    ],
  },
  about: {
    eyebrow: "About",
    title: "One studio. One person. High-touch work.",
    description:
      "Watermelon Web is one designer-developer in South Africa. I plan, design, build and launch every site myself, then stay on to look after it.",
    points: [
      "Design that fits your business, not a reskinned template.",
      "Fast, modern code that is easy to keep up to date.",
      "Straight answers from the person doing the work.",
    ],
    manifesto: [
      "Look sharper than the category expects.",
      "Make the offer obvious in the first five seconds.",
      "Treat speed, accessibility, and SEO as part of the design.",
      "Ship work that still feels good six months later.",
    ],
  },
  cta: {
    eyebrow: "Pricing",
    title: "Simple pricing for a serious website.",
    description:
      "Two fixed prices for websites, and a written quote for web apps before any work starts.",
    note: "Simple pricing for websites. Custom pricing for web apps.",
    pricing: [
      {
        slug: "new-website-build",
        label: "New website build",
        value: "R499",
        valueSuffix: "per month",
        priceAmount: 499,
        priceCurrency: "ZAR",
        unitText: "month",
        detail:
          "A custom site that I design, build, launch and keep updated, for one monthly fee.",
        tag: "Most common",
        tagFeatured: true,
        featured: true,
        features: ["Strategy and direction", "Design and build", "SEO setup", "Launch support"],
        ...projectAction,
      },
      {
        slug: "upgrade-existing-site",
        label: "Upgrade existing site",
        value: "R2000",
        valueSuffix: "flat / one-off",
        priceAmount: 2000,
        priceCurrency: "ZAR",
        unitText: "project",
        detail:
          "Your current site, reworked: better on phones, easier to read, faster to load.",
        tag: "Upgrade",
        tagFeatured: false,
        featured: false,
        features: ["UX audit", "Layout polish", "Performance pass", "Fresh finish"],
        ...projectAction,
      },
      {
        slug: "custom-web-apps",
        label: "Custom web apps",
        value: "Quoted",
        valueSuffix: "scoped per project",
        priceAmount: null,
        priceCurrency: "ZAR",
        unitText: "project",
        detail:
          "Portals, dashboards, and tools where the shape of the work needs a proper scope first.",
        tag: "Custom",
        tagFeatured: false,
        featured: false,
        features: ["Discovery", "Interface design", "Build", "Deploy + iterate"],
        ...projectAction,
      },
    ],
  },
  contact: {
    email: contactEmail,
    emailHref: contactEmailHref,
    /** Visible marketing label — never surface the raw Gmail string. */
    emailLabel: "Email me",
    projectStartHref,
    projectStartIsExternal: false,
    projectFormHref,
    projectSubmittedHref,
    /** Primary conversion CTA — header, hero, footer. Opens the project brief. */
    buyNowLabel: "Start a project",
    buyNowHref: projectStartHref,
    location: "Based in South Africa. Working anywhere.",
    responseTime: "I usually reply within one business day.",
    availability: "Websites. Web apps. Upgrades. Ongoing care.",
  },
  footer: {
    blurb:
      "Websites and web apps, designed and built by one person in South Africa.",
    note: "Based in South Africa. Available worldwide.",
    sister: {
      name: "Watermelon Live Audio",
      href: "https://www.watermelonaudio.store",
    },
  },
  socialProof: {
    eyebrow: "Why this feels current",
    title: "Built like the sites people admire.",
    items: [
      {
        metric: "Clear",
        title: "Instant first impression",
        copy: "The top of the page is built to communicate quality, offer, and trust before visitors start scrolling.",
      },
      {
        metric: "Easy to use",
        title: "Help customers get things done",
        copy: "Make it easy for visitors to find what they need, book a service, or get in touch.",
      },
      {
        metric: "Launch",
        title: "Ready beyond the visuals",
        copy: "Technical SEO, performance, responsive behavior, and launch setup are handled from day one.",
      },
    ],
  },
  home: {
    kicker: "Watermelon Web",
    title: "A clean website that gets straight to the point.",
    description:
      "I design and build websites and small web apps for businesses that need to look good online without the agency runaround.",
    primaryAction: { label: "Start a project", href: projectStartHref },
    secondaryAction: { label: "See services", href: "/#services" },
    statement: {
      kicker: "The idea",
      title: "No clutter. No template look. Just a site that makes people feel like they're in the right place.",
      points: [
        "You deal with one person the whole way.",
        "The design is shaped around your business, not a template.",
        "The process stays simple, honest, and easy to follow.",
      ],
    },
    servicesPreview: {
      kicker: "Services",
      title: "The useful parts, done properly.",
      items: [
        {
          number: "01",
          title: "Website design",
          copy: "A clean look, clear pages, and a first impression that feels like your business.",
        },
        {
          number: "02",
          title: "Development",
          copy: "A fast site that works properly on phones, loads quickly, and is easy to keep tidy.",
        },
        {
          number: "03",
          title: "Booking forms, portals, dashboards, or simple tools when a normal website is not enough.",
        },
        {
          number: "04",
          title: "Ongoing care",
          copy: "Small edits, checkups, and improvements after launch so the site does not go stale.",
        },
      ],
    },
    pricingPreview: {
      kicker: "Pricing",
      title: "Simple pricing, no weird surprises.",
      faq: [
        {
          question: "What does R499 per month include?",
          answer:
            "Strategy, design, build, SEO setup, launch support, and ongoing care. One predictable fee instead of a pile of add-ons.",
        },
        {
          question: "Is there a minimum term?",
          answer:
            "Websites are built to stay useful, so the monthly plan assumes an ongoing relationship. If you need a different setup, say so in the brief.",
        },
        {
          question: "What about hosting and domains?",
          answer:
            "Launch support covers setup guidance. Hosting and domain costs stay separate so you always know what you are paying for.",
        },
        {
          question: "When is the R2000 upgrade the right fit?",
          answer:
            "When the site already exists but needs sharper visuals, cleaner structure, better mobile behaviour, or a stronger first impression.",
        },
      ],
    },
    final: {
      kicker: "Start",
      title: "Tell me what you need. I'll make it clear.",
      action: { label: "Start a project", href: projectStartHref },
    },
  },
} as const;
