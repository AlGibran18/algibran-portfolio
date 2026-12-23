export const profile = {
  name: 'Gibran',
  fullName: 'Mochammad Fani Al Gibran',
  shortName: 'Gibran',
  monogram: 'G',
  headline: 'Informatics Engineering Student at Universitas Brawijaya | AI / ML Engineering, Backend & System Analysis',
  role: 'Informatics Engineering Student · AI / ML Engineering',
  focus: [
    { title: 'AI / ML Engineering', description: 'Predictive modelling, reproducible ML pipelines, and model integration.' },
    { title: 'Backend Developer', description: 'REST APIs, databases, transaction flows, and application architecture.' },
    { title: 'System Analyst', description: 'Requirements analysis, UML, process modelling, and system design.' },
  ],
  location: 'Indonesia',
  university: 'Universitas Brawijaya',
  faculty: 'Faculty of Computer Science',
  studyPeriod: '2024 — PRESENT',
  availability: 'Open to internships in AI/ML Engineering, Backend Development, and System Analysis',
  about: 'I study Informatics Engineering at Universitas Brawijaya, and AI/ML engineering is my main learning path. I have built predictive modelling and MLOps projects end to end, and I take on backend development and system analysis in team projects.',
  approach: 'I start with user needs, build clear interfaces and reusable components, and refine them through feedback. I value readable code, accessibility, and thoughtful interactions.',
  github: 'https://github.com/AlGibran18',
  linkedin: 'https://www.linkedin.com/in/mochammad-fani-al-gibran-a8742b322/',
  email: 'fanigibran18@gmail.com',
  instagram: 'https://www.instagram.com/algbrnnn_/',
  instagramHandle: '@algbrnnn_',
};

export const navigation = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Tech stack', href: '#tech-stack' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const experiences = [
  {
    number: '01',
    eyebrow: 'PERSONAL PROJECTS',
    title: 'MLOps Development',
    organization: 'MachineGuard AI · Jakarta PM2.5',
    period: 'INDEPENDENT',
    description: 'Developed predictive modelling workflows, reproducible experiments, model evaluation, and inference-oriented engineering in independent applied AI projects.',
    tags: ['Python', 'MLflow', 'MLOps'],
    icon: 'ai',
  },
  {
    number: '02',
    eyebrow: 'UNIVERSITY PROJECT',
    title: 'Backend Lead',
    organization: 'Panenku · Stock reservation & checkout',
    period: 'TEAM PROJECT',
    description: 'Worked on Spring Boot REST endpoints, database-backed catalog and order flows, and transactional checkout and stock reservation.',
    tags: ['REST API', 'Spring Boot', 'PostgreSQL'],
    icon: 'backend',
  },
  {
    number: '03',
    eyebrow: 'UNIVERSITY PROJECTS',
    title: 'System Analysis',
    organization: 'Panenku · Satria Gambut',
    period: 'TEAM PROJECTS',
    description: 'Analysed application requirements, mapped process and interaction flows, and helped design system behaviour for agricultural commerce and educational simulation.',
    tags: ['Requirements', 'UML', 'System design'],
    icon: 'analysis',
  },
  {
    number: '04',
    eyebrow: 'EDUCATION',
    title: 'Informatics Engineering',
    organization: 'Universitas Brawijaya',
    period: '2024 — PRESENT',
    description: 'Undergraduate student at the Faculty of Computer Science, building a foundation in programming, software engineering, data, and intelligent systems.',
    tags: ['Computer Science', 'Software', 'AI / ML'],
    icon: 'education',
  },
  {
    number: '05',
    eyebrow: 'ORGANIZATIONAL EXPERIENCE',
    title: 'Committee Member',
    organization: 'Department Orientation · Ospek Departemen',
    period: 'UNIVERSITY EXPERIENCE',
    description: 'Collaborated with the organizing team to support departmental orientation activities, coordinate responsibilities, and help deliver a welcoming experience for new students.',
    tags: ['Teamwork', 'Coordination', 'Communication'],
    icon: 'community',
  },
];

export const skillGroups = [
  {
    label: 'AI & MACHINE LEARNING',
    description: 'Exploring predictive modelling, computer vision, and practical machine-learning workflows.',
    skills: ['Python', 'Scikit-learn', 'XGBoost', 'YOLO11n', 'OpenCV', 'Pandas', 'NumPy'],
  },
  {
    label: 'BACKEND & SYSTEMS',
    description: 'APIs, data models, requirements and application architecture used in software projects.',
    skills: ['Java', 'PHP', 'Kotlin', 'SQL', 'OOP', 'Spring Boot', 'PostgreSQL', 'REST API', 'UML'],
  },
  {
    label: 'FRONTEND',
    description: 'Building responsive interfaces and translating design ideas into usable web experiences.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive Design', 'Figma'],
  },
  {
    label: 'TOOLS & ENGINEERING',
    description: 'Tools for version control, experimentation, deployment, and collaboration.',
    skills: ['Git', 'GitHub', 'Docker', 'MLflow', 'DVC', 'FastAPI', 'Godot'],
  },
];

export const projects = [
  {
    number: '01',
    title: 'MachineGuard AI',
    subtitle: 'Predictive maintenance benchmark and MLOps platform',
    category: 'AI / MLOPS',
    status: 'IN DEVELOPMENT',
    type: 'Independent project',
    role: 'End-to-end MLOps developer',
    description: 'A reproducible predictive-maintenance benchmark that classifies recorded machine failures from operating conditions and takes a verified model through experimentation, inference, and monitoring.',
    stack: ['Python', 'XGBoost', 'Scikit-learn', 'MLflow', 'FastAPI', 'Streamlit', 'DVC', 'Docker', 'Prometheus', 'Grafana'],
    href: 'https://github.com/AlGibran18/MachineGuard-AI',
    theme: 'machineguard',
    preview: {
      image: '/images/projects/machineguard-shap.png',
      chart: 'shapImportance',
      alt: 'XGBoost feature importance chart using SHAP values on the AI4I validation dataset',
      width: 975,
      height: 562,
      label: 'SHAP feature importance · repository report',
      caption: 'Published validation-set explanation of which operating readings contributed most to the model score.',
      source: 'https://github.com/AlGibran18/MachineGuard-AI/blob/main/reports/shap_importance.png',
    },
    caseStudy: {
      problem: 'Maintenance teams need interpretable alerts under a limited false-alarm budget. This project explores whether operating-condition readings can distinguish observations marked as machine failures, using the synthetic AI4I 2020 benchmark as a controlled environment.',
      approach: [
        {
          title: 'Reproducible benchmark',
          description: 'Validate the original 10,000-row dataset, use a stratified 70/15/15 split, and fit preprocessing on training data. Compare Logistic Regression, Decision Tree, Random Forest, and XGBoost using the same evaluation protocol.',
        },
        {
          title: 'Model selection and explanation',
          description: 'Select the XGBoost model and alert threshold on the validation split with a false-alarm budget. Use SHAP explanations and separate the held-out test scoring from model selection.',
        },
        {
          title: 'From verified model to service',
          description: 'Track model runs with MLflow, pin verified artifacts for FastAPI inference, and expose predictions and model information in a Streamlit dashboard. Compose, feedback logging, registry controls, and monitoring support repeatable local experiments.',
        },
      ],
      contributionHeading: 'My contribution',
      contributionIntro: 'I developed this project independently, from the benchmark and evaluation pipeline through local serving and MLOps integration.',
      contributions: [
        'Built the data-validation, preprocessing, model-comparison, evaluation, and model-documentation workflow.',
        'Implemented explainability and artifact verification, MLflow tracking and registry-based model deployment.',
        'Developed the FastAPI inference interface, Streamlit prediction dashboard, feedback history, and monitoring/retraining workflows.',
      ],
      metrics: [
        {
          value: '0.7510',
          label: 'Average precision',
          detail: 'Held-out synthetic test set',
        },
        {
          value: '37 / 51',
          label: 'Failures detected',
          detail: 'Fixed validation-selected threshold',
        },
        {
          value: '14',
          label: 'False alarms',
          detail: '1,500 test observations',
        },
      ],
      results: 'The selected XGBoost configuration achieved 0.7510 average precision and 0.9635 ROC-AUC on 1,500 held-out synthetic observations, detecting 37 of 51 failures, missing 14, and producing 14 false alarms. The repository documents a working local API/dashboard path, feedback capture, model registry safeguards, and monitoring experiments.',
      limitations: [
        'AI4I is a synthetic benchmark. These results do not establish reliability on real factory equipment.',
        'The task classifies the recorded failure label for an observation. Failure-horizon prediction and remaining useful life require different data and targets.',
        'The test set contains only 51 failure observations, and historical exploratory analysis included aggregate information from the full CSV.',
      ],
      gallery: [
        {
          image: '/images/projects/machineguard-shap-examples.png',
          chart: 'shapExamples',
          alt: 'Signed SHAP contributions for a detected failure, an alert without recorded failure, and a missed failure',
          width: 1425,
          height: 537,
          label: 'Individual SHAP explanations',
          caption: 'Repository analysis of three validation observations, including both successful and missed alerts.',
          source: 'https://github.com/AlGibran18/MachineGuard-AI/blob/main/reports/shap_examples.png',
        },
        {
          image: '/images/projects/machineguard-drift.png',
          chart: 'driftAlerts',
          alt: 'Cumulative distributions for torque and XGBoost failure score under original and shifted validation conditions',
          width: 1375,
          height: 562,
          label: 'Batch drift experiment',
          caption: 'Alert rates from the repository drift report. The original chart shows the full torque and score distributions.',
          source: 'https://github.com/AlGibran18/MachineGuard-AI/blob/main/reports/drift_distributions.png',
        },
      ],
      sources: [
        {
          label: 'Project README & reproducibility guide',
          href: 'https://github.com/AlGibran18/MachineGuard-AI/blob/main/README.md',
        },
        {
          label: 'XGBoost model card and held-out results',
          href: 'https://github.com/AlGibran18/MachineGuard-AI/blob/main/reports/XGBOOST_MODEL_CARD.md',
        },
        {
          label: 'Streamlit dashboard guide',
          href: 'https://github.com/AlGibran18/MachineGuard-AI/blob/main/docs/DASHBOARD.md',
        },
        {
          label: 'Monitoring documentation',
          href: 'https://github.com/AlGibran18/MachineGuard-AI/blob/main/docs/MONITORING.md',
        },
        {
          label: 'Canary deployment contribution',
          href: 'https://github.com/AlGibran18/MachineGuard-AI/pull/39',
        },
      ],
    },
  },
  {
    number: '02',
    title: 'Jakarta PM2.5 Forecasting',
    subtitle: 'Three-hour forecasts from station data, with a monitored MLOps pipeline',
    category: 'MLOPS / DATA SCIENCE',
    status: 'VERSION 0.8 · STATION DATA',
    type: 'Independent project',
    role: 'End-to-end MLOps developer',
    description: 'An end-to-end MLOps system that forecasts PM2.5 in Jakarta three hours ahead. The model is tested on real station readings, served through an API and three replicas, and supported by weekly drift checks.',
    stack: ['Python', 'XGBoost', 'Optuna', 'FastAPI', 'DVC', 'MLflow', 'Docker Compose', 'GitHub Actions', 'Prometheus', 'Grafana'],
    href: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops',
    theme: 'airquality',
    preview: {
      chart: 'pm25Error',
      alt: 'Bar chart comparing test MAE: hourly average 16.20, persistence 10.29, and XGBoost 9.31 micrograms per cubic meter',
      label: 'Forecast error on station data',
      caption: 'Drawn from the recorded test results. The test period was set aside before features and parameters were chosen.',
      source: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/blob/main/docs/experiments_openaq.json',
    },
    caseStudy: {
      problem: 'Air quality in Jakarta can change within hours. A forecast is only useful if it beats the simplest guess, that the air in three hours will be the same as now, and if someone notices when the data starts to change. This project builds the model and the system around it.',
      approach: [
        {
          title: 'Versioned station data',
          description: 'Collect hourly PM2.5 readings from one Central Jakarta station, 2016 to 2025, through OpenAQ. Remove sensor error codes, build lag and 24-hour history features, and version every dataset with DVC. Measurements, estimates, and simulated data stay separate.',
        },
        {
          title: 'Evaluation that guards against leakage',
          description: 'Lock 2022 to 2025 as the test period, then choose features and parameters with six forward validation folds and 40 Optuna trials. A model must have an MAE of 15 µg/m³ or less and beat persistence by at least 5% to be registered.',
        },
        {
          title: 'Serving, drift, and retraining',
          description: 'Serve the registered model through FastAPI and three MLflow replicas, with Prometheus and Grafana. A weekly workflow measures drift on Open-Meteo estimates, trains a challenger when needed, and promotes it only if it is more than 5% better.',
        },
      ],
      contributionHeading: 'My contribution',
      contributionIntro: 'I built this project independently, from data ingestion and evaluation to serving, monitoring, and release checks.',
      contributions: [
        'Built the OpenAQ ingestion, data cleaning, feature pipeline, and time-based evaluation protocol.',
        'Trained the XGBoost model with calibrated 90% intervals, and released it through MLflow and automated quality gates.',
        'Added the forecast API, replica monitoring, drift detection, challenger promotion, and rollback, with tests and image scanning in CI.',
      ],
      metrics: [
        {
          value: '9.31 µg/m³',
          label: 'Test MAE',
          detail: '5,700 station readings, 2022 to 2025',
        },
        {
          value: '9.6%',
          label: 'Lower error than persistence',
          detail: '95% range: 6.9% to 12.1%',
        },
        {
          value: '88.9%',
          label: 'Interval coverage',
          detail: 'Target 90%',
        },
      ],
      results: 'On the locked test period, the model reached an MAE of 9.31 µg/m³ against 10.29 for persistence, with an RMSE of 13.14 and an R² of 0.52. The first live run on 23 December 2026 found major drift in four of five pollutants and activated a separate model for the live estimates. A second run trained a challenger and rejected it, because it was only 0.1% better. The repository documents more than 150 tests with at least 80% coverage.',
      limitations: [
        'At 55 µg/m³ or more, the model is worse than persistence (MAE 21.98 against 20.36) and usually predicts too low. It must not be used for health alerts.',
        'The test covers one station, and its data is preliminary and ends in April 2025. Accuracy today, or elsewhere in Jakarta, is unknown.',
        'Weekly monitoring uses Open-Meteo estimates, which average 20 µg/m³ above the station with a correlation of 0.31. Its results cannot be compared with the station results.',
        'The system runs locally. Dashboard traffic replays past test data, and there is no public demo or automatic alerting. The older /predict endpoint still uses simulated data.',
      ],
      gallery: [
        {
          chart: 'pm25HighPollution',
          alt: 'Bar chart of test MAE during high-pollution hours: persistence 20.36 and XGBoost 21.98 micrograms per cubic meter',
          label: 'High-pollution hours',
          caption: 'The main weakness, reported in the model card next to the overall result.',
          source: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/blob/main/docs/model_card.md',
        },
        {
          image: '/images/projects/jakarta-pm25-serving.png',
          displayImage: '/images/projects/jakarta-pm25-serving.webp',
          alt: 'Grafana dashboard for the pm25-openaq model with three active replicas, 8.96 requests per second, no failed requests, latency, traffic, and prediction charts',
          width: 1800,
          height: 1497,
          label: 'Three serving replicas in Grafana',
          caption: 'Captured from the running system on 23 December 2026. The traffic replays 2022 to 2025 test data, so the values are not current air quality.',
          source: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/blob/main/docs/images/grafana-serving.png',
        },
        {
          image: '/images/projects/jakarta-pm25-drift.png',
          displayImage: '/images/projects/jakarta-pm25-drift.webp',
          alt: 'Grafana dashboard with drift scores for five pollutants, and a champion MAE of 9.29 against a challenger MAE of 9.28',
          width: 1800,
          height: 920,
          label: 'Drift and retraining report',
          caption: 'From the second live run, using Open-Meteo estimates (CC BY 4.0, CAMS). The challenger was almost identical to the active model, so it was not promoted.',
          source: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/blob/main/docs/live_pipeline.md',
        },
      ],
      sources: [
        {
          label: 'Architecture, results, and design decisions',
          href: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/blob/main/README.md',
        },
        {
          label: 'Model card',
          href: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/blob/main/docs/model_card.md',
        },
        {
          label: 'Recorded test results',
          href: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/blob/main/docs/experiments_openaq.json',
        },
        {
          label: 'Station data sources and attribution',
          href: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/blob/main/docs/data_sources.md',
        },
        {
          label: 'Drift, retraining, and promotion',
          href: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/blob/main/docs/live_pipeline.md',
        },
      ],
    },
  },
  {
    number: '03',
    title: 'Satria Gambut',
    subtitle: '3D interactive peatland-fire response simulation',
    category: '3D SIMULATION · TEAM PROJECT',
    status: 'ACADEMIC PROJECT',
    type: 'Team academic project',
    role: 'Full-stack game developer',
    description: 'An offline Godot game for learning about peatland-fire risk, operational planning, firefighting, and mission evaluation through interactive 3D scenarios.',
    stack: ['Godot Engine', 'GDScript', '3D Graphics', 'Cellular Automata', 'Game UI', 'Simulation'],
    href: 'https://github.com/AlGibran18/ProjekAkhir-KomGraf-SatriaGambut',
    theme: 'satria',
    preview: {
      image: '/images/projects/satria-gameplay.jpg',
      displayImage: '/images/projects/satria-gameplay.webp',
      alt: 'Original third-person Godot gameplay screenshot showing a firefighter, observation post, support crew, and flames in a simulated forest',
      width: 1600,
      height: 818,
      label: 'Actual gameplay capture · team project',
      caption: 'Original gameplay screenshot captured from the local Satria Gambut build on 4 December 2026.',
    },
    caseStudy: {
      problem: 'Peatland fires can involve both visible surface flames and underground embers. The Computer Graphics final project translates these concepts into an educational scenario where players can practice risk monitoring, resource planning, and response decisions within a simulated forest.',
      approach: [
        {
          title: 'Simulation and world state',
          description: 'Represent the world as a 16 × 16 peat-cell grid, with environmental parameters and PFVI-inspired risk categories. A cellular-automata fire model tracks surface and subsurface conditions.',
        },
        {
          title: 'Interactive gameplay',
          description: 'Connect the grid simulation with player movement, tools, limited water, scenario objectives, and fire-response mechanics. Offer first- and third-person navigation, a tactical map, and support crew behavior.',
        },
        {
          title: 'Feedback and evaluation',
          description: 'Present risk, inventory, and mission status through menus and HUD elements. Capture mission telemetry for progress charts, evaluation summaries, and CSV/JSON exports.',
        },
      ],
      contributionHeading: 'My contribution',
      contributionIntro: 'I worked across the game stack in a team project, covering simulation/gameplay logic, interface work, and integration. The items below are supported by my authored repository commits.',
      contributions: [
        'Implemented and integrated portions of the grid simulator, game-state systems, player controller, mission objectives, and weather/tutorial logic.',
        'Developed cinematic menu, HUD and navigation improvements, telemetry integration, and evaluation flows including voluntary mission termination.',
        'Extended firefighter crew and helicopter support, graphics options, and interaction logic, and contributed headless gameplay regression testing.',
      ],
      metrics: [
        {
          value: '16 × 16',
          label: 'Simulation grid',
          detail: '256 modeled peat cells',
        },
        {
          value: '3',
          label: 'Playable scenarios',
          detail: 'Educational missions',
        },
        {
          value: 'FPS / TPP',
          label: 'Camera modes',
          detail: 'First- and third-person exploration',
        },
      ],
      results: 'The repository documents an offline game with three playable scenarios, response tools for surface fire and subsurface embers, tactical navigation, crew assistance, and evaluable mission reports. The repository also contains headless tests for core gameplay scenarios. Team members contributed to the project, so this case study focuses on my documented development scope.',
      limitations: [
        'PFVI and cellular-automata rules are educational simulation models. They have not been validated as real-world fire prediction tools.',
        'Gameplay results, mission scores, and in-game carbon estimates are simulated values rather than observed environmental outcomes.',
        'No real-world deployment or operational impact measurement is claimed.',
      ],
      gallery: [
        {
          image: '/images/projects/satria-posko.jpg',
          displayImage: '/images/projects/satria-posko.webp',
          alt: 'Original before and after comparison of the observation post materials and environment in the Satria Gambut game',
          width: 1600,
          height: 490,
          label: 'Observation post · before and after',
          caption: 'Authentic repository development comparison showing an environment/material update.',
          source: 'https://github.com/AlGibran18/ProjekAkhir-KomGraf-SatriaGambut/blob/main/.github/previews/material-posko.jpg',
        },
      ],
      sources: [
        {
          label: 'Game overview, features, and team credits',
          href: 'https://github.com/AlGibran18/ProjekAkhir-KomGraf-SatriaGambut/blob/main/README.md',
        },
        {
          label: 'Grid simulation contribution',
          href: 'https://github.com/AlGibran18/ProjekAkhir-KomGraf-SatriaGambut/commit/0a6c438',
        },
        {
          label: 'Mission telemetry integration',
          href: 'https://github.com/AlGibran18/ProjekAkhir-KomGraf-SatriaGambut/commit/401f29c',
        },
        {
          label: 'Cinematic menu contribution',
          href: 'https://github.com/AlGibran18/ProjekAkhir-KomGraf-SatriaGambut/commit/cabbb8b',
        },
        {
          label: 'Crew, helicopter, and graphics update',
          href: 'https://github.com/AlGibran18/ProjekAkhir-KomGraf-SatriaGambut/commit/ebb8226',
        },
        {
          label: 'Headless gameplay regression contribution',
          href: 'https://github.com/AlGibran18/ProjekAkhir-KomGraf-SatriaGambut/commit/ccce4e4',
        },
      ],
    },
  },
  {
    number: '04',
    title: 'Panenku',
    subtitle: 'Farm-to-buyer Android marketplace and transaction backend',
    category: 'ANDROID / BACKEND · TEAM PROJECT',
    status: 'ACADEMIC MVP',
    type: 'Team academic project',
    role: 'Backend lead · Stock & checkout',
    description: 'An Android marketplace MVP integrating a Kotlin/Spring Boot REST backend with PostgreSQL, focused on consistent product stock, checkout totals, order creation, and buyer/farmer commerce workflows.',
    stack: ['Kotlin', 'Spring Boot', 'REST API', 'PostgreSQL', 'Jetpack Compose', 'Flyway', 'Docker', 'MinIO'],
    href: 'https://github.com/AlGibran18/Panenku/tree/feature/gibran-integrasi-bugfix',
    theme: 'panenku',
    preview: {
      image: '/images/projects/panenku-logo.png',
      alt: 'Original Panenku Android app logo with produce and a mobile phone motif',
      width: 180,
      height: 156,
      label: 'Original project branding · Android repository',
      caption: 'The original image asset used by the Panenku Android application. A runtime screenshot has not yet been provided.',
      source: 'https://github.com/AlGibran18/Panenku/blob/feature/gibran-integrasi-bugfix/android-app/app/src/main/res/drawable-nodpi/logo_panenku.png',
    },
    caseStudy: {
      problem: 'Agricultural products can have fractional quantities, limited stock, changing prices, and pickup or delivery constraints. Concurrent checkouts and network retries must not create duplicate orders, oversell inventory, or silently alter the buyer’s approved transaction total.',
      approach: [
        {
          title: 'Layered transaction backend',
          description: 'Use Kotlin/Spring Boot REST endpoints and PostgreSQL transactions. The checkout service locks relevant rows, validates catalog and fulfillment information, saves orders/items/reservations atomically, and protects retry handling with an idempotency key.',
        },
        {
          title: 'Server-authoritative checkout',
          description: 'Calculate item subtotals, delivery fee, and the configured transaction limit on the server with precise monetary/quantity types. A signed quote links preview and confirmation, while immutable snapshots preserve the original order facts.',
        },
        {
          title: 'Integration with Android flows',
          description: 'Connect backend catalog, cart, scheduling, and checkout contracts to the Android client; handle stock recovery and changed checkout details through explicit server responses and review flows.',
        },
      ],
      contributionHeading: 'My contribution',
      contributionIntro: 'I was the backend lead for F2 (stock reservation) and F4 (checkout calculation). The course task assignment establishes that scope; authored backend commits also document additional F1–F4 implementation and integration work.',
      contributions: [
        'Developed atomic checkout and stock reservation, server-side totals and transaction-limit validation, immutable order snapshots, and safe retry handling.',
        'Implemented backend portions of F1 product/catalog support, F2 cart/reorder flows, F3 schedule validation and rescheduling, and F4 signed checkout preview and confirmation.',
        'Integrated commerce REST contracts with the Android team and resolved cart recovery, checkout review, and fulfillment stock issues. This scope is backend-focused; shared UI and other team modules remain team work.',
      ],
      metrics: [
        {
          value: 'F2 + F4',
          label: 'Primary backend scope',
          detail: 'Stock reservation and checkout',
        },
        {
          value: '71',
          label: 'Documented Android tests',
          detail: 'Passing tests in integration report, 20 Nov 2026',
        },
        {
          value: '38',
          label: 'Documented HTTP checks',
          detail: 'Isolated PostgreSQL integration report',
        },
      ],
      results: 'The integration branch documents an Android client connected to Spring Boot REST endpoints for catalog, cart, checkout, orders, and related flows. Its 20 November 2026 validation report records 71 Android tests passing and 38 HTTP requests/expected guards verified with an isolated PostgreSQL backend, including a retry returning the same order ID. These are documented project results, not a fresh test run or production evidence.',
      limitations: [
        'This is an academic MVP on an integration branch, not a publicly deployed marketplace.',
        'The documented verification used local fixtures and did not fully verify MinIO product photos, every emulator UI flow against the backend, or the complete Docker Compose stack in that session.',
        'Payments and refund transfers are manually verified; no automatic bank verification, actual transaction volume, or customer usage is claimed.',
      ],
      gallery: [
        {
          image: '/images/projects/panenku-checkout-diagram.jpg',
          displayImage: '/images/projects/panenku-checkout-diagram.webp',
          alt: 'Original Panenku checkout and atomic stock reservation flowchart: validations, signed total review, database locks, stock checks, commit or rollback, and post-checkout transitions',
          width: 4236,
          height: 3684,
          label: 'Original checkout & stock-reservation design',
          caption: 'The original course design diagram for checkout and atomic stock reservation. Open the full-size image to inspect the validation, transaction, and rollback branches.',
        },
      ],
      sources: [
        {
          label: 'Active integration branch',
          href: 'https://github.com/AlGibran18/Panenku/tree/feature/gibran-integrasi-bugfix',
        },
        {
          label: 'Backend README with feature ownership',
          href: 'https://github.com/AlGibran18/Panenku/blob/feature/gibran-integrasi-bugfix/backend/README.md',
        },
        {
          label: 'Checkout transaction service',
          href: 'https://github.com/AlGibran18/Panenku/blob/feature/gibran-integrasi-bugfix/backend/src/main/kotlin/com/panenku/backend/modules/pembeli/service/CheckoutService.kt',
        },
        {
          label: 'Signed checkout confirmation contribution',
          href: 'https://github.com/AlGibran18/Panenku/commit/1e1a38d',
        },
        {
          label: 'F1–F4 integration and recovery fixes',
          href: 'https://github.com/AlGibran18/Panenku/commit/db2e615',
        },
        {
          label: 'Documented integration validation',
          href: 'https://github.com/AlGibran18/Panenku/blob/feature/gibran-integrasi-bugfix/docs/VALIDASI_INTEGRASI.md',
        },
      ],
    },
  },
];

// Published work by other teams, labelled as a review wherever it appears beside Gibran's own projects.
export const reviews = [
  {
    number: '05',
    title: 'CountVision Review',
    subtitle: 'Technical review of image preprocessing for grape counting',
    category: 'COMPUTER VISION · RESEARCH REVIEW',
    status: 'PUBLISHED TEAM STUDY',
    type: 'Review of published team research',
    role: 'Documentation & results review',
    description: 'An evidence-based review of a team\'s YOLO11n experiment comparing image preprocessing methods for grape detection and counting, using the published split-level results.',
    stack: ['Python', 'YOLO11n', 'OpenCV', 'Computer Vision', 'Evaluation Metrics'],
    href: 'https://github.com/AnizaHelwa/CountVision',
    theme: 'countvision',
    preview: {
      image: '/images/projects/countvision-demo.jpg',
      displayImage: '/images/projects/countvision-demo.webp',
      alt: 'Team repository demo output showing grapes detected with YOLO bounding boxes and confidence scores',
      width: 768,
      height: 1079,
      label: 'Original detection demo · team repository',
      caption: 'Original single-photo P4 demo output from the CountVision research team, credited to the owning repository.',
      source: 'https://github.com/AnizaHelwa/CountVision/blob/main/M3/demo_output/grape_006_jpg.rf.49e9c296ee6b6acb644568a30ebd490f_P4_demo.jpg',
    },
    caseStudy: {
      problem: 'Counting individual grapes in images is challenging when fruits overlap or lighting and contrast vary. The published project compares preprocessing options to understand their effect on detection quality and counting accuracy.',
      approach: [
        {
          title: 'Review the experiment design',
          description: 'The team created a scene-separated train/validation/test dataset and trained YOLO11n for five preprocessing variants. P0 is the resized baseline, P1 uses Gaussian blur, P2 uses CLAHE, and P3/P4 combine more operations.',
        },
        {
          title: 'Compare detection and counting separately',
          description: 'Review F1 based on bounding-box matching alongside MAE in grapes per photo. A correct total count can still conceal extra or missed detections.',
        },
        {
          title: 'Cross-check the published results',
          description: 'Compare the test rows in the repository CSV across all five variants, distinguishing the standalone CLAHE variant from the combined-filter P4 demo configuration.',
        },
      ],
      contributionHeading: 'Review scope & attribution',
      contributionIntro: 'This entry is a case-study review of published team work. The original README credits Aniza Helwa Mahanani for M1, Alyaa Rahma Nabilah for M2, and Ifka Rosmalita for M3. It does not identify an implementation role for Gibran.',
      contributions: [
        'The review summarizes the team\'s documented preprocessing and evaluation setup and compares the recorded P0–P4 metrics.',
        'It separates standalone CLAHE (P2) from the combined preprocessing of P4 and distinguishes detection F1 from counting error.',
        'The dataset, model training, code, and visual outputs remain attributed to the original CountVision team.',
      ],
      metrics: [
        {
          value: '99.19%',
          label: 'P4 test F1',
          detail: 'Reported team result',
        },
        {
          value: '0.125',
          label: 'P4 test MAE',
          detail: 'Grapes per photo',
        },
        {
          value: '24',
          label: 'Test photos',
          detail: '429 annotated grapes',
        },
      ],
      results: 'The original team CSV reports P0 test F1 of 97.24% and MAE 0.583. The standalone CLAHE P2 variant obtained 99.07% precision, 98.83% recall, 98.95% F1, and MAE 0.375. P4, which combines gamma, CLAHE, bilateral filtering, and sharpening, achieved 99.19% F1 and MAE 0.125 in the 24-photo test split. These are team experiment results, not independently rerun measurements in this portfolio.',
      limitations: [
        'Only 24 test photos and one training seed are documented. Generalization to new varieties, illumination, backgrounds, and cameras is not established.',
        'The combined-filter P4 experiment does not isolate the effect of each preprocessing operation.',
        'The team selected P4 for its demo after inspecting comparative results. A confirmatory experiment should preselect using validation and evaluate on genuinely unused test data.',
      ],
      gallery: [
        {
          image: '/images/projects/countvision-mae-comparison.png',
          chart: 'countingError',
          alt: 'Horizontal bar chart of counting MAE for YOLO11n P0–P4 test variants, highlighting P4 at 0.125 grapes per photo',
          width: 1245,
          height: 795,
          label: 'Counting error comparison · chart from team CSV',
          caption: 'A portfolio chart constructed from the original published test rows, preserving the team attribution and measurement units.',
          source: 'https://github.com/AnizaHelwa/CountVision/blob/main/M3/hasil_semua_foto/ringkasan_per_split.csv',
        },
      ],
      sources: [
        {
          label: 'Original team README and contribution credits',
          href: 'https://github.com/AnizaHelwa/CountVision/blob/main/README.md',
        },
        {
          label: 'Published split-level evaluation CSV',
          href: 'https://github.com/AnizaHelwa/CountVision/blob/main/M3/hasil_semua_foto/ringkasan_per_split.csv',
        },
        {
          label: 'Original P4 demo output',
          href: 'https://github.com/AnizaHelwa/CountVision/tree/main/M3/demo_output',
        },
      ],
    },
  },
];

// Large cards at the top of the work section. `metrics` selects entries from caseStudy.metrics.
export const featuredProjects = [
  { title: 'MachineGuard AI', metrics: [0, 1] },
  { title: 'Panenku', metrics: [1, 2], visual: 'gallery' },
  { title: 'Satria Gambut', metrics: [1, 0] },
].map(({ title, metrics, visual }) => {
  const project = projects.find(item => item.title === title);
  return {
    project,
    asset: visual === 'gallery' ? project.caseStudy.gallery[0] : project.preview,
    metrics: metrics.map(index => project.caseStudy.metrics[index]),
  };
});
