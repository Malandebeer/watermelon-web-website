# SEO content and maintenance

The 1 November 2026 release expands the existing service URLs, adds `/services`,
`/work` and two case studies, and connects them through ordinary HTML links.
The established design, prices, subscription ownership terms and enquiry flow
remain the source of truth. Pages use server components and readable HTML;
essential content does not depend on JavaScript or a scroll animation.

## Content evidence

- `data/site.ts`, `data/legal.ts`, `components/home/projects.ts` and the existing
  pricing and About pages establish the services, prices, terms, portfolio and
  studio location: Riversdale, Western Cape, South Africa.
- https://nieu-script.com — inspected 1 November 2026. The public site describes
  school and office supplies, books and Bibles, arts and craft, toys and gifts,
  printing and documents, boards and paper, school-list WhatsApp enquiries,
  printing enquiries, Mitchell Street visit details and opening hours.
- https://eloffprokureurs.com — inspected 1 November 2026. The public site identifies
  Melt Kloppers & Eloff Ingelyf in Riversdal/Hessequa, provides Afrikaans-led
  legal-service information, introduces the team, and gives office contact
  details, hours and frequently asked questions.
- Existing flat screenshots in `public/work/` illustrate the real projects.
  No new generated imagery is presented as client work.

Case studies describe observable content and implementation. They do not claim
measured increases in sales, enquiries, rankings, conversion or loading speed,
or quote client feedback. Do not add testimonials or results without evidence.
No private correspondence is used as factual website content.

## Where to maintain the content

- `data/services.ts`: service-specific metadata, scope, process and FAQs.
- `data/case-studies.ts`: case-study copy and related services.
- `components/home/projects.ts`: shared project names, live links and screenshots.
- `data/site.ts`: prices, business facts, homepage search metadata and the recorded
  date of the latest substantive SEO/content release.
- `app/sitemap.ts`: canonical, indexable pages and their modification dates.
  New case studies and service pages enter the sitemap from their data arrays.
  Keep the dated page list aligned with actual substantive changes. If pages
  next change on different dates, record separate dates for those pages instead
  of moving every entry forward. Do not use `new Date()` at build/request time.
  Utility/legal pages without an established exact update date omit `lastmod`.

## Search and structured data

Keep the existing `/products/…` URLs as the canonical service pages. Do not add
copies under `/services/…`; a future URL move needs permanent redirects and
updated internal links. The `/services` page is an index, not duplicate detail.

Schema describes the studio, services, offers, collections, project work and
visible breadcrumbs. Locality is public; do not invent a street address, office
opening hours, ratings, telephone number or Google Business Profile. The service
schema uses the base ZAR offers; currency-converted interfaces also disclose
their rand equivalent. Business FAQ answers are useful content, without a claim
to Google FAQ rich-result eligibility.

The robots file advertises the sitemap. Confirmation, checkout-success and
Canva helper pages retain their noindex directives and stay out of the sitemap.
Do not block noindex pages in robots.txt: crawlers need to read their directives.

## External steps

Google Search Console indexing reports, sitemap submission and URL inspection
require access to the verified domain property. A public HTTP 200 response and
indexable HTML establish crawl readiness, not Google index inclusion or ranking.
The release does not fabricate verification tokens or use the retired anonymous
sitemap ping endpoint. Do not claim that a deployment submits pages to Google.
Google Business Profile eligibility/verification and outreach for links or
reviews also require genuine business evidence and the relevant account access.
