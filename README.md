# South Georgia Roof Care — Website

Production website for **South Georgia Roof Care**, a locally owned roof
rejuvenation and roofing solutions company serving Southwest Georgia.

> **Repair. Rejuvenate. Protect.**

## Tech stack

- [Astro](https://astro.build) (static output) + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com) (via `@tailwindcss/vite`)
- [Lucide](https://lucide.dev) icons (`lucide-astro`)
- Self-hosted fonts: Barlow Condensed (display) + Manrope (body) via Fontsource
- Netlify hosting + Netlify Forms for lead collection
- `@astrojs/sitemap` for XML sitemaps

No CMS, auth, or database yet — the project is structured so Supabase/CRM
integrations can be added later without a rebuild (all business data is
centralized in `src/data/`).

## Local development

```bash
npm install
npm run dev        # dev server at http://localhost:4321
npm run check      # astro check (TypeScript + template diagnostics)
npm run build      # production build to dist/
npm run preview    # serve the production build locally
```

## Deploying to Netlify

1. Push this repository to GitHub.
2. In Netlify: **Add new site → Import an existing project** and pick the repo.
3. Netlify reads `netlify.toml` automatically — build command `npm run build`,
   publish directory `dist`, Node 22.
4. **Set the final domain:** once a production domain is chosen, add an
   environment variable `SITE_URL=https://yourdomain.com` in Netlify
   (Site settings → Environment variables) and redeploy. This updates
   canonical URLs, Open Graph URLs, structured data, and the sitemap.
   Also update the `Sitemap:` line in `public/robots.txt`.
5. **Forms:** the assessment form (`roof-assessment`) is detected by Netlify
   at deploy time from the static HTML. After the first deploy, configure
   email notifications under **Forms → Form notifications** so leads reach
   the business. (CRM integrations can be added later via Netlify functions
   or form webhooks without changing the form markup.)
6. Submissions redirect to `/thank-you` (noindex).

## Project structure

```
src/
  components/
    calculator/   CostCalculator.astro (interactive, config-driven)
    forms/        AssessmentForm.astro (Netlify Forms + validation + honeypot)
    layout/       Header, Footer, MobileContactBar
    sections/     Homepage/section compositions
    ui/           Buttons, accordion, before/after slider, research cards, etc.
  data/           ALL editable business content (see below)
  layouts/        BaseLayout.astro (SEO head, structured data, chrome)
  pages/          One .astro file per route
  styles/         global.css (brand tokens, design system)
```

### Editable configuration (`src/data/`)

| File | What it controls |
| --- | --- |
| `business.ts` | Company name, owner, phone, tagline, CTAs |
| `navigation.ts` | Header dropdowns and footer links |
| `services.ts` | Service descriptions + process steps |
| `faqs.ts` | All FAQ questions/answers |
| `research.ts` | Science-page lab reports, findings, video, references |
| `service-areas.ts` | Served cities/counties (**confirm before launch**) |
| `pricing.ts` | Calculator defaults (currently none — customer-entered) |

## ⚠️ Required before launch

Information and assets still needed from the business:

1. **Photography** — see the full shot list in
   [`src/assets/images/README.md`](src/assets/images/README.md). Highest
   priority: homepage hero photo, Tommy's portrait, and the service vehicle.
2. **Confirm the treatment product** used (e.g., whether it is Apex 1132 or
   another rejuvenator). Until confirmed, the site intentionally makes **no**
   product, warranty, lifespan-extension, or percentage-savings claims.
3. **Verified pricing** — add per-square-foot defaults to
   `src/data/pricing.ts` when available; the calculator will pre-fill them.
4. **Confirm service areas** in `src/data/service-areas.ts`.
5. **Real before/after project photos** — swap into
   `BeforeAfterSection.astro`; the current graphics are labeled illustrative.
6. **Final production domain** — set `SITE_URL` env var + update robots.txt.
7. **Business address / email** — intentionally not published; add to
   `src/data/business.ts`, the footer, and LocalBusiness structured data
   only once the business confirms what should be public.
8. **Privacy policy review** — have the owner (or counsel) review
   `/privacy` and confirm the effective date.
9. **Production logo artwork** — the current mark is a placeholder built to
   the brand spec; drop final files in `src/assets/logos/` and update
   `src/components/ui/Logo.astro` and `public/favicon.svg`.
10. **Netlify form notifications** — point lead emails at the right inbox.

## Content accuracy guardrails

- Science-page findings are cited directly from the PRI Asphalt Technologies
  laboratory reports (2020 / 2021 / 2024) linked on the page — do not add
  claims that can't be traced to a source document.
- No Roof Maxx affiliation is claimed; their site is referenced only as a
  market example.
- Laboratory results are presented as lab results, not real-world guarantees.
- No testimonials, reviews, certifications, or statistics are fabricated.
