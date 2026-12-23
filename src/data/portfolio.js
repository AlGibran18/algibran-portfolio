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
    subtitle: 'Short-term forecasting with a reproducible MLOps pipeline',
    category: 'MLOPS / DATA SCIENCE',
    status: 'SIMULATION BENCHMARK',
    type: 'Independent project',
    role: 'End-to-end MLOps developer',
    description: 'An end-to-end MLOps proof of concept for predicting PM2.5 concentration three hours ahead, with temporal evaluation, dataset lineage, model serving, and observability.',
    stack: ['Python', 'XGBoost', 'DVC', 'MLflow', 'Docker Compose', 'GitHub Actions', 'Prometheus', 'Grafana'],
    href: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops',
    theme: 'airquality',
    preview: {
      image: '/images/projects/jakarta-pm25-test-mae.png',
      chart: 'pm25Error',
      alt: 'Bar chart comparing test MAE of persistence baseline 4.56 and selected XGBoost 1.92 micrograms per cubic meter on simulated data',
      width: 1245,
      height: 795,
      label: 'Forecast error · chart from repository metrics',
      caption: 'A portfolio visualization of the exact recorded simulation results in the repository experiment metadata, not an operational air-quality measurement.',
      source: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/blob/main/docs/experiments.json',
    },
    caseStudy: {
      problem: 'Short-horizon pollution forecasts depend on past measurements, and ordinary random train/test splits can leak temporal information. The project demonstrates how to build and evaluate a reproducible forecasting pipeline using appropriately ordered data.',
      approach: [
        {
          title: 'Temporal data pipeline',
          description: 'Create hourly windows from current readings and the previous six hours, with a target three hours ahead. Track source provenance and separate actual ingestion support from the clearly labeled demonstration simulation.',
        },
        {
          title: 'Leakage-aware evaluation',
          description: 'Use a chronological split with three-hour purges at both boundaries. Compare XGBoost configurations against persistence and choose the active model using validation RMSE before reporting final test metrics.',
        },
        {
          title: 'Reproducible serving and observability',
          description: 'Use DVC to track dataset versions, MLflow for experiments and model registry, and GitHub Actions for validation. Compose provides inference services, with Prometheus and Grafana monitoring and a three-replica serving exercise.',
        },
      ],
      contributionHeading: 'My contribution',
      contributionIntro: 'I built this project independently, including temporal feature engineering, evaluation, model lifecycle, and serving infrastructure.',
      contributions: [
        'Implemented data ingestion/provenance, lag features, target construction, and a purged chronologically ordered evaluation protocol.',
        'Built the DVC and MLflow workflow, automated validation and model registry promotion with reproducibility checks.',
        'Containerized model serving and added Prometheus/Grafana instrumentation, traffic replay, and replica smoke checks.',
      ],
      metrics: [
        {
          value: '1.92 µg/m³',
          label: 'Test MAE',
          detail: 'Selected XGBoost; simulated data',
        },
        {
          value: '2.33 µg/m³',
          label: 'Test RMSE',
          detail: '65 held-out simulated windows',
        },
        {
          value: '0.8631',
          label: 'Test R²',
          detail: 'Simulation benchmark only',
        },
      ],
      results: 'The recorded dataset contains 336 raw simulated hours and 327 complete windows, with 191 training, 65 validation, and 65 test samples after two purges. The active 200-tree XGBoost run had validation RMSE 2.443, test MAE 1.916, and test RMSE 2.327. The persistence baseline had test MAE 4.561. The README also documents 40 tests and Docker Compose integration validation.',
      limitations: [
        'The published benchmark dataset is simulated. Its metrics demonstrate pipeline behavior and reproducibility, not forecast accuracy on actual Jakarta measurements.',
        'Actual ingestion support is limited to a specified Jakarta coordinate; broader geographic and temporal validation is still needed.',
        'The serving exercise uses explicit per-replica requests, not an operational load balancer, autoscaling deployment, or measured production capacity.',
      ],
      gallery: [
        {
          image: '/images/projects/jakarta-pm25-validation.png',
          chart: 'pm25Selection',
          alt: 'Horizontal bar chart of validation RMSE for four XGBoost candidates, highlighting run 2 as the minimum',
          width: 1245,
          height: 795,
          label: 'Model selection · validation RMSE',
          caption: 'Rendered from the repository experiment JSON, showing why the selected model was chosen on validation rather than test performance.',
          source: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/blob/main/docs/experiments.json',
        },
      ],
      sources: [
        {
          label: 'Architecture, evaluation, and serving README',
          href: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/blob/main/README.md',
        },
        {
          label: 'Selected model metadata',
          href: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/blob/main/docs/model_metadata.md',
        },
        {
          label: 'Recorded experiment results',
          href: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/blob/main/docs/experiments.json',
        },
        {
          label: 'Reproducibility and temporal evaluation contribution',
          href: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/commit/49e6963',
        },
        {
          label: 'Serving observability contribution',
          href: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops/commit/447d700',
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

// Published work by other teams, reviewed here and kept apart from Gibran's own projects.
export const reviews = [
  {
    number: 'REVIEW',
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
  // Shown as a card on phones only; larger screens present it in the project wheel.
  { title: 'Jakarta PM2.5 Forecasting', metrics: [0, 2], phoneOnly: true },
  { title: 'Panenku', metrics: [1, 2], visual: 'gallery' },
  { title: 'Satria Gambut', metrics: [1, 0] },
].map(({ title, metrics, visual, phoneOnly = false }) => {
  const project = projects.find(item => item.title === title);
  return {
    project,
    phoneOnly,
    asset: visual === 'gallery' ? project.caseStudy.gallery[0] : project.preview,
    metrics: metrics.map(index => project.caseStudy.metrics[index]),
  };
});
