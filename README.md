# Roshan Kumar — Portfolio

**Live site:** [rk07roar.github.io/Portfolio](https://rk07roar.github.io/Portfolio/)

A single-page, fully responsive portfolio built from scratch — no templates, no frameworks. Dark theme, an animated particle-network hero, scroll-triggered reveals, magnetic buttons, 3D card tilt, and in-page "Live Preview" browser frames that load real deployed projects directly inside the site.

## Features

- **Fully responsive** — tuned breakpoints for mobile, tablet, laptop, and large desktop.
- **Zero-dependency animations** — hero particle network, typewriter role text, count-up stats, scroll reveals, magnetic buttons, and 3D card tilt are all hand-written vanilla JS using `requestAnimationFrame` and `IntersectionObserver`, so there's no animation-library overhead and no jank.
- **Live project previews** — click "Live Preview" on StockVest, Cafe N Curry, Nagar Setu, or LinuxLab to load the real, running site in an embedded browser-frame modal, with a cold-start notice for free-tier hosts.
- **One-click resume download** — pulls the actual PDF resume, no redirect.
- **Respects `prefers-reduced-motion`** and gracefully degrades animations for accessibility.

## Tech stack

Plain HTML5, CSS3 (custom properties, grid/flexbox, `clamp()` for fluid type), and vanilla JavaScript. Font Awesome (icons) and Google Fonts (Space Grotesk / Inter / JetBrains Mono) are the only external dependencies, loaded via CDN.

No build step — open `index.html` directly, or serve the folder with any static file server.

## Projects featured

| Project | Description | Links |
|---|---|---|
| **StockVest** | AI-scored NSE + BSE market intelligence platform — FastAPI, WebSockets, GradientBoosting scoring engine | [Live](https://stockvest.onrender.com) · [Code](https://github.com/Rk07roar/stockverse) |
| **Cafe N Curry** | Full-stack restaurant ordering platform with distance-based delivery pricing and Razorpay payments | [Live](https://cafencurry.vercel.app/) · [Code](https://github.com/Rk07roar/cafencurry) |
| **StockDevil** | Multi-model AI trading platform with a confidence-gated automation and risk engine | [Code](https://github.com/Rk07roar) |
| **Nagar Setu** | Config-driven city management platform (KYC, alerts, complaints, civic marketplace) | [Live](https://nagar-setu-n3xy.onrender.com/) · [Code](https://github.com/Rk07roar) |
| **LinuxLab** | Browser-based simulated Linux terminal — 248 lessons across 25 modules, zero backend | [Live](https://linuxlearny.netlify.app/) · [Code](https://github.com/Rk07roar) |

## Running locally

```bash
git clone https://github.com/Rk07roar/Portfolio.git
cd Portfolio
# just open index.html in a browser, or serve it:
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deployment

Deployed via GitHub Pages, serving directly from the `main` branch root — no build step, no Actions workflow required. Pushing to `main` updates the live site within a minute.

## Contact

- Email: [07rks05@gmail.com](mailto:07rks05@gmail.com)
- LinkedIn: [Roshan Kumar](https://www.linkedin.com/in/roshan-kumar-081913266/)
- GitHub: [Rk07roar](https://github.com/Rk07roar)
- Kaggle: [rks0705](https://kaggle.com/rks0705)
