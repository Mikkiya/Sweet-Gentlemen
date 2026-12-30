# Sweet Gentlemen — Website

Mobile-first Next.js site for Sweet Gentlemen, a dessert-cart catering business in Colombo, Sri
Lanka.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in RESEND_API_KEY etc. (see below)
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Production build (also run before deploying) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run format` | Prettier (with Tailwind class sorting) |
| `npm run test:e2e` | Playwright smoke tests (builds + starts the app first) |

## Environment variables

See `.env.example`. At minimum for local dev you can leave `RESEND_API_KEY` empty — the enquiry
form will log submissions to the server console instead of emailing them (see
`src/lib/email.ts`), so nothing is lost while you wire up Resend.

| Variable | Required for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, OG images — set to the real domain before launch |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp button + links |
| `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` | Emailing enquiry form submissions ([resend.com](https://resend.com)) |

## Project structure

- `src/content/*.ts` — all site copy, typed. Edit these files to change text/products/packages
  without touching components.
- `src/components/ui/` — design-system primitives (Button, Heading, Section, …).
- `src/components/layout/` — header, footer, mobile menu, WhatsApp button.
- `src/components/sections/` — page sections composed from `ui/` + `content/`.
- `src/app/` — routes (App Router). Each `page.tsx` composes `sections/` and sets its own
  metadata via `buildMetadata()`.

## Known placeholders — replace before launch

Flagged inline in the content files too (search for `PLACEHOLDER` / `DRAFT`):

- **Photography** — every image is a labelled striped placeholder (`ImagePlaceholder`). Replace
  with real photos via `next/image` once supplied; the `alt` text on each placeholder is the
  actual caption to use.
- **Logo** — rendered as styled text (`src/components/ui/Logo.tsx`) until the vector logo is
  supplied; the favicon (`src/app/favicon.ico`, `icon.png`, `apple-icon.png`) is the "S" cut from `logo.png`.
- **Founder story, team, testimonials, milestones** (`src/content/team.ts`,
  `src/content/testimonials.ts`) — invented in the original mockup; replaced here with neutral
  placeholders, not real content.
- **Package names & inclusions** (`src/content/packages.ts`) — drafted from the portfolio +
  mockup structure; confirm wording and inclusions with the client.
- **Domain, email, service areas** — currently placeholder values in `.env.example` and
  `src/content/site.ts`.

## Deployment

Designed for Vercel (image optimisation + edge OG images work out of the box). Any Node.js host
that supports the Next.js App Router will work; the enquiry form uses a Server Action, so static
export (`output: "export"`) is not compatible as-is.
