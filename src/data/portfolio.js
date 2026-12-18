/**
 * Single source of truth for Abhijit Paul's portfolio.
 * To add future assets, simply append their URL to PRELOAD_ASSETS (or attach to projects/certs)
 * and the Traffic-Light Preloader will automatically track them.
 */

export const PROFILE = {
  firstName: 'Abhijit',
  lastName: 'Paul',
  displayWord: 'PAUL',
  monogram: 'AP.',
  tagline: 'ML Engineer · Systems & Full Stack Developer',
  location: 'Vijayawada, India',
  university: 'KL University',
  degree: 'B.Tech in Computer Science & Engineering',
  duration: 'Aug 2024 – May 2028',
  cgpa: '9.2 / 10',
  sem1Peak: '9.9',
  email: 'abhihijit101@gmail.com',
  phone: '+91 8415972348',
  github: 'https://github.com/ABHIJITPAUL-2004',
  linkedin: 'https://linkedin.com/in/abhijit-paul-9a5b7b353',
  leetcode: 'https://leetcode.com/u/kl2400032519/',
  leetcodeHandle: 'kl2400032519',
  codechefHandle: 'abhijit_32519',
  codechefRating: '1400+',
  dsaCount: '300+',
  languages: ['English', 'Hindi', 'Bengali', 'Japanese'],
  bio: 'Engineering intelligent systems at the intersection of computer vision, distributed Spring Boot microservices, and sharp React interfaces.',
  coursework: [
    'Data Structures & Algorithms',
    'DBMS',
    'Operating Systems',
    'Computer Networks',
    'Cloud Computing',
    'Data Analytics',
    'Full Stack Development',
    'Microservices',
  ],
};

/**
 * Helper to resolve public/ assets cleanly on both localhost and GitHub Pages (/Portfolio/)
 */
const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const HERO_MEDIA = {
  suitCutout: asset('assets/optimized/hero-paul-suit-cutout.webp'),
  cvCutout: asset('assets/optimized/hero-paul-cv-cutout.webp'),
  suitFallback: asset('assets/hero-paul-suit.png'),
  cvFallback: asset('assets/hero-paul-cv-overlay.png'),
  finale: asset('assets/optimized/finale-vision.webp'),
};

export const EXPERIENCE = [
  {
    role: 'AI–ML Virtual Intern',
    organization: 'AICTE, Google for Developers & EduSkills',
    period: 'June 2026 – Aug 2026',
    location: 'Remote · Vijayawada, India',
    highlights: [
      'Completed intensive training in deep learning, computer vision, and end-to-end ML deployment pipelines.',
      'Trained TensorFlow CNNs for image classification and engineered TensorFlow Lite object detection models for edge deployment.',
    ],
    tags: ['TensorFlow', 'TFLite', 'Deep Learning', 'Computer Vision', 'Edge AI'],
  },
];

export const SKILLS = [
  {
    title: 'Languages',
    items: ['Java', 'Python', 'SQL', 'C', 'C++', 'JavaScript'],
  },
  {
    title: 'Frameworks & Libraries',
    items: ['Spring Boot', 'FastAPI', 'React', 'Node.js', 'TensorFlow', 'Scikit-learn'],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Developer Tools',
    items: ['Git', 'GitHub', 'Docker', 'Linux'],
  },
  {
    title: 'Core Domains',
    items: ['DSA', 'REST APIs', 'DBMS', 'Machine Learning', 'Computer Vision', 'Microservices'],
  },
];

/**
 * Exact project selection requested by Abhijit Paul:
 * StackSave, CinePass (Backend), GriHom (both repos), ReactFarm, AgriCraft, Doctor Appointment.
 * Rule: Live Vercel link featured as primary button if available; otherwise direct GitHub link.
 */
export const PROJECTS = [
  {
    id: 'stacksave',
    index: '01',
    title: 'StackSave',
    subtitle: 'AI Spend Audit SaaS MVP',
    year: '2026',
    category: 'Full Stack · SaaS',
    image: asset('assets/optimized/project-fintrack.webp'),
    fallbackImage: asset('assets/project-fintrack.png'),
    accent: '#1d4ed8',
    summary:
      'An AI spend audit SaaS platform built for startups to track, analyze, and uncover hidden overspending across ChatGPT, Claude, Cursor, GitHub Copilot, Gemini, OpenAI API, and Anthropic API.',
    highlights: [
      'Audits multi-vendor AI subscriptions & API spend from one clean interface.',
      'Deployed live on Vercel for instant startup usage and interactive walkthroughs.',
    ],
    stack: ['JavaScript', 'React', 'SaaS Architecture', 'Analytics', 'Vercel'],
    liveUrl: 'https://stacksave-mu.vercel.app',
    links: [
      {
        label: 'Live on Vercel',
        url: 'https://stacksave-mu.vercel.app',
        primary: true,
        type: 'live',
      },
      {
        label: 'GitHub Repo',
        url: 'https://github.com/ABHIJITPAUL-2004/stacksave',
        primary: false,
        type: 'github',
      },
    ],
    metricLabel: 'Deployment',
    metricValue: 'Live MVP',
  },
  {
    id: 'cinepass',
    index: '02',
    title: 'CinePass',
    subtitle: 'Distributed Cinema Booking Backend',
    year: '2026',
    category: 'Backend · Microservices',
    image: asset('assets/optimized/project-cinepass.webp'),
    fallbackImage: asset('assets/project-cinepass.png'),
    accent: '#1d4ed8',
    summary:
      'Microservices-based cinema ticket booking backend engineered with Java Spring Boot and Service-Oriented Architecture (SOA) — featuring domain services, API Gateway, and Netflix Eureka discovery.',
    highlights: [
      'Implemented 10-minute seat locks with automatic expiration to prevent race conditions.',
      'Secured services with JWT authentication, role-based access control, and PostgreSQL persistence.',
    ],
    stack: ['Java', 'Spring Boot', 'API Gateway', 'Netflix Eureka', 'JWT', 'PostgreSQL'],
    liveUrl: null,
    links: [
      {
        label: 'GitHub Repo',
        url: 'https://github.com/ABHIJITPAUL-2004/Cinepass-Backend',
        primary: true,
        type: 'github',
      },
    ],
    metricLabel: 'Seat Lock TTL',
    metricValue: '10 MIN',
  },
  {
    id: 'grihom',
    index: '03',
    title: 'GriHom',
    subtitle: 'Smart Home Value Booster',
    year: '2026',
    category: 'Full Stack · Java + Web',
    image: asset('assets/optimized/finale-vision.webp'),
    fallbackImage: asset('assets/finale-vision.png'),
    accent: '#1d4ed8',
    summary:
      '“Don’t just sell a house. Sell potential.” A data-backed web platform helping Indian homeowners identify high-ROI home improvements before listing, backed by a dedicated Java service layer.',
    highlights: [
      'Dual-repository architecture separating the user-facing web app and dedicated Java backend.',
      'Tailored around practical Indian real-estate renovation insights and transparent ROI scoring.',
    ],
    stack: ['Java', 'REST APIs', 'Frontend Web', 'Property Analytics'],
    liveUrl: null,
    links: [
      {
        label: 'Frontend Repo',
        url: 'https://github.com/ABHIJITPAUL-2004/GriHom',
        primary: true,
        type: 'github',
      },
      {
        label: 'Backend Repo',
        url: 'https://github.com/ABHIJITPAUL-2004/GriHom-Backend',
        primary: false,
        type: 'github',
      },
    ],
    metricLabel: 'Architecture',
    metricValue: '2 REPOS',
  },
  {
    id: 'reactfarm',
    index: '04',
    title: 'ReactFarm',
    subtitle: 'Farmers Marketplace Platform',
    year: '2025',
    category: 'Frontend · React',
    image: asset('assets/optimized/project-agricraft.webp'),
    fallbackImage: asset('assets/project-agricraft.png'),
    accent: '#1d4ed8',
    summary:
      'A global marketplace web application built for farmers to showcase and trade value-added agricultural goods directly with buyers using a clean React 18, Vite 7, and Material UI architecture.',
    highlights: [
      'Fast component-driven storefront powered by React 18, Vite 7, and MUI.',
      'Designed around crisp navigation, product discovery, and direct farmer-to-buyer flows.',
    ],
    stack: ['React 18', 'Vite 7', 'Material UI', 'JavaScript'],
    liveUrl: null,
    links: [
      {
        label: 'GitHub Repo',
        url: 'https://github.com/ABHIJITPAUL-2004/ReactFarm',
        primary: true,
        type: 'github',
      },
    ],
    metricLabel: 'Domain',
    metricValue: 'AgriTech',
  },
  {
    id: 'agricraft',
    index: '05',
    title: 'AgriCraft',
    subtitle: 'Value-Added Farm Goods E-Commerce',
    year: '2025',
    category: 'Full Stack · AgriTech',
    image: asset('assets/optimized/project-agricraft.webp'),
    fallbackImage: asset('assets/project-agricraft.png'),
    accent: '#1d4ed8',
    summary:
      'An evolved agriculture-focused e-commerce platform connecting farmers directly with global buyers, featuring role-based workflows across Farmer, Buyer, and Admin accounts with responsive UI.',
    highlights: [
      'Structured product catalog, order management, and role-based access control.',
      'Built to bridge rural farm producers with modern digital commerce.',
    ],
    stack: ['React', 'Vite', 'Material UI', 'Node.js', 'MongoDB'],
    liveUrl: null,
    links: [
      {
        label: 'GitHub Repo',
        url: 'https://github.com/ABHIJITPAUL-2004/AgriCraft',
        primary: true,
        type: 'github',
      },
    ],
    metricLabel: 'Access Control',
    metricValue: '3 ROLES',
  },
  {
    id: 'doctor-appointment',
    index: '06',
    title: 'Doctor Appointment',
    subtitle: 'Personalized Patient Care Portal',
    year: '2025',
    category: 'Full Stack · HealthTech',
    image: asset('assets/optimized/project-railway-rust.webp'),
    fallbackImage: asset('assets/project-railway-rust.png'),
    accent: '#1d4ed8',
    summary:
      'A streamlined healthcare scheduling web application focused on personalized patient care and service discovery, built with React and Vite for fast appointment browsing and booking flows.',
    highlights: [
      'Clean patient-first scheduling UX built on modern React + Vite tooling.',
      'Structured for quick specialist discovery and responsive mobile booking.',
    ],
    stack: ['React', 'Vite', 'JavaScript', 'UI / UX'],
    liveUrl: null,
    links: [
      {
        label: 'GitHub Repo',
        url: 'https://github.com/ABHIJITPAUL-2004/Doctor-Appointment',
        primary: true,
        type: 'github',
      },
    ],
    metricLabel: 'Focus',
    metricValue: 'Care UX',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'aws-ccp',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Jul 2026',
    image: asset('assets/optimized/cert-aws.webp'),
    fallbackImage: asset('assets/cert-aws.png'),
    // Paste your Credly/AWS badge URL from your resume PDF here
    verifyUrl: '',
    badgeLabel: 'Cloud Foundation',
  },
  {
    id: 'nvidia-dli',
    title: 'Fundamentals of Deep Learning',
    issuer: 'NVIDIA Deep Learning Institute',
    date: 'Feb 2026',
    image: asset('assets/optimized/cert-nvidia.webp'),
    fallbackImage: asset('assets/cert-nvidia.png'),
    verifyUrl: 'https://learn.nvidia.com/certificates?id=85IJM8mjSJKlhS0D_92eYA',
    badgeLabel: 'Deep Learning',
  },
  {
    id: 'ibm-ml',
    title: 'IBM Machine Learning Specialization',
    issuer: 'IBM via Coursera',
    date: 'Oct 2025',
    image: asset('assets/optimized/cert-ibm-ml.webp'),
    fallbackImage: asset('assets/cert-ibm-ml.png'),
    verifyUrl: 'https://www.coursera.org/account/accomplishments/specialization/0L6G59SFRP3B',
    badgeLabel: 'Machine Learning',
  },
  {
    id: 'postgres',
    title: 'PostgreSQL for Everybody Specialization',
    issuer: 'University of Michigan · Coursera',
    date: 'Nov 2025',
    image: asset('assets/optimized/cert-postgresql.webp'),
    fallbackImage: asset('assets/cert-postgresql.png'),
    verifyUrl: 'https://www.coursera.org/account/accomplishments/specialization/3CH28P1J9SU6',
    badgeLabel: 'Databases',
  },
  {
    id: 'os',
    title: 'Introduction to Operating Systems',
    issuer: 'Coursera Specialization',
    date: 'Oct 2025',
    image: asset('assets/optimized/cert-os.webp'),
    fallbackImage: asset('assets/cert-os.png'),
    verifyUrl: 'https://www.coursera.org/account/accomplishments/specialization/0G90LY7ESEHY',
    badgeLabel: 'Systems',
  },
];

export const LEADERSHIP_AND_RESEARCH = {
  leadRole: {
    title: 'Lead, Research & Development',
    org: 'Startup Society · KL University',
    period: 'Aug 2024 – Dec 2025',
    summary:
      'Leading R&D exploration, technical prototyping, and peer engineering initiatives across emerging AI, systems, and web technologies.',
  },
  paper: {
    title:
      'Rust Detection in Railway Infrastructure Using Image Visualization and Deep Learning Techniques (2020–2026)',
    status: 'Under Review · International Conference',
    program: 'KL University Honors Research Program',
    summary:
      'Evaluated 9 Traditional CV, CNN, and VLM models on a shared 150-image Golden Test Set — achieving 95.95% F1-score, 92%+ CNN validation accuracy on 2,000+ images (3× augmentation), 70% inspection improvement, and <200ms automated inference latency.',
    repoUrl: 'https://github.com/ABHIJITPAUL-2004/railway-rust-detection-comparative-study',
  },
};

export const ACHIEVEMENTS = [
  {
    category: 'Hackathon',
    title: 'Smart India Hackathon',
    metric: 'National Selection',
    detail: 'Team Leader for Smart India Hackathon — achieved national-level selection (2025).',
    link: 'https://github.com/ABHIJITPAUL-2004/SmartINDIAhackathon',
  },
  {
    category: 'Verified Badge',
    title: 'SAS BITATHON',
    metric: 'Credly · 2025',
    detail: 'Earned Credly Verified Badge at the SAS BITATHON competition.',
    link: '', // Paste Credly URL here
  },
  {
    category: 'Hackathon',
    title: 'Visa 24-Hour AI Hackathon',
    metric: 'IIT Madras',
    detail: 'Competed in the intensive Visa 24-Hour AI Hackathon hosted at IIT Madras.',
  },
  {
    category: 'Competitive Coding',
    title: 'CodeChef & LeetCode',
    metric: '1400+ · 300+ DSA',
    detail:
      'CodeChef rating 1400+ (abhijit_32519) and 300+ DSA problems solved across arrays, strings, DP, trees, and graphs.',
  },
  {
    category: 'Academic',
    title: 'Academic Excellence',
    metric: '9.9 Peak CGPA',
    detail: 'Scored 9.9 CGPA in Semester 1 with a 9.2 / 10 cumulative CGPA at KL University.',
  },
  {
    category: 'Language',
    title: 'Cambridge Linguaskill',
    metric: 'B2 Proficiency',
    detail: 'Internationally recognized upper-intermediate English fluency alongside Hindi, Bengali, and Japanese.',
  },
];

export const TELEMETRY_STATS = [
  { value: '9.2', label: 'Cumulative CGPA' },
  { value: '95.95%', label: 'Research F1-Score' },
  { value: '<200ms', label: 'Inference Latency' },
  { value: '1400+', label: 'CodeChef Rating' },
  { value: '300+', label: 'DSA Problems' },
];

/**
 * Dynamically assembled asset manifest for the Traffic-Light Preloader.
 * Any new hero, project, or certification image added above is automatically tracked!
 */
export const PRELOAD_ASSETS = Array.from(
  new Set([
    HERO_MEDIA.suitCutout,
    HERO_MEDIA.cvCutout,
    HERO_MEDIA.finale,
    ...PROJECTS.map((p) => p.image),
    ...CERTIFICATIONS.map((c) => c.image),
  ])
);
