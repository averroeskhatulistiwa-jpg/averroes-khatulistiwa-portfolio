# Design Handoff — Averroes Khatulistiwa Portfolio

This document hands the project to the UI/UX design pass ("claude design"). The **content and structure are final**; the goal of the design pass is to make the site more attractive, colorful, and modern while staying **professional** (audience: people at tech companies and creative agencies).

## Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v3 (theme tokens in `tailwind.config.js`)
- Framer Motion (animation), Lenis (smooth scroll), Lucide React (icons), React Router v7 (routing)
- Bilingual EN/ID via a React Context (`src/i18n`), default **EN**

## Visual language (monochrome redesign, Nov 2026)
- **Colour:** monochrome only (`paper` #F7F6F3, `ink` #0B0B0B, greys). Colour comes only from the hero cut-out photo and project photos. The About page is fully black & white.
- **Type (self-hosted in `public/fonts`, `src/styles/fonts.css`):** Poppins Bold 700 for every heading (the weight is forced in `src/index.css`, so `font-medium` on a heading has no effect; italic headings use the real Bold Italic face), Inter for UI, IBM Plex Mono for eyebrows, Montserrat for long-form text (`.article`), Caveat for the "hey, i'm" greeting.
- **Hero:** `public/images/averroes-hero-cutout.webp` (background removed). The silver letters are the same name masked to the cut-out, so replace the photo with another transparent WebP of similar framing.
- **Motion:** shared ease `src/lib/motion.ts`; primitives in `src/components/motion/*`. Everything respects `prefers-reduced-motion`.

## Where things live
| Concern | Location | May the design pass change it? |
|---|---|---|
| **Content / facts** (roles, periods, descriptions) | `src/data/experience.ts`, `src/data/projects.ts`, `src/data/profile.ts` | ❌ Don't change meaning. Restyling how it's displayed is fine. |
| **UI text / labels** (both languages) | `src/i18n/en.ts`, `src/i18n/id.ts`, `src/i18n/types.ts` | ⚠️ Wording tweaks OK; keep keys in sync across EN/ID and `types.ts`. |
| **Design tokens** (colors, fonts) | `tailwind.config.js`, `src/index.css` | ✅ Free to redesign. |
| **Layout / motion / styling** | `src/components/*`, `src/pages/*` | ✅ Free to redesign (keep data wiring intact). |

> **Separation of concerns:** components read content from `src/data/*` and labels from `useLanguage()` / `t`. Restyle freely, but keep these data bindings so nothing breaks.

## Hard constraints — must survive any redesign
1. **No fabrication.** Don't invent titles, achievements, dates, or links. Only what's already in `src/data`.
2. **GIE PWA status** must stay visible and read exactly `Proposal Submitted — Not Realized` (it's an honest "not realized" case, intentionally).
3. **Skill tags & status labels stay in English** in both languages (they're plain strings in the data, not translated).
4. **Bilingual must keep working** — every visible string goes through `t` / `LocalizedText`; test both EN and ID after redesign.
5. **Contact channels:** Email, Instagram `@averroes_kh` and WhatsApp `+62 878-7359-0762` (opens `wa.me/6287873590762`, added at Averroes's request on 29 Nov 2026). LinkedIn is intentionally disabled (`src/data/profile.ts` → `contactChannels`; every contact surface reads from it).
6. **Section order:** Home → About → Experience → Skills → Projects → Contact.
7. **Keep functional:** project galleries (`public/images/gallery/*`), YouTube embeds, external links, and the **Google Drive** buttons (`driveUrl` on projects and sub-projects). Open external links in a new tab.
8. **No sensitive files** exposed (internal org docs, certificates, IDs).

## Content shape (for reference)
- **Experience** = 7 entries, newest first, each with `type` badge (`Business` / `Organization` / `Internship`), `period`, `positions`, `responsibilities`, `skills`.
- **Projects** = 5 entries in order: WA-Tech Imtion → IPM → GIE PWA → GIS UIN → Amphibi Studio.
  - A project can have: `gallery`, `videos`, `links`, `driveUrl`, and `subProjects` (WA-Tech has 8 sub-works, each with `roles` + `driveUrl`).

## Before you call it done
```bash
npm run build      # must stay green (tsc + vite, 0 errors)
npm run dev        # check: EN↔ID toggle, Experience (7), Projects (5), a project detail page (gallery + Works + Drive button)
```

Deploy = push to `main` (Vercel auto-deploys). `vercel.json` handles SPA routing — keep it.
