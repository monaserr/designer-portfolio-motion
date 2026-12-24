# Mohamed Nasser — Designer Portfolio (Motion Edition)

A minimal, typography-led personal portfolio for **Mohamed Nasser**, designer & front-end developer. Huge name type with a line-mask reveal, a selected-works index with hover states, an about section, a capabilities accordion and an oversized contact footer — hand-coded with HTML, CSS and vanilla JavaScript.

![Project mockup](mockup.png)

## Features

- Fixed header with live Africa/Cairo local time, **dark/light theme toggle** (persisted in `localStorage`) and a mobile menu
- Hero with staggered line-mask name reveal, outlined type, spinning accent and a scrolling discipline strip
- Selected works (6 concept/practice projects) with **List ↔ Grid view toggle**, hover zoom/colour states and a custom "View" cursor label on fine pointers
- About section with monogram portrait block, facts list and count-up numbers
- Capabilities **accordion** (one panel open at a time, smooth height animation, skill chips)
- "How I Work" process strip
- Oversized "LET'S TALK" contact footer with live clock and back-to-top
- **Animation:** line-mask big-name reveal with scroll-linked drift (lines slide apart as you scroll), outline-type fill on hover, clip-path work-thumbnail reveals, section-title wipe reveals, staggered scroll reveals, lerped custom cursor — all disabled under `prefers-reduced-motion`, fully responsive

## Tech

- HTML5 (semantic, accessible labels/aria states)
- CSS3 — custom properties for theming, Grid/Flexbox, keyframes, outlined text via `-webkit-text-stroke`
- Vanilla JavaScript — IntersectionObserver, accordion, view toggle, theme persistence, `Intl.DateTimeFormat` clock, lerped custom cursor
- No frameworks, no build step, no external assets or hotlinked images (all thumbnails are CSS gradients/typography)

## How to run

Open `index.html` in any modern browser. Everything is local and self-contained. Contact links point to Mohamed's GitHub and LinkedIn.

## Mockup

`mockup.png` shows the actual built site (real headless-Chromium screenshots of the hero, desktop + mobile) composed into browser/phone frames.

## Inspiration & honesty note

This is a **practice / redesign-study project inspired by [Matt Chansky's portfolio](https://mattchansky.com/)** — specifically the designer-portfolio genre it represents: big-name typography, a selected-works index, restrained palette and smooth motion. It is **not affiliated with Matt Chansky** in any way. All copy is original, and every project shown is a concept/practice piece — no real client work is claimed. Built by **Mohamed Nasser** to practise typographic layout, scroll-reveal motion, accordions, theming and responsive portfolio design.
