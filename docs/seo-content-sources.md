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
visible breadcrumbs. One `LocalBusiness` entity (an `Organization` subtype)
represents Watermelon Web and links it to the `WebSite` and its services. The
studio has confirmed Riversdale as its public locality, with no exact public
address. Keep the address out of the website and markup. Add a telephone or Maps
link only if it matches the public Business Profile. A locality without a
physical address does not meet Google's address requirement for LocalBusiness
rich results. The service schema uses the base ZAR offers; currency-converted
interfaces also disclose their rand equivalent.

The robots file advertises the sitemap. Confirmation, checkout-success and
Canva helper pages retain their noindex directives and stay out of the sitemap.
Do not block noindex pages in robots.txt: crawlers need to read their directives.

## Google Search Console

1. Open [Search Console](https://search.google.com/search-console) and select the
   `watermelon-web.com` Domain property. If it doesn't exist, add it and publish
   the Google-provided TXT record at the domain root in Cloudflare DNS, then
   click **Verify**. Keep the record in place. If using the
   `https://www.watermelon-web.com/` URL-prefix property, an HTML file at the
   site root or a verification meta tag are also supported. See
   [Google's verification instructions](https://support.google.com/webmasters/answer/9008080).
2. Open [Sitemaps](https://support.google.com/webmasters/answer/7451001), submit
   `https://www.watermelon-web.com/sitemap.xml` and check for **Success**. Enter
   `sitemap.xml` if Search Console supplies the URL prefix for you.
3. In [URL Inspection](https://support.google.com/webmasters/answer/12482179), test
   the live homepage, `/services` and any priority service URLs. Confirm the
   fetch succeeds and indexing is allowed. Request indexing for new or changed
   priority pages, then monitor the **Page indexing** report and Google-selected
   canonical. A successful crawl test or sitemap submission does not guarantee
   indexing or ranking.

In Google Business Profile, confirm its website points to
`https://www.watermelon-web.com/` and check the business name and public locality
against the About page. Keep a private address hidden. If a public Maps share
URL becomes available, add it to the About page and to the business `sameAs`
array in `data/structured-data.ts`.
