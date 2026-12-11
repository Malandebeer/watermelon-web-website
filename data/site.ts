const contactEmail = "malan@watermelon-web.com";
const contactEmailHref =
  "mailto:malan@watermelon-web.com?subject=Watermelon%20website%20enquiry";
const siteUrl = "https://www.watermelon-web.com";
const projectStartPath = "/start-project";
const projectSubmittedPath = "/project-submitted";
const projectSubmittedHref = new URL(projectSubmittedPath, siteUrl).toString();
const projectStartHref = new URL(projectStartPath, siteUrl).pathname;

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
    title: "Web Design & Web Apps in South Africa | Watermelon Web",
    description:
      "Custom web design and development for small businesses in South Africa. Based in Riversdale. Websites from R499/month, redesigns and useful web apps.",
    ogImage: "/og-nous-redesign.jpg",
    ogImageWidth: 1200,
    ogImageHeight: 628,
    ogImageAlt: "Watermelon Web: Fresh thinking. Better websites.",
    lastModified: "2026-11-01T00:00:00+02:00",
  },
  navigation: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
  ],
  paymentHref: "https://pay.yoco.com/watermelon-web",
  /** Apps published under the studio. A null store link shows as "Coming soon". */
  mobileApps: [
    {
      name: "Countersteer",
      note: "Drift coach",
      ios: "https://apps.apple.com/us/app/countersteer-drift-coach/id6843718113",
      android: null,
    },
  ] as ReadonlyArray<{
    name: string;
    note: string;
    ios: string | null;
    android: string | null;
  }>,
  services: [
    {
      title: "New websites",
      note: "Designed and built from scratch",
      text: "A website designed around your business, with clear content and an easy way for customers to get in touch.",
      detail: "Includes design, development, domain, hosting and ongoing changes.",
      href: "/start-project?type=new-website",
      cta: "Discuss your project",
    },
    {
      title: "Website upgrades",
      note: "For the site you already have",
      text: "An update to your existing site, from its layout and content to the mobile experience and enquiry flow.",
      detail: "A review, a redesigned layout and a faster, clearer website.",
      href: "/start-project?type=upgrade",
      cta: "Discuss your project",
    },
    {
      title: "Custom web apps",
      note: "Bookings, portals and tools",
      text: "Booking systems, client portals and tools that simplify everyday work. Built around what your business needs.",
      detail: "A scoping call, a written quote, design and development.",
      href: "/start-project?type=web-app",
      cta: "Discuss your project",
    },
    {
      title: "Ongoing website care",
      note: "Changes after launch",
      text: "New photos, updated opening hours or a new service. I keep your website current after launch.",
      detail: "All future website changes are included in the monthly plan.",
      href: "/pricing",
      cta: "See the monthly plan",
    },
  ],
  about: {
    eyebrow: "About",
    title: "One studio. One person. High-touch work.",
    description:
      "Watermelon Web is an independent web design and development studio in Riversdale, Western Cape. I plan, design, build and launch every site myself, working with businesses across South Africa and beyond.",
    points: [
      "Design made around your business and its customers.",
      "Fast, modern code that is easy to keep up to date.",
      "Straight answers from the person doing the work.",
      "Fast loading, readable text and search setup on every site.",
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
          "Your website, domain, hosting and changes for one monthly fee.",
        tag: "Most common",
        tagFeatured: true,
        featured: true,
        features: ["Custom design and build", "Domain and hosting", "Google search setup", "All future changes"],
        ...projectAction,
      },
      {
        slug: "upgrade-existing-site",
        label: "Upgrade existing site",
        value: "R2\u00a0000",
        valueSuffix: "flat / one-off",
        priceAmount: 2000,
        priceCurrency: "ZAR",
        unitText: "project",
        detail:
          "Your current site, reworked.",
        tag: "Upgrade",
        tagFeatured: false,
        featured: false,
        features: ["Review of what isn’t working", "Rebuilt for phones", "Faster loading", "A cleaner look"],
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
          "Portals, dashboards and tools, scoped first.",
        tag: "Custom",
        tagFeatured: false,
        featured: false,
        features: ["Written quote", "Design and build", "Set up on your domain", "Changes as you use it"],
        ...projectAction,
      },
    ],
  },
  /** Ad profile help: setup and management are offered; running ads is quoted separately. */
  adProfiles: {
    title: "Ad profile management",
    intro:
      "I can also manage your advertising profiles, or help you get them set up properly. This is about looking after the accounts behind your ads. I don\u2019t run your ads as part of the standard service.",
    points: [
      "Set up your ad profiles, such as Google and Meta, so they are ready to use",
      "Manage your existing ad profiles and keep them in order",
      "Connect them to your website so visitors and enquiries can be tracked",
      "Show you how it all works, so you stay in control of your own ads",
    ],
    runAds: {
      title: "Want me to run the ads too?",
      text: "If you would like me to run your ads for you, that is quoted separately, on top of your monthly fee.",
    },
    cta: { label: "Ask about ad profiles", href: "/start-project" },
  },
  contact: {
    email: contactEmail,
    emailHref: contactEmailHref,
    /** Visible marketing label — never surface the raw Gmail string. */
    emailLabel: "Email me",
    /** South African mobile — wa.me uses the international form without +. */
    whatsappNumber: "0827490685",
    whatsappHref: "https://wa.me/27827490685",
    whatsappLabel: "Chat on WhatsApp",
    projectStartHref,
    projectStartIsExternal: false,
    projectSubmittedHref,
    /** Primary conversion CTA — header, hero, footer. Opens the project brief. */
    buyNowLabel: "Start a project",
    buyNowHref: projectStartHref,
    location: "Based in South Africa. Working anywhere.",
    responseTime: "I usually reply in the coming days.",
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
            "Your new website, design and build, domain, hosting, Google search setup, launch and all future website changes are included in R499 per month.",
        },
        {
          question: "Is there a minimum term?",
          answer:
            "No. The website plan is month to month, with no minimum term. You can cancel at any time with 30 days’ written notice. The service and billing end on the confirmed cancellation date.",
        },
        {
          question: "What about hosting and domains?",
          answer:
            "Your domain and hosting are included in the R499 monthly website plan, along with your new site and all future website changes.",
        },
        {
          question: "Who owns the website?",
          answer:
            "Watermelon Web owns the website. You can use it for your business and request all the changes you need for as long as your subscription is paid. Your own content remains yours. The subscription does not transfer ownership of the website.",
        },
        {
          question: "Can you manage my ad profiles or run my ads?",
          answer:
            "I can manage your ad profiles or help you set them up. I don\u2019t run ads for you as part of the standard service. If you would like me to run your ads, that is quoted separately, on top of the monthly fee.",
        },
        {
          question: "When is the R2\u00a0000 upgrade the right fit?",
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
