# Mochammad Fani Al Gibran — Portfolio

Personal portfolio of **Mochammad Fani Al Gibran**, an Informatics Engineering student at Universitas Brawijaya focused on AI/ML engineering, with experience in backend development and system analysis.

**Live site:** [algibran-portfolio.vercel.app](https://algibran-portfolio.vercel.app)

## Projects

| Project | Role | Focus |
| --- | --- | --- |
| [Jakarta PM2.5 Forecasting](https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops) | End-to-end MLOps developer | Three-hour PM2.5 forecasts from station data, with a [public dashboard](https://algibran18.github.io/jakarta-pm25-forecasting-mlops/) |
| [MachineGuard AI](https://github.com/AlGibran18/MachineGuard-AI) | End-to-end MLOps developer | Explained failure alerts, and model releases that can be rolled back |
| [Panenku](https://github.com/AlGibran18/Panenku/tree/feature/gibran-integrasi-bugfix) | Backend lead, stock and checkout (team project) | Farm-to-buyer Android marketplace |
| [Satria Gambut](https://github.com/AlGibran18/ProjekAkhir-KomGraf-SatriaGambut) | Full-stack game developer (team project) | 3D peatland-fire response simulation |

Each project has a case study covering the problem, approach, contribution, results, limitations, and sources.

## Features

- Animated intro and staged hero entrance
- Live neural network that visitors train in the browser, written without ML libraries
- Scroll-driven project wheel that opens each case study
- Case study reader with interactive charts, visual evidence, and source links
- Responsive layouts for phone, tablet, and desktop
- Keyboard navigation, skip link, and reduced-motion support
- Search and social metadata, sitemap, and structured data generated at build time

## Tech stack

React, Vite, JavaScript, CSS, and Lucide React.

## Getting started

Requires Node.js 22+ and npm.

```bash
git clone https://github.com/AlGibran18/algibran-portfolio.git
cd algibran-portfolio
npm ci
npm run dev
```

Build and preview the production version:

```bash
npm run build
npm run preview
```

## Project structure

```text
algibran-portfolio/
├── index.html
├── portfolio-seo.js        # Metadata, sitemap, and static fallback
├── vite.config.js
├── public/
│   ├── images/             # Portraits, project visuals, technology icons
│   └── licenses/           # Font and icon licenses
└── src/
    ├── App.jsx             # Page sections and interactions
    ├── LiquidOrb.jsx       # Liquid glass orb (WebGL)
    ├── liquidGlass.js      # Orb shader and renderer
    ├── ContactOrb.jsx      # 2D fallback without WebGL
    ├── ModelPlayground.jsx # Interactive training demo
    ├── tinyNetwork.js      # Backpropagation, Adam, and example data
    ├── playground.css
    ├── styles.css
    ├── fonts/
    ├── EvidenceChart.jsx   # Interactive project charts
    └── data/
        ├── charts.js       # Chart values from the project repositories
        └── portfolio.js    # Profile, experience, skills, and projects
```

## Editing content

- **Profile, experience, skills, and projects:** `src/data/portfolio.js`
- **Reviews of other teams' work:** `reviews`, shown in the project wheel with a review label
- **CV:** replace `public/Mochammad-Fani-Al-Gibran-CV.pdf`, keeping the file name
- **Layout, colors, and animation:** `src/styles.css`

## Deployment

The site deploys to Vercel from `main`. A Netlify configuration is also included. The build command is `npm run build` and the output directory is `dist`.

Set the optional `SITE_URL` environment variable to use a custom domain in canonical links, social images, and the sitemap.

## Credits

- **CountVision** is presented as a review. The research, code, and visuals belong to the [original team](https://github.com/AnizaHelwa/CountVision).
- **Fonts:** DM Sans, DM Mono, and Space Grotesk, under the SIL Open Font License.
- **Technology icons:** [Simple Icons](https://simpleicons.org), CC0.
- The hero portrait is an AI-edited version of my own photograph.

## Contact

[GitHub](https://github.com/AlGibran18) · [LinkedIn](https://www.linkedin.com/in/mochammad-fani-al-gibran-a8742b322/)
