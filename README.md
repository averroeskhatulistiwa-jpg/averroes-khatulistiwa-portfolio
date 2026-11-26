# Averroes Khatulistiwa — Portfolio

Personal portfolio of **Averroes Khatulistiwa** — a business, investment, and technology enthusiast.
Bilingual (English / Bahasa Indonesia), multi-page, and fully responsive.

🔗 **Live:** https://averroes-khatulistiwa-portfolio.vercel.app

## Tech stack

- **React 19** + **TypeScript**
- **Vite** (build tooling)
- **Tailwind CSS** (styling)
- **Framer Motion** (animations)
- **React Router** (multi-page routing)
- **Lucide React** (icons)

## Sections

- **Home** — hero + overview of focus areas
- **About** — background and story
- **Experience** — organizational roles and internships (Amphibi Studio, GIS UIN Sunan Gunung Djati)
- **Skills & Interests**
- **Projects** — detailed case pages, including embedded videos and external links
- **Contact** — email

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Deployment

Deployed on **Vercel**. `vercel.json` provides an SPA fallback so client-side routes
(e.g. `/about`, `/project/...`) resolve correctly on refresh and direct links.
Pushing to the `main` branch triggers an automatic production deployment.
