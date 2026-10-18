# Watermelon

Production-ready rebuild of the Watermelon business website using Next.js App Router, TypeScript and Tailwind CSS v4.

## Stack

- Next.js 16 with App Router
- TypeScript
- Tailwind CSS v4
- Resend for project-brief email delivery (owner notification + client confirmation)
- Vercel-friendly output and metadata setup

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Environment variables

Create a `.env.local` file for project-brief email delivery:

```bash
RESEND_API_KEY=re_xxxxx
CONTACT_EMAIL=watermelon.web.build@gmail.com
CONTACT_FROM_EMAIL="Watermelon Web <hello@send.watermelon-web.com>"
```

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Required in production. Sends the owner brief + client confirmation via Resend batch. |
| `CONTACT_EMAIL` | Inbox that receives filled-out project briefs. Defaults to `watermelon.web.build@gmail.com`. |
| `CONTACT_FROM_EMAIL` | Verified Resend `from` address. Sandbox `onboarding@resend.dev` only delivers to your Resend account email — verify your domain for real client mail. |

Without `RESEND_API_KEY` in development, the form still validates and returns success so you can test the UI. The enquiry is logged server-side instead of emailed. In production, missing config returns a clear failure.

## Deploy

This project is ready for Vercel:

1. Push the repo to GitHub.
2. Import it into Vercel.
3. Add the environment variables above.
4. Deploy.
5. Verify a domain in Resend and set `CONTACT_FROM_EMAIL` to an address on that domain.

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
