# Yash Chaudhary — Portfolio

A static, motion-led portfolio for Yash Chaudhary, built with Vite, React, TypeScript, Tailwind CSS, GSAP/ScrollTrigger and Lenis.

The visual direction is a backend signal system: a near-black field, warm bone type, acid-green telemetry, self-hosted Instrument Serif display type, Geist interface type and code-native monitoring schematics. No stock imagery, no backend, no invented metrics.

## Run

```bash
npm install
npm run dev
```

This portfolio is self-contained in `yash-portfolio/`; run all commands from this directory. `vite.config.ts` explicitly limits dependency scanning and the production entry to this portfolio's `index.html`, so parent workspace projects cannot be pulled into the app.

Open the URL printed by Vite (normally `http://localhost:5173`).

## Check and build

```bash
npm run typecheck
npm run smoke
npm run build
npm run preview
```

Production output is written to `dist/`.

## Deploy

### Vercel

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Add `VITE_SITE_URL` under Project Settings → Environment Variables, then redeploy. It is a build-time value, so changing it does not affect the existing deployment until a new build runs.

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`

No runtime environment variables or server functions are required. An optional build-time `VITE_SITE_URL` controls the generated canonical and social URLs.

Before the public launch, replace the `SITE_URL` TODO in `vite.config.ts` or set `VITE_SITE_URL` in the deployment environment. The build injects absolute `og:url`, `og:image`, `twitter:image` and canonical URLs from that value.

## Edit content

All profile, link, project, experience and skill content lives in `src/lib/content.ts`. The resume download link has been removed by request.

## Assets

- Display type: Instrument Serif (self-hosted, OFL)
- Interface type: Geist (self-hosted, OFL)
- Texture: generated inline SVG grain
- Schematics: hand-built SVG, no bitmap project art
- OG image: `public/og-image.png` (source also kept in `public/og-image.svg`)

## Important source note

The design PDF referenced in the brief was not present in the workspace. The visual system uses the supplied heavy-animation brief and the existing `Heavy_Animation_Website_Instructions` bundle. The latest technical content, projects and CGPA come from `devXres.pdf`; Yash's identity, email, LinkedIn, LeetCode and experience are retained as requested. The full extraction and decisions are documented in `DESIGN-BRIEF.md`.
