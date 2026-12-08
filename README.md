# Watermelon Web — studio site

<p align="center">
  <a href="https://www.watermelon-web.com">
    <img src="public/og-v2.png" alt="Watermelon Web — Make your business hard to scroll past." width="720" />
  </a>
</p>

**Live:** [watermelon-web.com](https://www.watermelon-web.com) · **X:** [@m_d_br](https://x.com/m_d_br)

Production website for **Watermelon Web**, an independent web design and development studio in Riversdale, South Africa. The site covers services, pricing, portfolio and case studies, legal pages, and a project brief flow with email confirmations.

**Built with [Grok Build](https://grok.com/build)** — the coding agent in Cursor — for ongoing design, implementation, and deployment work on this codebase.

## Highlights

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4
- Project brief form with validation, honeypot, and rate limits
- Transactional email via Cloudflare `EMAIL` binding (owner + client receipts)
- GSAP motion, edge image caching, SEO metadata and JSON-LD
- Deployed to **Cloudflare Workers** via GitHub Actions on push to `main`

## Run locally

```bash
npm ci
npm run dev
```

Open the URL printed in the terminal (Vite typically uses `http://localhost:5173`).

## Deploy

- **Automatic:** merge to `main` → [Cloudflare production workflow](.github/workflows/cloudflare.yml)
- **Manual:** `npm run build:cloudflare` then `npm run deploy:cloudflare`

See [CLOUDFLARE.md](./CLOUDFLARE.md) for hosting notes.

## Configuration

Local optional variables are documented in `.env.example`. Production secrets and bindings are configured on the Cloudflare Worker, not committed here.

| Variable | Purpose |
| --- | --- |
| `CONTACT_EMAIL` | Inbox for project briefs (default: `malan@watermelon-web.com`) |
| `CONTACT_FROM_EMAIL` | Sender used with the `EMAIL` binding |

## Where to edit content

| Area | Location |
| --- | --- |
| Site copy, nav, CTAs | `data/site.ts` |
| Case studies | `data/case-studies.ts` |
| Global metadata | `app/layout.tsx` |
| Brief fields / validation | `lib/project-enquiry.ts` |
| Email copy | `lib/email/templates.ts` |

## Email signature assets

Gmail signature HTML and hosted images are generated under `email-signature/` with:

```bash
node email-signature/build.mjs
```

## Grok for Builders

Reviewers: see [BUILDERS.md](./BUILDERS.md) for what was built with Grok Build, the applicant X handle (**@m_d_br**), and suggested links for the application form.

## Repository

Public portfolio source for the live studio site. Reuse of code or assets is not granted by default — contact [malan@watermelon-web.com](mailto:malan@watermelon-web.com) if you have questions.