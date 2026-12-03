# GDACTECH — Arsene Demenou's portfolio

Bilingual (French / English) portfolio of **Arsene Demenou**, Fullstack developer and Odoo specialist based in Douala, Cameroon.

**Live site:** [gdac.dev](https://gdac.dev) (French) · [gdac.dev/en](https://gdac.dev/en) (English)

## Features

- **Two languages, two URLs.** French at `/`, English at `/en`. Both are rendered on the server, so search engines index each language. Visitors with an English browser are sent to `/en`, and the language switch remembers their choice.
- **Project case studies.** Each project opens a detailed case study: challenge, solution, features, screenshot gallery and measured results.
- **"Ask about Arsene" AI assistant.** A chat widget that answers visitors' questions from the portfolio's own content, using Google Gemini 2.5 Flash. Answers are streamed and rate-limited, and the API key stays on the server.
- **Contact form with branded emails.** Arsene receives the message in the visitor's language. The visitor receives a confirmation email in their language. Includes validation, a honeypot field and rate limiting.
- **Light and dark themes**, applied before the first paint (no flash).
- **SEO.** Per-language title, description, canonical URL and `hreflang` links, Open Graph tags, JSON-LD `Person` data, sitemap and robots.txt.
- **Privacy-friendly analytics.** Vercel Web Analytics and Speed Insights, without cookies.
- **Security headers.** HSTS, `nosniff`, `X-Frame-Options`, Referrer-Policy and Permissions-Policy.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (Pages Router, Turbopack), React 19, TypeScript |
| Styling | Tailwind CSS 3, `next/font` (Poppins, Inter) |
| Animation | AOS, tsParticles, react-type-animation |
| AI assistant | Google Gemini 2.5 Flash (REST, streamed) |
| Email | Nodemailer over Gmail SMTP |
| Images | `next/image` with AVIF/WebP, Sharp |
| Hosting | Vercel (Analytics, Speed Insights) |
| Quality | ESLint 9 (`eslint-config-next`), TypeScript strict checks |

## Getting started

Requirements: **Node.js 24**.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

### Environment variables

| Variable | Used by | Notes |
| --- | --- | --- |
| `SMTP_USER` | Contact form | Gmail address that sends the emails |
| `SMTP_PASS` | Contact form | A Gmail [App Password](https://myaccount.google.com/apppasswords), not the account password |
| `GEMINI_API_KEY` | AI assistant | From [Google AI Studio](https://aistudio.google.com/apikey) |

Without these, the site still runs. The contact form returns an error, and the assistant shows an "unavailable" message.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (stop `npm run dev` first: both use `.next/`) |
| `npm start` | Serves the production build |
| `npm run lint` | ESLint over the whole project |
| `npx tsc --noEmit` | Type check |

## Project structure

```
Components/        UI sections (Hero, About, Services, Skills, Projects, …) and widgets
context/           Language (URL-based) and theme providers
data/              Structured content: projects media, skills, testimonials, site URL
hooks/             Shared hooks (useMediaQuery)
lib/               Server-side helpers: AI assistant prompt, contact email templates
locales/           All page text: en.json and fr.json
pages/             index page, _app, _document
pages/api/         chat.ts (AI assistant), contact.js (contact form)
public/            Images, CVs (public/docs), robots.txt, sitemap.xml
styles/            Global CSS and theme colour variables
```

## Editing content

Most changes don't require touching components.

- **Text** (both languages): `locales/en.json` and `locales/fr.json`. Keep the two files in the same structure.
- **Projects / case studies**: add an entry under `projects.items` in both locale files: `slug`, `title`, `dateRange`, `tech`, `description`, `link`, `role`, `challenge`, `solution`, `features`. Optionally add `results`, `note` and `linkLabel`. Then add its screenshots in `data/projects.ts` under the same `slug`.
- **Skills**: `data/skills.ts`. Each skill has a group and a level (`expert`, `advanced` or `familiar`). Logos are mapped in `Components/TechnicalSkills.tsx`.
- **Testimonials**: `data/testimonials.ts`.
- **CVs**: `public/docs/` (one French, one English, linked from `Components/Hero.tsx`).

The AI assistant reads the same locale and data files, so it stays up to date automatically.

## Deployment

The site deploys to Vercel automatically on every push to `main`.

- `gdac.dev` is the only public domain. The old `gdac.vercel.app` address redirects there permanently, keeping the `/en` prefix.
- Set the environment variables above in **Vercel → Project → Settings → Environment Variables**, then redeploy.
- Turn on **Analytics** and **Speed Insights** in the Vercel project for the data to appear.

## Author

**Arsene Demenou** · [LinkedIn](https://www.linkedin.com/in/arsene-demenou/) · [GitHub](https://github.com/gdac-dev) · [gdac.dev](https://gdac.dev)

© GDACTECH. All rights reserved.
