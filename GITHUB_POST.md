# 🚀 Apex Dev — Interactive Student Portfolio

Hey everyone! I built **Apex Dev**, a clean, responsive, single-page student portfolio designed to introduce myself, showcase the skills I'm learning, and present my mini-projects with smooth interactive polish.

## ✨ What's Inside

- **Interactive Header Control Deck** — Proximity-animated navigation dock (`HOME`, `PROJECTS`, `ABOUT`, `PROCESS`, `CONTACT`) with icons, active section highlight, and a working **Light / Dark theme toggle** (persisted in `localStorage`).
- **Dynamic Hero Section** — Features my intro, bio, profile photo placeholder, and a real-time WebGL **Warp Field** background (`Three.js r128`).
- **Filterable Student Projects** — Three realistic mini-project previews (`Smart Study Planner`, `Weather Dashboard`, `Personal Finance Tracker`) with category filters and accessible pop-up detail modals (`Escape` key supported).
- **About & Skill Tags** — Paired with an interactive **3D Paper** WebGL canvas (`Three.js r149`) and clean skill/tool tags.
- **Process & Contact** — Compact `PLAN → DESIGN → BUILD → REFINE` workflow, one-click **Copy Email** button with toast confirmation, social links, and Back-to-Top action.

## 🛠️ Tech Stack

- **React 18** + **TypeScript**
- **Vite 6**
- **Tailwind CSS 3**
- **Framer Motion**
- **Three.js** (with isolated `r128` + `r149` runtimes)

## 📦 Run Locally

```bash
git clone https://github.com/<your-username>/apex-dev-portfolio.git
cd apex-dev-portfolio
npm install
npm run dev
```

## 🔧 Publish to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Apex Dev student portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/apex-dev-portfolio.git
git push -u origin main
```

---

*Built with React, TypeScript, Tailwind CSS, and Three.js. Feedback and suggestions are always welcome!*
