export const profile = {
  name: 'Mochammad Fani Al Gibran',
  shortName: 'Fani Al Gibran',
  location: 'Indonesia',
  availability: 'Open to internship opportunities',
  introduction: 'I am an Informatics Engineering student who enjoys turning ideas into clear, thoughtful, and responsive digital experiences.',
  about: 'My main interest is frontend development: shaping interfaces, translating design into usable experiences, and paying attention to the details that make a product feel intuitive. I also enjoy exploring software engineering and building projects across web, data, and AI.',
  github: 'https://github.com/AlGibran18',
  linkedin: 'https://www.linkedin.com/in/mochammad-fani-al-gibran-a8742b322/',
};

export const experiences = [
  { number: '01', period: '2024 — PRESENT', title: 'Informatics Engineering Student', organization: 'Universitas Brawijaya', description: 'Building a foundation in programming, software engineering, databases, and the development of digital products.', type: 'Education' },
  { number: '02', period: 'ORGANIZATIONAL EXPERIENCE', title: 'Committee Member', organization: 'Department Orientation', description: 'Contributed as part of the organizing committee, collaborating with other members to support departmental orientation activities.', type: 'Organization' },
];

export const skillGroups = [
  { label: 'FRONTEND DEVELOPMENT', description: 'Building responsive interfaces and translating design into the browser.', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'] },
  { label: 'PROGRAMMING', description: 'Languages used across academic and personal software projects.', skills: ['Python', 'Java', 'PHP', 'Kotlin'] },
  { label: 'FRAMEWORKS & DATA', description: 'Application frameworks, databases, and data tools.', skills: ['Laravel', 'FastAPI', 'PostgreSQL', 'MySQL'] },
  { label: 'ENGINEERING & TOOLS', description: 'Tools and practices that support the development workflow.', skills: ['Git', 'GitHub', 'Figma', 'Docker', 'MLflow'] },
];

export const projects = [
  { number: '01', title: 'MachineGuard AI', category: 'AI / MLOPS PLATFORM', status: 'IN DEVELOPMENT', description: 'A predictive-maintenance platform that evaluates machine-failure risk from operating-condition data, with a reproducible model benchmark and a path from experiments to model serving.', focus: 'Predictive maintenance, model evaluation, inference API, experiment tracking, and monitoring.', stack: ['Python', 'FastAPI', 'XGBoost', 'MLflow', 'Docker'], href: 'https://github.com/AlGibran18/MachineGuard-AI', visual: 'machineguard' },
  { number: '02', title: 'Jakarta PM2.5 Forecasting', category: 'MLOPS / DATA SCIENCE', status: 'PROJECT', description: 'A reproducible MLOps pipeline for short-term PM2.5 forecasting in Jakarta, estimating concentration three hours ahead from current conditions and the previous six hours of data.', focus: 'Temporal feature engineering, model training, data versioning, model registry, API serving, and observability.', stack: ['Python', 'XGBoost', 'DVC', 'MLflow', 'Docker Compose'], href: 'https://github.com/AlGibran18/jakarta-pm25-forecasting-mlops', visual: 'airquality' },
  { number: '03', title: 'CountVision Review', category: 'COMPUTER VISION · TEAM PROJECT', status: 'ACADEMIC PROJECT', description: 'A computer-vision experiment comparing image-preprocessing approaches for object counting with YOLO11n, evaluated through precision, recall, F1-score, and MAE.', focus: 'Object detection, image enhancement, experimental comparison, and metric-based evaluation.', stack: ['Python', 'YOLO11n', 'OpenCV'], href: 'https://github.com/AnizaHelwa/CountVision', visual: 'countvision' },
  { number: '04', title: 'Satria Gambut', category: '3D SIMULATION / GAME', status: 'ACADEMIC PROJECT', description: 'An educational 3D simulation about peatland-fire risk monitoring and response, where players plan operations and handle surface fires as well as underground peat embers.', focus: '3D environment, interactive simulation, risk visualization, and gameplay systems.', stack: ['Godot Engine', 'GDScript', '3D Graphics'], href: 'https://github.com/AlGibran18/ProjekAkhir-KomGraf-SatriaGambut', visual: 'satria' },
];

export const navigation = [
  { label: 'About', href: '#about' }, { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' }, { label: 'Projects', href: '#work' }, { label: 'Contact', href: '#contact' },
];
