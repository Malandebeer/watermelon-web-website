export type ServiceSlug =
  "new-website-build" | "upgrade-existing-site" | "custom-web-apps";

type ServicePage = {
  slug: ServiceSlug;
  name: string;
  title: string;
  description: string;
  heading: string;
  introduction: string;
  fit: string;
  deliverables: readonly { title: string; text: string }[];
  process: readonly { title: string; text: string }[];
  faq: readonly { question: string; answer: string }[];
};

/** Service detail lives at the established /products URLs; no competing copies. */
export const servicePages: readonly ServicePage[] = [
  {
    slug: "new-website-build",
    name: "Website design",
    title: "Small Business Web Design in South Africa",
    description:
      "Custom website design for small businesses in South Africa. From R499/month with domain, hosting and ongoing changes. Work directly with your developer.",
    heading: "Website design for small businesses.",
    introduction:
      "A website that explains what you do and makes it easy to get in touch. I design and build your site from Riversdale, working with businesses across South Africa and beyond.",
    fit: "For a business getting its first website, or starting again with a site shaped around its services and customers. A shop, professional practice or service business needs clear information, useful pages and a straightforward next step.",
    deliverables: [
      {
        title: "Design around your business",
        text: "We organise your services, work and contact details into pages that make sense to your customers. The layout and typography follow your business, rather than asking you to fit a generic template.",
      },
      {
        title: "A build that works on phones",
        text: "Readable text, clear navigation and comfortably sized controls make the site useful on a small screen. I check the layout, links and enquiry route before launch.",
      },
      {
        title: "Search foundations",
        text: "Page titles, descriptions, headings, canonical URLs and a sitemap help search engines understand the site. This is the starting point for organic search, not a promise of a particular Google position.",
      },
      {
        title: "Domain, hosting and ongoing changes",
        text: "The monthly website plan includes the domain, hosting and all future website changes. When your business adds a service or needs new photos or opening hours, you can ask me to update the site.",
      },
    ],
    process: [
      {
        title: "Agree on the content",
        text: "Tell me about the business, who the site is for and how customers should contact you. We agree on the pages and scope before the build.",
      },
      {
        title: "Design and build",
        text: "I work on the layout, content structure and responsive build, with your feedback along the way. You deal with the person doing the work.",
      },
      {
        title: "Check and launch",
        text: "We review the pages and test the key interactions before going live. I stay on to handle the hosting and changes included in the monthly plan.",
      },
    ],
    faq: [
      {
        question: "What does the monthly website plan include?",
        answer:
          "The R499 monthly plan includes your website design and build, domain, hosting, Google search setup and all future website changes. The scope of the website is agreed before work starts.",
      },
      {
        question: "Who owns the website?",
        answer:
          "Watermelon Web owns the website. Your subscription lets you use it for your business and request changes while it is paid. Your own content remains yours. There is no minimum term; cancellation requires 30 days’ written notice.",
      },
      {
        question: "Do I need to be based in Riversdale?",
        answer:
          "No. The studio is based in Riversdale in the Western Cape, and works with businesses across South Africa and internationally. We can discuss the brief and review the work remotely.",
      },
      {
        question: "Will the website appear first on Google?",
        answer:
          "No specific ranking can be guaranteed. I set up the technical search basics, but visibility also depends on your content, competition, business reputation and time. Google decides when to crawl and index pages.",
      },
    ],
  },
  {
    slug: "upgrade-existing-site",
    name: "Website redesign",
    title: "Website Redesign & Upgrades in South Africa",
    description:
      "Website redesign and upgrades for South African businesses from R2,000 once-off. Improve mobile layouts, page structure, readability and loading speed.",
    heading: "Give your existing website a clearer purpose.",
    introduction:
      "If your site is hard to use on a phone, looks dated or makes customers work to find the basics, I can review it and rework the parts that need attention.",
    fit: "For a business that already has a website but needs a better layout, a clearer presentation of its services or a more useful mobile experience. We start with what is there and agree on the changes the site actually needs.",
    deliverables: [
      {
        title: "A review of the current site",
        text: "I look at the page structure, readability, mobile layout and routes to contact or enquire. The review helps us decide what to keep and what to change.",
      },
      {
        title: "A cleaner design",
        text: "Clear type, sensible spacing and a consistent layout make the information easier to follow. The redesign should help customers understand the business and find the next step.",
      },
      {
        title: "Better mobile behaviour",
        text: "Navigation, images and page sections are reworked for smaller screens. Important details and controls should be easy to reach without awkward zooming or sideways scrolling.",
      },
      {
        title: "Loading and launch checks",
        text: "I review the assets and build for avoidable loading delays. When the work changes page addresses, we plan redirects so useful existing links have somewhere appropriate to go.",
      },
    ],
    process: [
      {
        title: "Share the current website",
        text: "Send the address and explain what is frustrating you or your customers. We identify the pages and functions the upgrade needs to cover.",
      },
      {
        title: "Agree on the changes",
        text: "We set a clear scope before work starts. The existing-site upgrade starts at R2,000 once-off; broader rebuilds or added functionality need their own agreed scope.",
      },
      {
        title: "Review and publish",
        text: "You review the reworked site. I check the mobile layout, links and key interactions, then we arrange the launch and confirm any hosting or ongoing support needs.",
      },
    ],
    faq: [
      {
        question: "Is an upgrade the same as a new website?",
        answer:
          "Not always. An upgrade may keep useful content and structure while improving the layout and mobile experience. If the site needs a complete rebuild, we discuss that before agreeing on the work.",
      },
      {
        question: "Does the once-off price include ongoing hosting?",
        answer:
          "The R2,000 upgrade is a once-off service. It is separate from the R499 monthly new-website plan, which includes domain, hosting and ongoing changes. We confirm any hosting or support requirements for an upgrade in advance.",
      },
      {
        question: "Can you keep my existing domain?",
        answer:
          "Usually, yes. We check the domain and hosting arrangements first. Access and any changes needed for launch are agreed with you before the site moves.",
      },
      {
        question: "What happens to existing Google links?",
        answer:
          "Useful page addresses should be kept where possible. If a URL needs to change, we plan a redirect to the relevant replacement. A redesign can still affect rankings, so preserving useful content and links is part of the review.",
      },
    ],
  },
  {
    slug: "custom-web-apps",
    name: "Custom web apps",
    title: "Custom Web App Development in South Africa",
    description:
      "Custom web app development for South African businesses: booking tools, client portals and dashboards. Start with a scoping call and a written project quote.",
    heading: "Web apps built around the way you work.",
    introduction:
      "Some jobs need more than a website. I design and build booking tools, portals, dashboards and small business systems, starting with the task you need to make easier.",
    fit: "For a business that needs customers or staff to do something online: make a booking, send information, manage records or follow a process. The right starting point is a clear problem and a small, useful scope.",
    deliverables: [
      {
        title: "A practical scope",
        text: "We work through who will use the app, what information it handles and what a completed task looks like. The first version should focus on the work that matters most.",
      },
      {
        title: "An interface for the task",
        text: "Forms, pages and navigation are designed around real actions. Customers and staff should understand what to do next, including when information is missing or something goes wrong.",
      },
      {
        title: "Design and development",
        text: "I build the agreed app and connect the pieces it needs. Account access, data storage and integrations are scoped to the project, rather than treated as a fixed package.",
      },
      {
        title: "Launch and refinement",
        text: "The app is set up on your domain and the agreed flows are checked before launch. We discuss changes as you use it, along with any ongoing hosting, service costs and support.",
      },
    ],
    process: [
      {
        title: "Describe the job",
        text: "Explain the task, who does it and where the current process gets difficult. Existing forms or a simple example can help, but a finished technical brief is not required.",
      },
      {
        title: "Agree on a written quote",
        text: "After a scoping call, I set out the features, responsibilities and price in writing. Data, integrations, hosting and ongoing work are discussed before the build.",
      },
      {
        title: "Build, try and improve",
        text: "We review the app against the agreed tasks and check the main user journeys. Feedback from using the app helps decide what to refine next.",
      },
    ],
    faq: [
      {
        question: "What kinds of web apps do you build?",
        answer:
          "Examples include booking tools, client portals, dashboards and small tools for collecting or managing information. The scope depends on the people, data and process involved.",
      },
      {
        question: "How much does a custom web app cost?",
        answer:
          "Web apps are quoted per project after a scoping call. The quote depends on the features, integrations and complexity. There is no fixed price that fits every app.",
      },
      {
        question: "Can an app connect to an existing website?",
        answer:
          "It may be possible. We review the existing site and the systems involved before agreeing on an integration. Access, third-party services and any additional costs form part of the scope.",
      },
      {
        question: "How are accounts and business data handled?",
        answer:
          "We discuss what data the app needs, who should have access and which services will hold it. Authentication, permissions, privacy requirements and ongoing responsibilities are agreed for the specific project.",
      },
    ],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}

export function servicePath(slug: ServiceSlug) {
  return `/products/${slug}`;
}
