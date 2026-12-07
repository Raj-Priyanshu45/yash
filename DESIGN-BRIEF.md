# Yash Chaudhary — Portfolio Design Brief

## Source note

The brief references an attached design PDF. No Yash-specific design PDF could be found in the workspace, in `/home/devxraj/Java/Portfolio`, or in the surrounding folders. `/home/devxraj/Java/Portfolio` contains a separate Priyanshu Raj portfolio.

The latest technical content source is `devXres.pdf` (the October 2026 one-page version). Yash Chaudhary's name, email, LinkedIn, LeetCode and existing experience entries are retained by instruction. The GitHub profile and Spring Boot stack come from `devXres.pdf`; the resume-download UI has been removed. The visual source remains the supplied heavy-animation brief plus the `Heavy_Animation_Website_Instructions` bundle.

---

## 1. Creative direction

**Thesis:** a backend engineering portfolio presented as a live signal system, not a developer card deck.

The page borrows the visual grammar of monitoring consoles and technical print: a near-black field, warm paper-white type, acid-green signal colour, hard hairline rules, compact mono labels, oversized editorial serif names and hand-built schematics for the project work.

The signature moment is the hero: Yash Chaudhary's name is treated as a full-width typographic object. A pointer-driven read-head crosses the hero, a signal trace runs behind the name, and the hero pins and splits away on scroll rather than simply leaving the viewport.

---

## 2. Colour palette

| Token | Hex | Use |
| --- | --- | --- |
| `--ink` | `#0A0B09` | Primary background |
| `--ink-2` | `#10130E` | Diagram and preview panels |
| `--surface` | `#151811` | Raised technical surfaces |
| `--surface-2` | `#1C2118` | Secondary surface |
| `--bone` | `#EEE9DC` | Primary text |
| `--bone-2` | `#E1DBCA` | Softer editorial text |
| `--muted` | `#A6A997` | Secondary text |
| `--muted-2` | `#82877A` | Micro-labels, metadata |
| `--line` | `#2C3127` | Hairlines and dividers |
| `--line-2` | `#3B4234` | Stronger rules |
| `--acid` | `#C8F169` | Signal accent |
| `--acid-2` | `#A6D64B` | Accent hover / darker acid |
| `--alert` | `#FF7058` | Reserved alert state |
| `--white` | `#F8F5EB` | Maximum contrast text |

The light editorial break uses `--bone` as its background with ink text and a darker acid-green `#4F6523` for small accent text, keeping AA contrast on the light field.

**No purple/indigo gradients, no glass panels, no blurred colour blobs.**

---

## 3. Typography

### Families

- **Display:** Instrument Serif, 400, normal + italic. Self-hosted `.ttf`.
- **Interface:** Geist, 400 / 500 / 600. Self-hosted `.woff2`.
- **Technical labels:** system monospace stack (`ui-monospace`, `SFMono-Regular`, `Cascadia Code`, `Liberation Mono`, `monospace`).

### Type scale

| Role | Size | Details |
| --- | --- | --- |
| Hero name | `clamp(4.7rem, 16.3vw, 18rem)` desktop; `clamp(3.25rem, 16.5vw, 8rem)` mobile | line-height `0.70–0.73`, tracking `-0.062em` |
| Hero mobile first line | `1.26em` of hero size | creates the YASH / CHAUDHARY scale contrast |
| Section title | `clamp(2.5rem, 6.7vw, 7rem)` | line-height `0.86`, tracking `-0.045em` |
| About pull quote | `clamp(2.5rem, 5.4vw, 6.7rem)` | line-height `0.92` |
| Education name | `clamp(3rem, 7.2vw, 7.8rem)` | line-height `0.86` |
| Contact statement | `clamp(2.9rem, 10.4vw, 13rem)` | line-height `0.76`, tracking `-0.06em` |
| Display numbers | `clamp(3.4rem, 7vw, 7.4rem)` | signals and metrics |
| Body | `0.83–1.1rem` | line-height `1.7` |
| Micro labels | `0.52–0.68rem` | tracking `0.06–0.14em`, uppercase |

Display type is intentionally allowed to become a layout object. Body copy stays compact, technical and readable.

---

## 4. Spacing, grid and shape

- Base spacing unit: **8px**.
- Page max width: **1760px**.
- Horizontal gutter: `clamp(1.25rem, 4.5vw, 5.5rem)`.
- Section padding: `clamp(5.75rem, 12vw, 11rem)` vertical.
- Desktop grid: **12 columns**; the hero draws the 12-column field as a background line grid.
- Editorial layouts use asymmetric ratios: `0.75fr / 2.25fr` section heads, `1.55fr / 0.75fr` about grid, `0.92fr / 1.08fr` project explorer.
- Radius: **0px** everywhere. Hard edges, hairlines, no rounded card system.
- Buttons: square, bordered, mono-labelled, minimum 46px height.

---

## 5. Section order and layout

### 00 — Preloader
Full-screen ink overlay. Brand line, a 000–100 counter, progress rule and a skip control. Two bands split vertically to hand off to the hero. Maximum runtime is about 1.4 seconds; a 2.6-second hard fallback exists.

### 01 — Hero
Full viewport. 12-column grid. Top metadata row. Oversized two-line name: `YASH` left, `CHAUDHARY` right on desktop; left-aligned and scale-differentiated on mobile. A live status panel sits in the unused upper-right field. Pointer-driven horizontal read-head. Signal trace behind the name. Bottom editorial copy, two CTAs, study metadata and a scroll cue.

### Marquee
Acid-green band, slightly rotated, running Spring Boot / Java 21 / WebSocket/STOMP / Spring Security / MongoDB / Redis / Keycloak / Docker / observability. CSS transform loop; pauses on hover; static in reduced motion.

### 02 — Profile / About
Section label, oversized pull quote and two-column body copy. Right-side definition list for location, study, CGPA, focus and club involvement. A four-node signal path diagram runs below: request → identity → route → observe.

### 03 — Experience
Editorial rows with period, organisation, role/context, summary and notes. Hover surface is a horizontal wipe. Rows reveal with a directional motion rather than a generic fade-up.

### 04 — Selected builds
Not a card grid. A large editorial index list on the left and a sticky technical preview panel on the right. Hover/focus changes the active preview; the preview includes a project-specific SVG schematic, summary, details and stack. On mobile the preview becomes an accordion-style expansion under each row.

Projects: ChatCom, ShopNetic, Distributed API Gateway.

### 05 — Operating stack
The one light section. Bone background, ink text, 12-column guide lines and a typographic ledger. Categories are Languages, Spring, Data, Security, Delivery, Practice. No logos, no icon row, no progress bars.

### 06 — Education
Siddaganga Institute of Technology, B.E. Information Science and Engineering, 2024–Present. A large `8.84` CGPA object anchors the composition.

### 07 — Recorded signals
Four evidence cards drawn from the supplied resume material: 400+ students reached, 5+ technical events, 3+ management events, 8.84 CGPA. No invented testimonials, clients or metrics.

### 08 — Contact
Large closing statement, oversized email link, copy control, LinkedIn, LeetCode and GitHub. The resume PDF link has been removed. Footer includes location and a live IST clock.

---

## 6. Motion system

### Hero sequence
1. Preloader counter and split-band exit.
2. Name lines rise through overflow masks.
3. Status panel unmasks.
4. Signal trace and support copy arrive.
5. Pointer movement drives a horizontal read-head and numeric readout.
6. Primary CTA has a subtle magnetic response on fine pointers.
7. On desktop the hero pins for about 68% of a viewport, the two name lines split in opposite directions and the status/read-head/footer fade away.
8. On mobile the hero does not pin; the name lifts and dims with scroll.

### Section motion
- Line-mask reveals for display headings.
- Batch row reveals for ledger/list rows.
- SVG line drawing for the signal path and hero trace.
- Scale reveal for the CGPA object.
- Hover-driven preview changes and schematic fade/scale for the project explorer.
- CSS marquee loop, paused on hover.
- Contact statement line masks and email underline expansion.

### Motion rules
- One owner per property. GSAP owns scroll and hero transforms; CSS owns hover, marquee and atmospheric states.
- Lenis is wired to `ScrollTrigger.update` and the GSAP ticker.
- All timelines/contexts/listeners are cleaned up on unmount.
- Routine motion uses transform/opacity. Masks, stroke drawing and a small number of clip reveals are used deliberately for the hero/editorial language.
- `prefers-reduced-motion: reduce` removes Lenis, GSAP reveals, the preloader animation, cursor replacement, marquee movement and decorative loops. Content remains fully visible and usable.

---

## 7. Imagery and texture

- No photography, no stock art, no 3D decoration.
- Project visuals are hand-built SVG schematics: real-time message flow, multi-role commerce model and resilient gateway path.
- Fixed inline SVG grain at low opacity gives the dark field a printed, non-plastic texture.
- Hairline grids and tick marks provide structure without card shadows or glass effects.
- The only gradient is a bottom fade from transparent to ink at the hero edge to seat the hero in the page. It is not a colour blob.

---

## 8. Hero concept options considered

### Option A — "Status page"
The hero behaves like a quiet uptime console: name as a giant field, a read-head crossing the page, a status panel and a signal trace. Picked.

Why: the status-page shell fits a Spring Boot portfolio built around live services, authentication boundaries, routed APIs and observability. It gives the site a coherent interaction language without adding decoration.

### Option B — "Broker grid"
The name is plotted across a message-broker grid, with rooms and delivery states forming the letterforms.

Rejected: it pushed the whole portfolio toward one project and made the typography harder to read at mobile sizes.

### Option C — "Gateway stack"
The name is assembled from layered route, auth and circuit-breaker panels.

Rejected: it over-weighted the gateway project and lost the broader backend-engineering identity.

---

## 9. Ambiguities and decisions

| Missing / ambiguous | Decision |
| --- | --- |
| Design PDF not present | Built from the supplied brief and the heavy-animation instruction bundle; documented the replacement system here. |
| `[CONTENT]` block was empty | Used `devXres.pdf` for technical content while retaining Yash's name, email, LinkedIn, LeetCode and experience by instruction. |
| GitHub URL | Uses `https://github.com/Raj-Priyanshu45` from `devXres.pdf`. |
| Project URLs | ChatCom links to its supplied live demo; other projects use a truthful `mailto:` walkthrough request. |
| Resume button | Removed from the hero, mobile menu and contact links by instruction. |
| No certifications in resume | Replaced a certifications list with a truthful “Recorded signals” section using resume facts. |
| No headshot / project imagery | Used code-native schematics and typography; no placeholder portraits or stock images. |
| No explicit tagline | Wrote “Quiet infrastructure for noisy problems.” to match the systems/observability thesis. |
| No explicit design tokens | Defined the ink/bone/acid system and hard-edged technical-print scale in CSS variables and Tailwind config. |

---

## 10. File structure

```text
.
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── DESIGN-BRIEF.md
├── README.md
├── public/
│   ├── apple-touch-icon.png
│   ├── favicon.svg
│   ├── og-image.png
│   ├── og-image.svg
│   ├── robots.txt
│   └── fonts/
│       ├── geist-medium.woff2
│       ├── geist-regular.woff2
│       ├── geist-semibold.woff2
│       ├── instrument-serif-italic.ttf
│       └── instrument-serif-regular.ttf
├── scripts/
│   └── ssr-smoke.mjs
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── vite-env.d.ts
    ├── components/
    │   ├── About.tsx
    │   ├── Contact.tsx
    │   ├── Cursor.tsx
    │   ├── Education.tsx
    │   ├── Experience.tsx
    │   ├── Grain.tsx
    │   ├── Hero.tsx
    │   ├── Icons.tsx
    │   ├── Marquee.tsx
    │   ├── Nav.tsx
    │   ├── Preloader.tsx
    │   ├── Projects.tsx
    │   ├── Schematics.tsx
    │   ├── SectionLabel.tsx
    │   ├── Signals.tsx
    │   └── Skills.tsx
    ├── hooks/
    │   ├── useIsomorphicLayoutEffect.ts
    │   ├── useLenis.ts
    │   └── useReducedMotion.ts
    ├── lib/
    │   ├── content.ts
    │   └── motion.ts
    └── styles/
        └── global.css
```

---

## 11. Anti-slop review

- No purple-to-blue or indigo gradients.
- No glassmorphism, blurry blobs or floating rounded cards.
- No default Inter/Poppins; Instrument Serif + Geist + mono.
- No emoji iconography, sparkle icons or generic icon rows.
- No “Hi, I’m Yash 👋” or “passionate developer” copy.
- No all-centred layouts; the page is built on asymmetric editorial grids.
- No repeated rounded-2xl shadow cards.
- No skill progress bars, percentage rings or fake proficiency scores.
- No invented clients, testimonials, stats or links.
- Motion is hierarchical: one hero sequence, one pinned exit, one moving marquee, one interactive project explorer, quiet reveals elsewhere.
- Every content claim comes from the supplied resume material or a documented design decision.

---

## 12. Verification and known limits

- `tsc --noEmit`: passes.
- `vite build`: passes.
- SSR render smoke test: passes; content and internal anchor IDs are present.
- Visual browser capture could not be completed in this sandbox because Chromium/Firefox/WebKit are blocked by the container’s sandbox syscall policy. The composed layout, responsive rules, overflow guards, font metrics and contrast ratios were reviewed statically. Run `npm run dev` locally for the final optical pass.

---

## 13. Run and deploy

```bash
npm install
npm run dev
```

```bash
npm run typecheck
npm run smoke
npm run build
npm run preview
```

- Vercel: framework Vite; build `npm run build`; output `dist`.
- Netlify: build `npm run build`; publish `dist`.
- No environment variables, backend or server functions.
