# Gibran — Personal Portfolio

A responsive personal portfolio for **Gibran**, an Informatics Engineering student at Universitas Brawijaya exploring frontend development, software engineering, and applied AI.

The experience takes inspiration from an editorial portfolio aesthetic: oversized typography, a minimal off-white palette, a kinetic intro, adaptive floating navigation, interactive profile and experience cards, category-based tech stack, and a scroll-driven 3D project wheel.

The interface also includes scroll-reveal transitions, a reading-progress indicator, skip navigation, keyboard-accessible project case studies, responsive navigation, reduced-motion support, and a portrait asset optimized for the hero and profile card.

## Tech stack
- React
- Vite
- JavaScript
- CSS
- Lucide React

## Getting started
Requirements: Node.js 18+ and npm.

```bash
git clone https://github.com/AlGibran18/algibran-portfolio.git
cd algibran-portfolio
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
algibran-portfolio/
├── index.html
├── package.json
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── gibran-profile.jpg
│       └── projects/          # Authentic captures, report visuals, and evidence charts
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    └── data/
        └── portfolio.js
```

## Customize the content
- Update profile, education, experience, skills, and projects in `src/data/portfolio.js`.
- Update React components and interactions in `src/App.jsx`.
- Update visual tokens, animation, layout, and responsive behavior in `src/styles.css`.
- Replace the portrait at `public/images/gibran-profile.jpg` to update the hero and profile card image.
- Update the SVG mark at `public/favicon.svg` to change the browser tab icon.

## Project case studies

Each entry in `src/data/portfolio.js` has a summary, project type, role, and structured `caseStudy` with the problem, approach, contribution or review scope, results, limitations, visual evidence, and public source links.

Project previews use repository assets, original gameplay captures, an original course design diagram, and charts derived from published experiment data. The image captions document their provenance. Jakarta PM2.5 results use simulated data, Panenku's current implementation is linked through its integration branch, and CountVision is presented as a review of the original team's published work.

## Deployment
Recommended: Vercel or Netlify.
- Build command: `npm run build`
- Output directory: `dist`

## Links
- [GitHub](https://github.com/AlGibran18)
- [LinkedIn](https://www.linkedin.com/in/mochammad-fani-al-gibran-a8742b322/)

---
Designed and built by **Gibran**.
