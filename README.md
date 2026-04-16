# SVG Forge Lab ⚡

An interactive, zero-dependency animation laboratory for mastering SVG animation techniques — from classic stroke draws to advanced filter distortions.

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/SVG_SMIL-FFB13B?style=for-the-badge&logo=svg&logoColor=black" alt="SVG SMIL"/>
  <img src="https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white" alt="GitHub Pages"/>
  <img src="https://img.shields.io/license/MIT-blue?style=for-the-badge" alt="MIT License"/>
</p>

---

## 🌟 Overview

SVG Forge Lab is a free, open-source reference and playground for web developers who want to deeply understand SVG animation. Every technique is **live and interactive** — tweak parameters in real-time, edit raw SVG code, and copy production-ready snippets.

**No frameworks. No build tools. No dependencies.** Just pure web standards.

## ✨ Features

- **🔬 Live Lab** — Real-time parameter controls (duration, stroke width, color) with instant SVG re-rendering.
- **📝 Code Editor** — Edit raw SVG/SMIL markup and run it directly in the preview pane.
- **📚 Step-by-Step Walkthroughs** — Learn the "how" and "why" behind each technique with progressive code reveals.
- **⌘K Command Palette** — Fuzzy search across all animations, tags, and categories.
- **🎨 Color Palette Swatches** — Quickly swap colors to see how animations look with different palettes.
- **📱 Responsive Design** — Dark-themed, glassmorphism UI that works across desktops, tablets, and mobile.

## 🛠 Tech Stack

| Technology | Usage |
|---|---|
| **HTML5** | Semantic structure, SVG embedding |
| **CSS3** | Custom properties, glassmorphism, sticky positioning, grid/flexbox layouts, backdrop-filter, CSS animations |
| **Vanilla JavaScript** | SPA routing, DOM manipulation, live code editor, command palette, interactive controls |
| **SVG SMIL** | Declarative animations (`<animate>`, `<animateTransform>`, `<animateMotion>`) |
| **SVG Filters** | `feGaussianBlur`, `feTurbulence`, `feDisplacementMap` for glow and distortion effects |
| **Google Fonts** | [Syne](https://fonts.google.com/specimen/Syne) (display) + [Space Mono](https://fonts.google.com/specimen/Space+Mono) (monospace) |
| **GitHub Pages** | Zero-config static deployment via GitHub Actions |

## 🎯 Animation Techniques

| Category | Animations | Difficulty |
|---|---|---|
| **Stroke & Path** | Stroke Draw-On, Staggered Multi-Path Draw | Beginner |
| **Morphing** | Shape Morphing, Icon State Morph (☰ → ✕) | Intermediate |
| **Motion & Movement** | Motion Along a Path, Orbital/Circular Motion | Beginner |
| **Filters & Effects** | Glow Pulse, Turbulence/Distortion | Beginner–Advanced |
| **Text Animations** | Typewriter Effect, Text Scramble/Glitch | Intermediate–Advanced |
| **Loaders & UI** | Circular Progress Ring, Audio Equalizer Bars | Beginner–Intermediate |
| **Logo Reveal** | Sequential Shape Logo Reveal | Intermediate |

## 📂 Project Structure

```
svg-forge/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages auto-deploy
├── css/
│   └── styles.css              # Design system — tokens, layout, components
├── js/
│   ├── data.js                 # Animation definitions & SVG template generators
│   ├── lab.js                  # Live Lab, code editor, walkthrough, interactives
│   └── app.js                  # Loader, command palette, SPA router, home render
├── index.html                  # Application entry point
├── package.json                # Dev server convenience script
├── .gitignore
├── LICENSE                     # MIT
├── CONTRIBUTING.md             # How to contribute
├── CODE_OF_CONDUCT.md          # Community standards
├── SECURITY.md                 # Security policy
└── README.md                   # You are here
```

## 🚀 Getting Started

### Option 1: Just open it
```bash
# Clone the repo
git clone https://github.com/Ashborn-047/svg-forge.git

# Open directly in browser — no build step needed!
open index.html
```

### Option 2: Local dev server
```bash
npm run dev
# → Serving at http://localhost:3000
```

## 🤝 Contributing

Contributions are welcome! The easiest way to contribute is by adding a new animation technique to `js/data.js`.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide, including the animation schema, testing checklist, and PR guidelines.

## 🔒 Security

This is a client-side-only application with **zero dependencies** and **no data collection**. See [SECURITY.md](SECURITY.md) for our security policy and reporting procedures.

## 📄 License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for details.

---

<p align="center">
  Built with ⚡ using pure HTML, CSS & JavaScript — the way the web was meant to be.
</p>
