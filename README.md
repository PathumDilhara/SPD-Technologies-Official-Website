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
- Direct WhatsApp (`https://wa.me/94764601499`) and Gmail-style email composer popup with file attachments via FormSubmit
- SEO metadata, Open Graph metadata, favicon generated from the SPD logo, `sitemap.xml`, and `robots.txt`
- Configured for commercial-compatible static hosting (Netlify Free via `netlify.toml`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Static Export

```bash
npm run lint
npx tsc --noEmit
npm run build
```

The static site is generated in the `out/` directory.

## Branch & Deployment Workflow

This repository uses two long-lived branches:

- **`main`** — production branch (automatically deployed by Netlify)
- **`development`** — active development branch

### Standard Workflow

1. Work on the `development` branch:
   ```bash
   git checkout development
   git pull origin development
   ```
2. Make changes, then validate before committing:
   ```bash
   npm run lint
   npx tsc --noEmit
   npm run build
   ```
3. Commit and push to `development`:
   ```bash
   git add .
   git commit -m "Describe your change"
   git push origin development
   ```
4. Open a **Pull Request** on GitHub from `development` into `main`.
5. Review and merge the PR into `main`.
6. Netlify automatically builds and deploys the updated `main` branch.

## Netlify Deployment Setup

The project includes [netlify.toml](netlify.toml) preconfigured for static export:

- **Hosting plan**: Netlify Free
- **Production branch**: `main`
- **Build command**: `npm run build`
- **Publish directory**: `out`

### First-Time Connection (Manual Step)

1. Sign in to [Netlify](https://app.netlify.com/) and click **Add new site** → **Import an existing project**.
2. Choose **GitHub** and select `PathumDilhara/SPD-Technologies-Official-Website`.
3. Confirm the detected settings:
   - Branch to deploy: `main`
   - Build command: `npm run build`
   - Publish directory: `out`
4. Click **Deploy site**.

> **FormSubmit note**: FormSubmit activates per origin. After deploying to your live Netlify domain, submit one test message via the email popup and click the **Activate Form** link sent to `spdtechnologies.support@gmail.com`.
