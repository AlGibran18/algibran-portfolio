# Mochammad Fani Al Gibran — Portfolio

Personal portfolio of **Mochammad Fani Al Gibran**, an Informatics Engineering student at Universitas Brawijaya focused on AI/ML engineering, with experience in backend development and system analysis.

**Live site:** [algibran-portfolio.vercel.app](https://algibran-portfolio.vercel.app)

![Home page of the portfolio](docs/images/home.webp)

## Projects

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/images/jakarta-pm25.webp" alt="Public PM2.5 dashboard comparing the current value, the forecast, and the actual result">
      <h3>1. Jakarta PM2.5 Forecasting</h3>
      <p><b>End-to-end MLOps developer</b> · Completed, version 0.13</p>
      <p>Forecasts PM2.5 three hours ahead. Its error is 9.6% lower than a persistence baseline in Central Jakarta, and 13.4% lower in South Jakarta without retraining. The public dashboard replays past test data and runs the model in the browser. Not suitable for health alerts.</p>
      <p>Python, XGBoost, MLflow, DVC, FastAPI, Docker Compose, Prometheus, Grafana</p>
      <p><a href="https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops">Code</a> · <a href="https://algibran18.github.io/jakarta-pm25-forecasting-mlops/">Live dashboard</a></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/images/pasalkerja.webp" alt="PasalKerja page with a question, a timeline of the laws, the answer, and the quoted lines in the official PDF">
      <h3>2. PasalKerja</h3>
      <p><b>End-to-end RAG developer</b> · Completed, version 1.0</p>
      <p>Answers questions about Indonesian labor law with the rules in force on the date of the event, and refuses without a legal basis. In a final test on 86 locked questions, 48 of 56 answers were right and complete, and 28 of 30 trap questions were refused. Not legal advice.</p>
      <p>Python, BGE-M3, Gemini API, FastAPI, React, Docker Compose, Prometheus, Grafana</p>
      <p><a href="https://github.com/AlGibran18/pasalkerja">Code</a> · <a href="https://algibran18.github.io/pasalkerja/">Live demo</a></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/images/machineguard.webp" alt="MachineGuard dashboard with a failure score, alert threshold, and anomaly score">
      <h3>3. MachineGuard AI</h3>
      <p><b>End-to-end MLOps developer</b> · Completed, version 1.1</p>
      <p>Scores machine failure risk and explains each score. Detected 44 of 51 failures with 11 false alarms on the synthetic AI4I 2020 dataset. New models pass approval and gradual traffic, and can be rolled back.</p>
      <p>Python, XGBoost, SHAP, MLflow, FastAPI, Streamlit, Docker Compose, Grafana</p>
      <p><a href="https://github.com/AlGibran18/MachineGuard-AI">Code</a> · <a href="https://machineguard-algibran.streamlit.app">Live demo</a></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/images/war-krs.webp" alt="Two lecture halls after the same requests: 44 students for 40 seats with the naive engine, and 40 with the safe engine">
      <h3>4. War KRS</h3>
      <p><b>End-to-end backend developer</b> · Completed, version 1.2</p>
      <p>A course registration simulator that keeps class quotas correct under a rush. The safe engine broke no rule in 6 load tests with 10,000 simulated students each, and lost no accepted enrollment in 60 forced stops. All tests ran on one laptop, and there is no login.</p>
      <p>Kotlin, Spring Boot, PostgreSQL, Redis, Docker, k6</p>
      <p><a href="https://github.com/AlGibran18/war-krs">Code</a> · <a href="https://algibran18.github.io/war-krs/">Live demo</a></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/images/panenku.webp" alt="Five Panenku app screens: cart, checkout, buyer home, farmer stock, and farmer dashboard">
      <h3>5. Panenku</h3>
      <p><b>Backend lead, stock and checkout</b> · Team academic MVP</p>
      <p>An Android marketplace that connects farmers and buyers, with stock reservation and safe checkout retries. Screens are rendered from the app's UI code with sample data.</p>
      <p>Kotlin, Spring Boot, PostgreSQL, Jetpack Compose, Docker</p>
      <p><a href="https://github.com/AlGibran18/Panenku/tree/feature/gibran-integrasi-bugfix">Code</a></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/images/satria-gambut.webp" alt="Third-person view of a firefighter facing a peatland fire in the game">
      <h3>6. Satria Gambut</h3>
      <p><b>Full-stack game developer</b> · Team academic project, version 1.0.1</p>
      <p>A 3D game about peatland-fire response, with risk planning, firefighting tools, helicopter support, and mission reports. Free for 64-bit Windows, with automated tests and builds. The scene shown was staged with a script.</p>
      <p>Godot Engine, GDScript, Cellular Automata, GitHub Actions</p>
      <p><a href="https://github.com/AlGibran18/satria-gambut">Code</a> · <a href="https://github.com/AlGibran18/satria-gambut/releases/latest">Download for Windows</a></p>
    </td>
  </tr>
</table>

The site also includes a technical review of [CountVision](https://github.com/AnizaHelwa/CountVision), a grape-counting study by another team.

## Features

![Project folders in the Work section](docs/images/projects.webp)

- **Project folders:** a scroll-driven wheel whose folders hold real screenshots and open each case study
- **Case studies:** problem, approach, technology, contribution, results, limitations, and sources
- **Visual evidence:** interactive charts and a screenshot gallery with full-size previews
- **AI demo:** a small neural network that visitors train in the browser, written without ML libraries
- **Profile:** experience, technology stack, and a downloadable CV
- **Accessibility:** keyboard navigation, a skip link, and reduced-motion support
- **Light and dark themes** that follow the device and remember the visitor's choice
- **Responsive layouts** for phone, tablet, and desktop
- **Search and social metadata**, sitemap, and structured data generated at build time

## Tech stack

Technologies and practices I use across my projects, as listed on the site:

| Area | Technologies |
| --- | --- |
| **AI and machine learning** | Python, Scikit-learn, XGBoost, PyTorch, SHAP, RAG, Semantic search, BGE-M3, ONNX Runtime, Gemini API, YOLO11n, OpenCV, Pandas, NumPy |
| **Backend and systems** | Java, PHP, Kotlin, SQL, OOP, Spring Boot, PostgreSQL, Redis, REST API, UML, Requirements analysis |
| **Frontend** | HTML, CSS, JavaScript, React, Streamlit, Responsive Design, Figma |
| **Tools and engineering** | Git, GitHub, Docker, GitHub Actions, MLflow, DVC, Prometheus, Grafana, k6, FastAPI, Godot, GDScript |

**This website** is built with React, Vite, JavaScript, CSS, and Lucide React.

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
├── docs/images/            # Images used in this README
├── public/
│   ├── Mochammad-Fani-Al-Gibran-CV.pdf
│   ├── images/             # Portraits, project visuals, technology icons
│   └── licenses/           # Font and icon licenses
└── src/
    ├── App.jsx             # Page sections and interactions
    ├── LiquidOrb.jsx       # Liquid glass orb (WebGL)
    ├── liquidGlass.js      # Orb shader and renderer
    ├── ContactOrb.jsx      # 2D fallback without WebGL
    ├── ModelPlayground.jsx # Interactive training demo
    ├── tinyNetwork.js      # Backpropagation, Adam, and example data
    ├── EvidenceChart.jsx   # Interactive project charts
    ├── styles.css          # Main styles, with charts.css and playground.css
    ├── fonts/
    └── data/
        ├── charts.js       # Chart values from the project repositories
        └── portfolio.js    # Profile, experience, skills, and projects
```

## Editing content

- **Profile, experience, skills, and projects:** `src/data/portfolio.js`. When `skillGroups` changes, update the tech stack table in this README too
- **Case study screenshots:** add the files to `public/images/projects/`, then an entry to the project's `gallery` with `image`, `displayImage`, `alt`, `width`, `height`, `label`, and `caption`
- **Folder images:** the `folder` field of each project
- **Demo video:** the optional `video` field of a project, with files in `public/videos`
- **Chart values:** `src/data/charts.js`
- **Reviews of other teams' work:** `reviews`, shown in the project wheel with a review label
- **CV:** replace `public/Mochammad-Fani-Al-Gibran-CV.pdf`, keeping the file name
- **Layout, colors, and animation:** `src/styles.css`
- **Dark theme:** `src/dark.css`. A new fixed color in `src/styles.css` needs a dark partner there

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
