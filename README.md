# Prak Bunthoeun — Portfolio Website

A responsive, one-page developer portfolio built with Next.js App Router, React, TypeScript, and Tailwind CSS 4.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Main files

- `app/page.tsx` — homepage content and sections
- `app/globals.css` — visual design, layout, and responsive styles
- `app/layout.tsx` — page metadata and root layout

## Personalize before publishing

1. Review all job titles, dates, project descriptions, and technology lists in `app/page.tsx`.
2. Add your real GitHub and LinkedIn links when ready. They are intentionally not fabricated or shown as working links yet.
3. Add a professional headshot by placing it in `public/` and replacing the `PB` monogram in the hero profile card.
5. Review project descriptions carefully. Keep internal source code, screenshots, customer data, database structures, and confidential business information private.
6. Update the page title and social preview metadata in `app/layout.tsx` if needed.

## Technology notes

The site is intentionally frontend-only for its first release. It does not require a database or custom API. A backend can be added later if you need a contact form, project administration, or other dynamic features.
