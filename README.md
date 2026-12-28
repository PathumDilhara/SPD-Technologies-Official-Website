# SPD Technologies Official Website

Official static frontend website for **SPD Technologies** — *Building Secure. Delivering Smart. Engineering Reliable.*

## Tech Stack

- **Next.js** (App Router with `output: 'export'`)
- **TypeScript**
- **Tailwind CSS v4**
- **Lucide React** icons

## Features

- Pure static export (`out/` directory) with no backend, database, API routes, or server actions
- Responsive multi-page layout: Home, About, Services, Technologies, Contact, and custom 404
- Direct WhatsApp (`https://wa.me/94764601499`) and email (`mailto:spdtechnologies.support@gmail.com`) contact links
- SEO metadata, Open Graph metadata, favicon generated from the SPD logo, `sitemap.xml`, and `robots.txt`
- Configured for commercial-compatible static hosting (e.g., Netlify Free via `netlify.toml`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Static Export

```bash
npm run lint
npm run build
```

The static site is generated in the `out/` directory.
