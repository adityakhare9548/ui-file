# Apex Dev — Interactive Student Portfolio

A clean, responsive, single-page student portfolio for **Apex Dev**, built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and exact registered **ThreeUI** components (`WarpFieldBackground`, `topDockController`, and `ThreeDPaper`).

## Features

- **Intro & Hero** — Name, short welcoming bio, profile photo placeholder, and a live `WarpFieldBackground` animated hero background (`Three.js r128`).
- **Header Control Deck** — Fixed navigation bar (`HOME / PROJECTS / ABOUT / PROCESS / CONTACT`) with icons, active section tracking, working Light/Dark theme switch, and magnetic proximity physics powered by `topDockController.ts`.
- **Student Projects (`01–03`)** — Filterable showcase (`Smart Study Planner`, `Weather Dashboard`, `Personal Finance Tracker`) with category pills (`All Projects`, `Web App`, `React & API`, `UI & Data`) and accessible detail pop-up modals (`Escape` key or backdrop close).
- **About & Skill Tags** — Interactive `ThreeDPaper` (`variant="original"`, isolated `Three.js r149` iframe) alongside capabilities and skill/tool tags.
- **Process & Contact** — Compact 4-stage workflow (`PLAN → DESIGN → BUILD → REFINE`), working **Copy Email** button with toast notification, placeholder social links, and Back-to-Top button.
- **Responsive & Accessible** — Works cleanly on laptops, tablets, and phones with `prefers-reduced-motion` support and theme persistence via `localStorage`.

## Tech Stack

- React 18 & TypeScript
- Vite 6
- Tailwind CSS 3
- Framer Motion 11
- Three.js (`0.170.0` + aliased `three128` for `0.128.0`)
- `@designcodeio/threeui` exact registered source bundles

## Getting Started

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173/` in your browser.

## Production Build

```bash
npm run build
npm run preview
```

## Customization

Update your photo placeholder in [`src/components/HeroSection.tsx`](src/components/HeroSection.tsx) and placeholder email/social links in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## ThreeUI Source Attribution

Files under `src/shaders/` are preserved verbatim from the official ThreeUI bundles (SHA-256 verified):

- `src/shaders/warp-field/WarpFieldBackground.tsx` — `c78637ee3419deed6c364f4252ed77adfda3a215eb1b82510450a9b7fadefcbe`
- `src/shaders/warp-field/warpFieldRenderer.ts` — `c9872c53dd505dea2d87c79e34b9eedd358b5dc32b385d48280fe252f595a44e`
- `src/shaders/animated-top-dock/AnimatedTopDock.tsx` — `50ddbba7ebc81565f42bd14dda34efb45e7b18c1aa47e97f196256ffedb4478f`
- `src/shaders/animated-top-dock/topDockController.ts` — `506ab23d4d42cf1b5bc89131e7714586ee107381bb18d9b0302766e9a1dee2bd`
- `src/shaders/animated-top-dock/retroPixelField.ts` — `54f0469be51dfce2da7ce37c952d42c583cc7996794bf96d1ea0b2bb35d94115`
- `src/shaders/animated-top-dock/glassParticleField.ts` — `bc9f07ae6da33b28f82303ea937095806f8e3a2ab08bd1301ae8457aaf0c3464`
- `src/shaders/3d-paper/ThreeDPaper.tsx` — `c2c8d1e9a0baf69c9e477e270ccde0254d6270918c106b62dffb5c7931223b20`
- `src/shaders/3d-paper/sources/3d-paper.html` — `8ec1b71c0dbcafbadf908100ae2a08045d0a1087c00a09d28245ef19366c7353`
- `src/shaders/threeui.css` — `efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf`

*Note:* `Fragment Mono` is loaded via Google Fonts in `index.html` as a fallback because the binary `.woff2` font file was not included in the public JSON payload or npm tarball.
