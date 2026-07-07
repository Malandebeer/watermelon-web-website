# Watermelon

Production-ready rebuild of the Watermelon business website using Next.js App Router, TypeScript and Tailwind CSS v4.

## Stack

- Next.js 16 with App Router
- TypeScript
- Tailwind CSS v4
- Route handler for contact form submissions
- Vercel-friendly output and metadata setup

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Environment variables

Create a `.env.local` file for direct form delivery:

```bash
NEXT_PUBLIC_FILLOUT_URL=https://watermelonweb.fillout.com/t/6wJL5xuFrjus
CONTACT_EMAIL=your@email.com
RESEND_API_KEY=re_xxxxx
CONTACT_FROM_EMAIL="Watermelon <onboarding@resend.dev>"
```

`NEXT_PUBLIC_FILLOUT_URL` powers the "Start a project" buttons. If it is not set, those buttons use the default Watermelon Fillout form.
The site appends `redirect_url=https://www.watermelon-web.com/project-submitted` to that Fillout link. In Fillout, set the form's Ending page type to Redirect and use that `redirect_url` value so respondents are sent back to the site after submitting.

If these are not set, the contact form still validates and returns a non-failing response, which makes local UI testing easy. The enquiry is logged server-side instead of being emailed.

## Deploy

This project is ready for Vercel:

1. Push the repo to GitHub.
2. Import it into Vercel.
3. Add the environment variables above.
4. Deploy.

## Easiest places to edit content

- Main site copy, section content and navigation: `data/site.ts`
- Global metadata and structured data: `app/layout.tsx`
- Contact form delivery logic: `app/api/contact/route.ts`
- Global design tokens and shared layout styling: `app/globals.css`

## Brand assets

The attached Watermelon logo variants live in:

- `public/watermelon-logo-dark.svg`
- `public/watermelon-logo-light.svg`
