# Watermelon

Production email uses the native Cloudflare `EMAIL` binding; no external email API key is required. See `CLOUDFLARE.md` for current production setup.

Production-ready rebuild of the Watermelon business website using Next.js App Router, TypeScript and Tailwind CSS v4.

## Stack

- Next.js 16 with App Router
- TypeScript
- Tailwind CSS v4
- Built with vinext and deployed to Cloudflare Workers

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Environment variables

Optional sender settings (the Cloudflare `EMAIL` binding sends the messages):

```bash
CONTACT_EMAIL=watermelon.web.build@gmail.com
CONTACT_FROM_EMAIL="Watermelon Web <hello@send.watermelon-web.com>"
```

| Variable | Purpose |
| --- | --- |
| `CONTACT_EMAIL` | Inbox that receives filled-out project briefs. Defaults to `watermelon.web.build@gmail.com`. |


## Deploy

Push to `main` to deploy through GitHub Actions. For manual deployment, run `npm run build:cloudflare` followed by `npm run deploy:cloudflare`.

## Easiest places to edit content

- Main site copy, section content and navigation: `data/site.ts`
- Global metadata and structured data: `app/layout.tsx`
- Project brief validation + fields: `lib/project-enquiry.ts`
- Email templates (owner + client): `lib/email/templates.ts`
- Project brief delivery: `app/api/contact/route.ts`
- Global design tokens and shared layout styling: `app/globals.css`

## Brand assets

The attached Watermelon logo variants live in:

- `public/watermelon-logo-dark.svg`
- `public/watermelon-logo-light.svg`
