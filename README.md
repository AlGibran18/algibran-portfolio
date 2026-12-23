# Gibran — Personal Portfolio

A responsive personal portfolio for **Gibran**, an Informatics Engineering student at Universitas Brawijaya exploring frontend development, software engineering, and applied AI.

The experience takes inspiration from an editorial portfolio aesthetic: oversized typography, a minimal off-white palette, a kinetic intro, adaptive floating navigation, interactive profile and experience cards, category-based tech stack, and a scroll-driven project folder wheel that unfolds into a perspective carousel.

The interface also includes scroll-reveal transitions, a reading-progress indicator, skip navigation, keyboard-accessible project case studies, responsive navigation, reduced-motion support, and a portrait asset optimized for the hero and profile card.

The motion design study references [Geisarrr/WebPorto](https://github.com/Geisarrr/WebPorto), including the circular-to-carousel transition, hinged folder interaction, and origin-based case-study animation. The portfolio adapts these interaction patterns to Gibran's own project data, visual assets, and React components.

## Tech stack
- React
- Vite
- JavaScript
- CSS
- Lucide React

## Getting started
Requirements: Node.js 22+ and npm.

```bash
git clone https://github.com/AlGibran18/algibran-portfolio.git
cd algibran-portfolio
npm ci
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
- Replace the original profile photograph and its responsive WebP variants in `public/images/`. The editorial hero portrait is an AI-edited version of the photographs supplied by Gibran, stored separately as 480, 768, and 1024 pixel WebP versions.
- Update the SVG mark at `public/favicon.svg` to change the browser tab icon.

## Project case studies

The three large cards at the top of the work section are chosen in `featuredProjects`; reviews of other teams' work live in `reviews`, separate from `projects`. Each entry in `src/data/portfolio.js` has a summary, project type, role, and structured `caseStudy` with the problem, approach, contribution or review scope, results, limitations, visual evidence, and public source links.

Project previews use repository assets, original gameplay captures, an original course design diagram, and charts derived from published experiment data. The image captions document their provenance. Jakarta PM2.5 results use simulated data, Panenku's current implementation is linked through its integration branch, and CountVision is presented as a review of the original team's published work.

## Deployment
The repository includes Vercel and Netlify build configuration.
- Build command: `npm run build`
- Output directory: `dist`
- Import the GitHub repository into either provider and select `main` as the production branch.
- The build discovers the production origin from Vercel or Netlify. Set the optional public `SITE_URL` environment variable if a custom origin is preferred, then rebuild. The production build generates absolute canonical and social image URLs and a sitemap. Preview builds receive a noindex directive.
- For a local build without a production origin, the canonical URL and sitemap are omitted. The social preview asset remains available at `/images/social-preview.jpg`.

The original JPG project evidence remains available through full-size links; display versions use optimized WebP when available. Fonts are self-hosted WOFF2 files from Fontsource. Their SIL Open Font License texts are included in `public/licenses/`. The technology orbit uses selected self-hosted Simple Icons SVGs; the CC0 license and disclaimer are included there as well.

## Links
- [GitHub](https://github.com/AlGibran18)
- [LinkedIn](https://www.linkedin.com/in/mochammad-fani-al-gibran-a8742b322/)

---
Designed and built by **Gibran**.
