/**
 * Central portfolio data — populated from Rahul Chahar's resume.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Rahul Chahar',
  displayName: 'Rahul Chahar',
  firstName: 'RAHUL',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A CHAHAR ORIGINAL',
  role: 'Software Engineer | Full Stack Web Developer',
  tagline: ['Software Engineer', 'Full Stack Web Developer', 'Next.js & TypeScript'],
  intro:
    'Software Engineer and Full Stack Web Developer with hands-on experience in building scalable web applications using Next.js, React.js, TypeScript, Node.js, Express.js, and MongoDB. Strong frontend engineering background with experience designing responsive user interfaces, implementing secure authentication systems, integrating RESTful APIs, and collaborating on AI-powered applications.',
  location: 'Delhi · Agra',
  phone: '+91 8433492905',
  email: 'rahul.s.chahr20004@gmail.com',
  links: {
    linkedin: 'http://www.linkedin.com/in/rahul-chahar-b95a34321',
    github: 'https://github.com/RahulChahar2004',
  },
  resumePdf: '/assets/Rahul_Chahar_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Rahul Chahar',
  },
  interests: ['Full-Stack Architecture', 'AI-Powered Web Apps', 'Frontend Performance & UI Systems'],
};

export type Education = {
  school: string;
  place?: string;
  degree: string;
  period?: string;
  score: string;
};

export const education: Education[] = [
  {
    school: 'Delhi Skills and Entrepreneurship University (DSEU)',
    degree: 'Bachelor of Technology (B.Tech.) — Computer Science & Engineering',
    period: 'Aug 2023 – Jun 2027',
    score: 'CGPA: 7.20 / 10',
  },
  {
    school: 'St. Queen Mary Public School',
    place: 'Agra',
    degree: 'Class XII (CBSE)',
    score: '76.4%',
  },
  {
    school: "St. George's College",
    place: 'Agra',
    degree: 'Class X (ICSE)',
    score: '87.6%',
  },
];

export const experience = [
  {
    company: 'InternPro',
    role: 'Web Development Intern',
    period: 'June 2025 – July 2025',
    points: [
      'Contributed to frontend development and UI enhancement of web applications during a six-week internship.',
      'Developed frontend modules for Vibe Bite, a music band website, while collaborating with a multi-member development team.',
      'Assisted with UI implementation, technical troubleshooting, and digital workflow improvements while meeting project deadlines.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  live?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'arthdrishti',
    title: 'ArthDrishti',
    year: 'Featured',
    genre: 'Explainable AI • FinTech • Full-Stack',
    logline: 'Explainable AI financial intelligence platform across 40+ responsive pages with Customer, Officer, and Admin portals.',
    stack: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Clerk'],
    build: [
      'Developed the complete frontend across 40+ responsive pages, including Customer, Officer, and Admin portals with role-based authentication.',
      'Built reusable UI components, KPI dashboards, analytics interfaces, charts, forms, and financial workflows using React and Next.js.',
      'Optimized frontend performance and resolved authentication, routing, overlay, and UI issues through lazy loading, image optimization, and iterative debugging.',
    ],
    features: [
      'Customer, Officer & Admin portals',
      'Role-based Clerk authentication',
      'KPI dashboards, analytics & charts',
      'Reusable UI components & financial workflows',
      'Lazy loading & image optimization',
    ],
    metrics: [
      { value: '40+', label: 'responsive pages' },
      { value: '3', label: 'role-based portals' },
      { value: 'KPI', label: 'dashboards & charts' },
      { value: 'Clerk', label: 'role-based auth' },
    ],
    github: 'https://github.com/RahulChahar2004/ArthDrishtii',
    palette: { from: '#0B2B26', via: '#7C4A0C', to: '#051F20', accent: '#FBBF24' },
    motif: 'flow',
  },
  {
    id: 'viraasat',
    title: 'Viraasat',
    year: 'Live',
    genre: 'Fashion E-Commerce • Full-Stack • Production',
    logline: 'Production-ready fashion e-commerce platform with catalog, search, filters, wishlist, cart, checkout, and Razorpay payments.',
    stack: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Clerk', 'Razorpay', 'Vercel'],
    build: [
      'Developed the complete frontend for a live fashion e-commerce platform with product catalog, search, filters, wishlist, cart, checkout, reviews, and user profile workflows.',
      'Integrated Clerk authentication and Razorpay payments, while collaborating on product, order, and user management features.',
      'Built reusable, responsive UI components and deployed the application on Vercel with a custom production domain.',
    ],
    features: [
      'Product catalog, search & filters',
      'Wishlist, cart, checkout & reviews',
      'Clerk authentication & user profiles',
      'Razorpay payment integration',
      'Deployed on Vercel (viraasatclothing.store)',
    ],
    metrics: [
      { value: 'Live', label: 'viraasatclothing.store' },
      { value: 'Razorpay', label: 'payment checkout' },
      { value: 'Clerk', label: 'auth & profiles' },
      { value: 'Vercel', label: 'production deploy' },
    ],
    github: 'https://github.com/RahulChahar2004/ECommerece-Frontend',
    live: 'https://viraasatclothing.store',
    palette: { from: '#051F20', via: '#0E5A6F', to: '#082528', accent: '#22D3EE' },
    motif: 'tenants',
  },
  {
    id: 'truthguard',
    title: 'TruthGuard',
    year: 'Featured',
    genre: 'AI • RAG • Detection Platform',
    logline: 'AI-powered fake news, spam, and deepfake detection platform consuming RAG-based fact-checking APIs.',
    stack: ['Next.js', 'React.js', 'Tailwind CSS', 'Python', 'MongoDB', 'JWT', 'Google OAuth'],
    build: [
      'Developed the complete frontend for fake news, spam, and deepfake detection workflows with API-driven interfaces.',
      'Integrated JWT and Google OAuth authentication and collaborated with AI/backend teams to consume RAG-based fact-checking and deepfake detection APIs.',
      'Built responsive interfaces, resolved frontend/API issues, and contributed to production deployment on Vercel.',
    ],
    features: [
      'Fake news, spam & deepfake detection',
      'RAG-based fact-checking APIs',
      'JWT & Google OAuth authentication',
      'Responsive API-driven workflows',
      'Production deployment on Vercel',
    ],
    metrics: [
      { value: 'RAG', label: 'fact-checking APIs' },
      { value: '3', label: 'detection workflows' },
      { value: 'OAuth', label: 'JWT & Google auth' },
      { value: 'Vercel', label: 'production deploy' },
    ],
    github: 'https://github.com/RahulChahar2004/TruthGuard',
    live: 'https://truth-guard-opal.vercel.app',
    palette: { from: '#051F20', via: '#4A1D7A', to: '#0B2B26', accent: '#C084FC' },
    motif: 'shield',
  },
  {
    id: 'vibebite-foodoscope',
    title: 'VibeBite',
    year: '2026',
    genre: 'Gen AI • RAG • Molecular Gastronomy',
    logline: 'AI culinary research engine bridging human moods and molecular gastronomy with Gemini 2.5 Flash, FlavorDB, and Foodoscope.',
    stack: ['Next.js', 'React', 'TypeScript', 'Gemini 2.5', 'Pinecone', 'Prisma', 'PostgreSQL', 'Clerk'],
    build: [
      'Built an AI-powered mood-to-molecule culinary RAG pipeline combining Gemini 2.5 Flash with FlavorDB molecular pairing and curated cultural food rules.',
      'Engineered a deterministic Foodoscope search engine with rate-limit-safe caching, scientific local filters, and health guards (low sodium, keto, vegan, high protein).',
      'Designed a responsive dark-mode Framer Motion UI with Clerk authentication and YouTube Music playlist pairing for Sonic Seasoning.',
    ],
    features: [
      'Mood-to-molecule Gemini 2.5 RAG pipeline',
      'FlavorDB molecular pairing matrix',
      'Foodoscope deep scan & health guards',
      'Sonic Seasoning YouTube integration',
      'Prisma + PostgreSQL + Pinecone + Clerk',
    ],
    metrics: [
      { value: 'RAG', label: 'Gemini 2.5 + Pinecone' },
      { value: 'FlavorDB', label: 'molecular pairing' },
      { value: 'Health', label: 'Kam Namak & diet guards' },
      { value: 'IIITD', label: 'Foodoscope hackathon' },
    ],
    github: 'https://github.com/RahulChahar2004/VibeBite-Foodoscope',
    palette: { from: '#0B2B26', via: '#0D6E52', to: '#051F20', accent: '#34D399' },
    motif: 'flow',
  },
  {
    id: 'buildx',
    title: 'BuildX',
    year: '2026',
    genre: 'AI Agents • Interview Prep • Full-Stack',
    logline: 'Multi-agent AI mock interview and resume evaluation platform built for NSUT BuildX with live speech and face tracking.',
    stack: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'Python', 'TensorFlow.js', 'Express', 'MongoDB', 'Clerk'],
    build: [
      'Built a Next.js + Clerk frontend featuring live interview sessions, speech recognition, and TensorFlow.js BlazeFace proctoring/tracking.',
      'Integrated a Python FastAPI multi-agent service (parser, interviewer, evaluator) for resume/JD blueprint parsing, adaptive Q&A, and feedback reports.',
      'Connected an Express + Mongoose + Multer backend for resume uploads, session persistence, and evaluation report workflows.',
    ],
    features: [
      'Parser, Interviewer & Evaluator AI agents',
      'Live speech recognition & BlazeFace tracking',
      'Resume PDF upload & JD context parsing',
      'Automated interview performance reports',
      'Next.js + FastAPI + Express + MongoDB',
    ],
    metrics: [
      { value: '3', label: 'FastAPI AI agents' },
      { value: 'TF.js', label: 'BlazeFace tracking' },
      { value: 'Speech', label: 'voice interview input' },
      { value: 'NSUT', label: 'BuildX hackathon' },
    ],
    github: 'https://github.com/RahulChahar2004/BuildX',
    palette: { from: '#051F20', via: '#1B4985', to: '#0B2B26', accent: '#60A5FA' },
    motif: 'shield',
  },
  {
    id: 'banking-system',
    title: 'NovaBank',
    year: '2026',
    genre: 'Backend • FinTech • System Architecture',
    logline: 'Core banking server architecture built with NestJS, TypeScript, Prisma ORM, PostgreSQL, and Vitest.',
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'Vitest', 'Class-Validator'],
    build: [
      'Architected a modular NestJS banking backend (NovaBank) with strict DTO validation via class-validator and class-transformer.',
      'Modeled PostgreSQL schemas in Prisma for multi-role Users (CUSTOMER, ADMIN, TELLER), Accounts (SAVINGS, CHECKING, BUSINESS, LOAN), Transactions, Beneficiaries, and Audit Logs.',
      'Configured unit and end-to-end testing pipelines with Vitest, Supertest, coverage reporting, and Oxlint.',
    ],
    features: [
      'Multi-role RBAC (Customer, Teller, Admin)',
      'Savings, Checking, Business & Loan accounts',
      'Deposits, withdrawals, transfers & payments',
      'Beneficiaries & full audit log schema',
      'Vitest unit & E2E test suite',
    ],
    metrics: [
      { value: 'NestJS', label: 'v12 modular API' },
      { value: '4', label: 'account & tx types' },
      { value: 'Prisma', label: 'PostgreSQL schema' },
      { value: 'Vitest', label: 'unit & E2E testing' },
    ],
    github: 'https://github.com/RahulChahar2004/Banking-System',
    palette: { from: '#0B2B26', via: '#6D213C', to: '#051F20', accent: '#FB7185' },
    motif: 'tenants',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'class-rep',
    title: 'Class Representative',
    org: 'DSEU · B.Tech CSE',
    detail: 'Served as Class Representative (CR), coordinating communication between students and faculty.',
    laurel: 'Leadership',
  },
  {
    id: 'hackathon-lead',
    title: 'Frontend Lead',
    org: 'Hackathon Teams',
    detail: 'Led frontend development and feature planning in multiple hackathon teams.',
    laurel: 'Team Lead',
  },
  {
    id: 'national-hackathons',
    title: '6 Hackathons',
    org: 'SIH • Adobe • IIITD • NSUT • IGDTUW',
    detail: 'Participated in Smart India Hackathon (2024 & 2025), Adobe India Hackathon, IIIT Delhi Foodoscope, NSUT BuildX, and IGDTUW Hackathon.',
    laurel: 'National Stage',
  },
  {
    id: 'github-repos',
    title: '16+ Repositories',
    org: 'GitHub · RahulChahar2004',
    detail: 'Maintains 16+ GitHub repositories focused on web development, frontend engineering, and full-stack applications.',
    laurel: 'Open Source',
    link: 'https://github.com/RahulChahar2004',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'InternPro', name: 'Web Development Internship — InternPro' },
  { issuer: 'GeeksforGeeks', name: 'GeeksforGeeks Technical Workshop' },
  { issuer: 'Hackathons', name: 'Hackathon Participation Certificates (SIH 2024 & 2025, Adobe, IIITD, NSUT, IGDTUW)' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming languages',
    skills: [
      { name: 'TypeScript', mono: 'Ts', note: 'Core' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'Java', mono: 'Jv' },
      { name: 'C++', mono: 'C+' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive UI & motion',
    skills: [
      { name: 'Next.js', mono: 'Nx', note: 'Primary' },
      { name: 'React.js', mono: 'Re' },
      { name: 'Tailwind CSS', mono: 'Tw' },
      { name: 'Framer Motion', mono: 'Fm' },
      { name: 'Shadcn UI', mono: 'Sh' },
      { name: 'HTML5', mono: 'H5' },
      { name: 'CSS3', mono: 'C3' },
      { name: 'Bootstrap', mono: 'Bs' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Auth',
    subtitle: 'APIs & secure access',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'RESTful APIs', mono: 'Ap' },
      { name: 'Clerk Auth', mono: 'Ck' },
      { name: 'JWT Auth', mono: 'Jw' },
    ],
  },
  {
    id: 'databases',
    title: 'Database',
    subtitle: 'Schema & data modeling',
    skills: [
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'Mongoose', mono: 'Mn' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Workflow & design',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'VS Code', mono: 'Vs' },
      { name: 'Linux', mono: 'Lx' },
      { name: 'Postman', mono: 'Pm' },
      { name: 'npm', mono: 'Np' },
      { name: 'Figma', mono: 'Fg' },
    ],
  },
  {
    id: 'deployment',
    title: 'Deployment',
    subtitle: 'Production shipping',
    skills: [
      { name: 'Vercel', mono: 'Vc' },
      { name: 'Netlify', mono: 'Nf' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'Core CS',
    subtitle: 'Computer science foundations',
    skills: [
      { name: 'OOP', mono: 'Oo' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'Operating Systems', mono: 'Os' },
      { name: 'Computer Networks', mono: 'Cn' },
      { name: 'DSA', mono: 'Ds' },
      { name: 'Software Engineering', mono: 'Se' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in projects, internship or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  TypeScript: ['ArthDrishti', 'Viraasat', 'VibeBite', 'BuildX', 'NovaBank'],
  JavaScript: ['Full-Stack Web Apps', 'InternPro Internship'],
  'Next.js': ['ArthDrishti (40+ pages)', 'Viraasat', 'TruthGuard', 'VibeBite', 'BuildX'],
  'React.js': ['ArthDrishti', 'Viraasat', 'TruthGuard', 'VibeBite', 'BuildX'],
  'Tailwind CSS': ['ArthDrishti', 'Viraasat', 'TruthGuard', 'VibeBite', 'BuildX'],
  'Framer Motion': ['VibeBite', 'BuildX'],
  'Node.js': ['ArthDrishti', 'Viraasat', 'NovaBank'],
  'Express.js': ['ArthDrishti', 'BuildX'],
  'RESTful APIs': ['ArthDrishti', 'TruthGuard (RAG & deepfake APIs)', 'NovaBank'],
  'Clerk Auth': ['ArthDrishti (Role-based portals)', 'Viraasat', 'VibeBite', 'BuildX'],
  'JWT Auth': ['TruthGuard'],
  MongoDB: ['ArthDrishti', 'Viraasat', 'TruthGuard', 'BuildX'],
  Mongoose: ['BuildX'],
  GitHub: ['16+ repositories'],
  Vercel: ['Viraasat (viraasatclothing.store)', 'TruthGuard (truth-guard-opal.vercel.app)'],
  DSA: ['B.Tech CSE · DSEU', 'Hackathons'],
  DBMS: ['B.Tech CSE · DSEU', 'NovaBank (PostgreSQL/Prisma)'],
  OOP: ['B.Tech CSE · DSEU', 'NovaBank (NestJS)'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#051F20', via: '#6D213C', to: '#0B2B26', accent: '#FB7185' };
const amber: Palette = { from: '#0B2B26', via: '#7C4A0C', to: '#051F20', accent: '#FBBF24' };
const ocean: Palette = { from: '#051F20', via: '#0E5A6F', to: '#0B2B26', accent: '#22D3EE' };
const violet: Palette = { from: '#0B2B26', via: '#4A1D7A', to: '#051F20', accent: '#C084FC' };
const jade: Palette = { from: '#051F20', via: '#0D6E52', to: '#0B2B26', accent: '#34D399' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: 'Schooling · Agra',
    synopsis: "ICSE and CBSE schooling in Agra at St. George's College and St. Queen Mary Public School.",
    episodes: [
      {
        code: 'S01 E01',
        title: 'Class X (ICSE)',
        description: "Completed Class X (ICSE) at St. George's College, Agra with 87.6%.",
        tags: ['ICSE', 'Agra', '87.6%'],
        runtime: "St. George's College",
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'Class XII (CBSE)',
        description: 'Completed Class XII (CBSE) at St. Queen Mary Public School, Agra with 76.4%.',
        tags: ['CBSE', 'Agra', '76.4%'],
        runtime: 'St. Queen Mary',
        palette: ocean,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: B.Tech CSE',
    period: 'Aug 2023 – Jun 2027',
    synopsis: 'Bachelor of Technology in Computer Science & Engineering at Delhi Skills and Entrepreneurship University (DSEU).',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Engineer',
        description: 'B.Tech in Computer Science & Engineering at DSEU — CGPA: 7.20 / 10.',
        tags: ['B.Tech', 'CSE', 'CGPA 7.20 / 10'],
        runtime: 'Aug 2023 – Jun 2027',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'Class Representative',
        description: 'Served as Class Representative (CR), coordinating communication between students and faculty.',
        tags: ['Leadership', 'CR', 'DSEU'],
        runtime: 'DSEU',
        palette: crimson,
      },
      {
        code: 'S02 E03',
        title: 'Core CS & Open Source',
        description: 'Built core foundations in OOP, DBMS, OS, CN, DSA, and Software Engineering while maintaining 16+ GitHub repositories.',
        tags: ['DSA', 'DBMS', 'OOP', '16+ Repos'],
        runtime: 'GitHub',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Internship & Hackathons',
    period: '2024 – 2025',
    synopsis: 'Six-week Web Development Internship at InternPro and leading frontend teams across national hackathons.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Intern',
        description: 'Contributed to frontend development and UI enhancement of web applications during a six-week internship at InternPro.',
        tags: ['InternPro', 'Frontend', 'UI'],
        runtime: 'Jun 2025 – Jul 2025',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'Vibe Bite',
        description: 'Developed frontend modules for Vibe Bite, a music band website, collaborating with a multi-member development team.',
        tags: ['Vibe Bite', 'Teamwork', 'Web'],
        runtime: 'InternPro',
        palette: violet,
      },
      {
        code: 'S03 E03',
        title: 'Hackathon Arena',
        description: 'Led frontend development across SIH (2024 & 2025), Adobe India Hackathon, IIIT Delhi Foodoscope, NSUT BuildX, and IGDTUW Hackathon.',
        tags: ['SIH 2024 & 2025', 'Adobe', 'IIITD', 'NSUT', 'IGDTUW'],
        runtime: '6 Hackathons',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: 'Building Originals',
    period: 'Full-Stack & AI',
    synopsis: 'Three full-stack Originals — an explainable AI financial platform, a live e-commerce store, and an AI detection platform.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'ArthDrishti',
        description: 'Explainable AI financial intelligence platform across 40+ responsive pages with Customer, Officer, and Admin portals.',
        tags: ['Next.js', 'TypeScript', 'Clerk', 'MongoDB'],
        runtime: '40+ pages',
        palette: amber,
      },
      {
        code: 'S04 E02',
        title: 'Viraasat',
        description: 'Live fashion e-commerce platform with Clerk auth, Razorpay payments, and custom domain deployment on Vercel.',
        tags: ['Next.js', 'Razorpay', 'Vercel'],
        runtime: 'viraasatclothing.store',
        palette: ocean,
      },
      {
        code: 'S04 E03',
        title: 'TruthGuard',
        description: 'AI-powered fake news, spam, and deepfake detection platform consuming RAG-based fact-checking APIs.',
        tags: ['Next.js', 'Python', 'JWT', 'Google OAuth'],
        runtime: 'RAG + AI',
        palette: crimson,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'Focused on scalable full-stack web engineering, frontend performance, and AI-powered products.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Shipping production-ready web solutions with Next.js, React.js, TypeScript, Node.js, Express.js, and MongoDB.',
        tags: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB'],
        runtime: 'In production',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Core Stack', title: 'Next.js & TS', detail: 'React.js • Tailwind CSS • Node.js', palette: amber },
  { label: 'Flagship Build', title: 'ArthDrishti', detail: '40+ responsive pages • 3 role portals', palette: crimson },
  { label: 'Live Storefront', title: 'Viraasat', detail: 'viraasatclothing.store • Razorpay', palette: ocean },
  { label: 'AI & RAG Build', title: 'TruthGuard', detail: 'Fake news, spam & deepfake detection', palette: violet },
  { label: 'Industry Arc', title: 'InternPro', detail: 'Web Development Intern • Vibe Bite', palette: jade },
  { label: 'Hackathons', title: 'SIH 2024 & 25', detail: 'Plus Adobe, IIITD, NSUT & IGDTUW', palette: amber },
  { label: 'Open Source', title: '16+ Repos', detail: 'Web, frontend & full-stack on GitHub', palette: crimson },
  { label: 'Leadership', title: 'Class Rep (CR)', detail: 'Student–faculty coordination at DSEU', palette: ocean },
  { label: 'Auth & Payments', title: 'Clerk · OAuth', detail: 'JWT & Razorpay checkout workflows', palette: jade },
  { label: 'Degree', title: 'B.Tech CSE', detail: 'DSEU • Aug 2023 – Jun 2027', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · CSE',
    lines: ['Delhi Skills and Entrepreneurship University (DSEU)', 'Aug 2023 – Jun 2027'],
    chips: ['CGPA 7.20 / 10'],
  },
  {
    kicker: 'Skills',
    title: 'Full-Stack & UI',
    lines: ['Next.js, React.js, TypeScript, Tailwind CSS, Framer Motion', 'Node.js, Express.js, MongoDB, Clerk, JWT, Vercel'],
    chips: ['Next.js', 'React.js', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind CSS'],
  },
  {
    kicker: 'Experience',
    title: 'InternPro',
    lines: ['Web Development Intern · June 2025 – July 2025', 'Frontend modules for Vibe Bite music band website', 'UI enhancement & digital workflow improvements'],
  },
  {
    kicker: 'Projects',
    title: 'Three Originals',
    lines: [
      'ArthDrishti — 40+ responsive pages, Customer/Officer/Admin portals',
      'Viraasat — Live e-commerce at viraasatclothing.store with Razorpay',
      'TruthGuard — AI fake news, spam & deepfake detection with RAG APIs',
    ],
  },
  {
    kicker: 'Leadership & Hackathons',
    title: 'On the Stage',
    lines: ['Class Representative (CR) · Frontend Lead in hackathons', 'SIH (2024 & 2025) · Adobe India · IIIT Delhi · NSUT · IGDTUW'],
  },
  {
    kicker: 'Open Source',
    title: '16+ Repositories',
    lines: ['Focused on web development, frontend engineering, and full-stack apps', 'github.com/RahulChahar2004'],
  },
  {
    kicker: 'Current mission',
    title: 'Now Building',
    lines: ['Scalable Web Applications · AI-Powered Interfaces · Production UI'],
  },
];

export type ProfileId = 'rahul' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
    {
      id: 'rahul',
      name: 'Rahul',
      blurb: 'The full series, in order',
      color: '#235347',
      order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
    },
    {
      id: 'recruiter',
      name: 'Recruiter',
      blurb: 'Resume, achievements & skills first',
      color: '#22D3EE',
      order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
    },
    {
      id: 'developer',
      name: 'Developer',
      blurb: 'Projects, stack & GitHub first',
      color: '#34D399',
      order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
    },
    {
      id: 'creative',
      name: 'Creative',
      blurb: 'The story arc & highlights first',
      color: '#FBBF24',
      order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
    },
  ];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & internship', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • Full-Stack & AI`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
