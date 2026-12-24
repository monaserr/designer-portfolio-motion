# Mohamed Nasser — Designer Portfolio (Motion Edition)

A minimal, typography-led personal portfolio for **Mohamed Nasser**, designer & front-end developer. Huge name type with a line-mask reveal, a selected-works index with real photography, an about section, a capabilities accordion and an oversized contact footer — built as a **React + Vite + Tailwind CSS** app with hand-written CSS motion.

![Project mockup](mockup.png)

## Features

- Fixed header with live Africa/Cairo local time, **dark/light theme toggle** (persisted in `localStorage`) and a mobile menu
- Hero with staggered line-mask name reveal, outlined type, spinning accent, scroll-linked type drift and a scrolling discipline strip
- Selected works (6 concept/practice projects) with **real bundled photos**, **List ↔ Grid view toggle**, hover zoom/colour states and a custom "View" cursor label on fine pointers
- About section with a studio photo (not a portrait of Mohamed), facts list and count-up numbers
- Capabilities **accordion** (one panel open at a time, smooth height animation, skill chips)
- "How I Work" process strip
- Oversized "LET'S TALK" contact footer with live clock, GitHub/LinkedIn links, a **Powered by [MNX](https://www.linkedin.com/in/mohamed-nasser-9588a533b)** credit and back-to-top
- **Animation:** line-mask big-name reveal, outline-type fill on hover, clip-path photo/section-title reveals, staggered scroll reveals (IntersectionObserver), lerped custom cursor — all disabled under `prefers-reduced-motion`
- **Fully responsive** — verified at 360 / 390 / 768 / 1280 / 1440 px with zero horizontal overflow

## Tech stack

- **React 18** (function components + hooks) — `src/App.jsx`, `src/components/` (`Header`, `Hero`, `Work`, `About`, `Capabilities`, `Footer`, `Reveal`, `useCairoTime`)
- **Vite 6** (`@vitejs/plugin-react`) — dev server and production build, `base: './'` so the build works from any sub-path
- **Tailwind CSS 3** + PostCSS/Autoprefixer (`tailwind.config.js`, `postcss.config.js`) with a custom CSS design/motion layer in `src/index.css`
- No animation library — motion is CSS keyframes/transitions plus IntersectionObserver, which keeps the bundle small
- System font stack (no webfont downloads); all photos are local files, so the built site works offline with no hotlinked assets

## How to run

```bash
npm install
npm run dev      # local development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Project structure

```
index.html            Vite entry
vite.config.js        Vite + React plugin config
tailwind.config.js    Tailwind theme/content config
postcss.config.js     PostCSS (Tailwind + Autoprefixer)
src/main.jsx          React root
src/App.jsx           App shell: theme, scroll progress, custom cursor
src/components/       Header, Hero, Work, About, Capabilities, Footer, Reveal, useCairoTime
src/index.css         Tailwind directives + design system / motion CSS
public/images/        Bundled licensed photos (copied to dist/images/ on build)
mockup.png            Browser + phone mockup from real screenshots of the built app
```

## Photo credits

All seven photos are real licensed stock photos from **Unsplash** (Unsplash License — free to use), downloaded once and bundled locally in `public/images/`; the site never hotlinks them. A CSS gradient/typography fallback sits behind every photo, so the layout still reads if an image fails to load.

| File | Subject | Source |
| --- | --- | --- |
| `work-atelier.jpg` | Angular white architecture building | [Unsplash](https://images.unsplash.com/photo-1487958449943-2429e8be8625) |
| `work-dashboard.jpg` | Analytics dashboard on a tablet | [Unsplash](https://images.unsplash.com/photo-1551288049-bebda4e38f71) |
| `work-popfizz.jpg` | Colourful branding swatches on a studio desk | [Unsplash](https://images.unsplash.com/photo-1561070791-2526d30994b5) |
| `work-plant.jpg` | Potted succulent in a mint pot | [Unsplash](https://images.unsplash.com/photo-1485955900006-10f4d324d411) |
| `work-festival.jpg` | Festival crowd against stage lights — photo by **Austin Neill** | [Unsplash](https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3) |
| `work-arcade.jpg` | Neon-lit arcade room | [Unsplash](https://images.unsplash.com/photo-1511512578047-dfb367046420) |
| `about-studio.jpg` | Bright design-studio lounge (workspace imagery, not Mohamed) | [Unsplash](https://images.unsplash.com/photo-1524758631624-e2822e304c36) |

## Mockup

`mockup.png` shows the actual built app (real headless-Chromium screenshots of the selected-works grid and the mobile hero, with the real photos visible) composed into browser/phone frames.

## Inspiration & honesty note

This is a **practice / redesign-study project inspired by [Matt Chansky's portfolio](https://mattchansky.com/)** — specifically the designer-portfolio genre it represents: big-name typography, a selected-works index, restrained palette and smooth motion. It is **not affiliated with Matt Chansky** in any way. All copy is original, and every project shown is a concept/practice piece — no real client work is claimed, and the stock photos illustrate those concepts rather than documenting real deliverables. Built by **Mohamed Nasser** to practise React component structure, typographic layout, scroll-reveal motion, accordions, theming and responsive portfolio design.
