# Guild Conveyancing

> **Mastery in Property Transfers** — an enterprise-grade marketing website for Guild Conveyancing,
> a fixed-fee conveyancing practice licensed across **South Australia** and **Victoria**.

Built with **Vite + React + TypeScript + Tailwind CSS**.

---

## Quick start

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build → dist/
npm run preview  # preview the production build locally
```

> Requires Node.js 18+ (built and tested on Node 24).

---

## Brand system

The look is driven entirely by design tokens in [`tailwind.config.js`](tailwind.config.js):

| Token        | Value      | Use                                  |
| ------------ | ---------- | ------------------------------------ |
| `navy` (800) | `#0a192f`  | Primary dark — logo, headers, footer |
| `rose` (500) | `#b76e79`  | Rose-gold accent — logo, CTAs        |
| `cream`      | `#faf8f5`  | Page background                      |

Fonts: **Cormorant Garamond** (headings) + **Montserrat** (body), loaded in
[`index.html`](index.html).

---

## Editing content

All site copy lives in two files — pages stay presentational, so you rarely touch JSX to
update text:

- [`src/data/site.ts`](src/data/site.ts) — company name, phone, email, hours, navigation, stats, credentials.
- [`src/data/content.ts`](src/data/content.ts) — services, process steps, values, "why Guild", testimonials, FAQs, resources, area (SA/VIC) details.

Adding a new service or FAQ to those arrays automatically updates the homepage, footer,
service templates, and FAQ filters.

---

## Project structure

```
public/              logo.png, hero images, _redirects (SPA fallback)
src/
  components/        Header, Footer, Layout, PageHero, CtaBand, QuoteForm, FaqAccordion
    ui/              Button, Section, SectionHeading, Container, Reveal, Logo, Icon, Seo
    sections/        Hero, ServicesGrid, WhyGuildSection, ProcessSection, Testimonials, AreasSection
  data/              site.ts, content.ts  ← edit copy here
  pages/             Home, About, WhyGuild, Process, Resources, Faq, Contact, Quote, Privacy, NotFound
    services/        ServicePage (template for the 5 service routes)
    areas/           AreaPage   (template for the SA & VIC routes)
  App.tsx            route table (17 routes)
```

## Routes

`/` · `/about` · `/why-guild` · `/our-process` · `/conveyancing/{buying-property,selling-property,contract-review,off-the-plan,property-transfers}` · `/areas/{south-australia,victoria}` · `/resources` · `/faq` · `/contact` · `/get-a-quote` · `/privacy-policy` · `*` (404)

---

## Deployment

Run `npm run build` and deploy the `dist/` folder to any static host.

This is a single-page app, so the host must rewrite unknown paths to `index.html`:

- **Netlify** — handled by [`public/_redirects`](public/_redirects).
- **Vercel** — handled by [`vercel.json`](vercel.json).
- **Other hosts** — configure a catch-all rewrite to `/index.html`.

> The quote/contact forms are front-end only (they show a success state). Wire the
> `handleSubmit` in [`src/components/QuoteForm.tsx`](src/components/QuoteForm.tsx) to your
> email service / CRM endpoint to receive submissions.
