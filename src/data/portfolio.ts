/**
 * Central portfolio data — generated from Sabareesh's resume (sabareeshresume.pdf).
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Chandaka Tirumala Ananth Sabareesh',
  displayName: 'Sabareesh Chandaka',
  firstName: 'SABAREESH',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A CHANDAKA ORIGINAL',
  role: 'Full-Stack Developer',
  tagline: ['Developer', 'AI / ML', 'MERN Stack'],
  intro:
    'A B.Tech Computer Science & Engineering (AI & ML) student (CGPA 9.12) and full-stack developer building web applications and AI systems with Java, Python, the MERN stack and deep learning.',
  location: 'Visakhapatnam, Andhra Pradesh',
  email: 'sabareeshchandaka18@gmail.com',
  links: {
    // Resume lists "linkedin.com/in/Sabareesh Chandaka/". Replace with your exact profile URL if different.
    linkedin: 'https://www.linkedin.com/in/sabareesh-chandaka',
    github: 'https://github.com/sabareeshchandaka',
    leetcode: 'https://leetcode.com/u/sabareesh_chandaka',
  },
  resumePdf: '/assets/Sabareesh_Chandaka_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Sabareesh Chandaka',
  },
  interests: ['Artificial Intelligence', 'Full-Stack Development', 'Cloud Computing'],
};

export const education = [
  {
    school: 'Anil Neerukonda Institute of Technology and Sciences',
    place: 'Visakhapatnam',
    degree: 'Bachelor of Technology — Computer Science & Engineering (AI & ML)',
    period: 'October 2022 – May 2026',
    score: 'CGPA 9.12',
  },
  {
    school: 'Sri Chaitanya Junior College',
    place: 'Visakhapatnam',
    degree: 'Intermediate — Class XII',
    period: 'June 2020 – March 2022',
    score: 'Grade 93%',
  },
];

export const experience = [
  {
    company: 'Future Intern',
    role: 'Full-Stack Web Developer',
    place: 'Remote',
    period: 'May 2025 – June 2025',
    points: [
      'Developed a full-stack Chat application with an HTML, CSS and JavaScript frontend and a Node.js, Express.js, MongoDB and Socket.io backend to enable real-time communication.',
      'Built an E-commerce application and an Employee Management System using the MERN stack.',
    ],
  },
  {
    company: 'Oasis Infobyte Pvt. Ltd',
    role: 'Python Programming Intern',
    place: 'Remote',
    period: 'May 2024 – June 2024',
    points: [
      'Designed a Weather Forecast application using the OpenWeatherMap API and a Body Mass Index calculator.',
      'Developed a Random Password Generator to create strong and secure passwords.',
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
  /** Optional — the resume lists no metrics for these projects, so the Impact grid is hidden when empty. */
  metrics?: Metric[];
  /** GitHub repository, when public. */
  github?: string;
  /** A live demo / project write-up link (the resume's "Website Link"). */
  demo?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'sign-language-recognition',
    title: 'Sign Language Recognition',
    year: '2025',
    genre: 'AI • Deep Learning • Transformers',
    logline: 'An AI-based system that translates continuous hand gestures into text and speech using deep learning.',
    stack: ['Python', 'OpenCV', 'TensorFlow / PyTorch', 'Transformers'],
    build: [
      'Developed an AI-based Sign Language Recognition system (R.S.C.A) to translate hand gestures into text / speech using deep-learning techniques.',
      'Utilized the ASL Citizen dataset — consisting of multiple sign classes — for training and evaluation.',
      'Implemented preprocessing including frame extraction, normalization and feature preparation for model input.',
      'Built and trained a Transformer-based model to capture temporal dependencies in sign-language sequences.',
    ],
    features: [
      'Hand-gesture → text / speech translation',
      'ASL Citizen dataset (multiple sign classes)',
      'Frame extraction, normalization & feature prep',
      'Transformer-based temporal model',
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'hotel-ai-chatbot',
    title: 'Hotel AI Chatbot',
    year: '2026',
    genre: 'AI • Chatbot • NLP',
    logline: 'An AI-powered chatbot for hotel platforms that answers guest queries and gives hosts live insights into bookings and income.',
    stack: ['Python', 'NLP', 'LLM', 'REST API'],
    build: [
      'Developed an AI-powered chatbot for hotel platforms to answer guest queries in real time and reduce manual support effort.',
      'Built a host-facing assistant that surfaces monthly income, bookings and other property details on demand through natural-language questions.',
    ],
    features: [
      'Conversational guest query answering',
      'Host insights — monthly income & bookings',
      'Natural-language access to property details',
      'Real-time, 24/7 responses',
    ],
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'flow',
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    year: '2024',
    genre: 'Full-Stack • Spring Boot • MySQL',
    logline: 'A full-featured web application to manage student records and academic performance.',
    stack: ['Java', 'Spring Boot', 'MySQL'],
    build: [
      'Built a full-featured web application to efficiently manage student records and academic performance.',
      'Implemented with Java Spring Boot and MySQL.',
    ],
    features: ['CRUD operations', 'Marks entry / update', 'Automated report generation'],
    demo: 'https://lnkd.in/dt5qkCiu',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'library-management-system',
    title: 'Library Management System',
    year: '2024',
    genre: 'Desktop App • JavaFX • MySQL',
    logline: 'A user-friendly desktop application to manage book lending, availability and member records.',
    stack: ['Java', 'JavaFX', 'MySQL', 'JDBC'],
    build: [
      'Designed a desktop application to efficiently manage book lending, availability and user records in the library.',
      'Implemented the graphical user interface with JavaFX and persistence with MySQL via JDBC.',
    ],
    features: ['Inventory management', 'Book issue / return system', 'Automatic late-fee calculation', 'User management'],
    demo: 'https://lnkd.in/dZuq4JZJ',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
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
    id: 'code-swap',
    title: 'First Prize',
    org: 'Code-Swap Event',
    detail: 'Participated in the Code-Swap event and secured the first prize.',
    laurel: 'Winner',
  },
  {
    id: 'fest-convenor',
    title: 'Fest Convenor',
    org: 'Annual College Festival',
    detail: 'Led and managed the planning, coordination and execution of the annual college festival with a high-performing team. Recognised with a Certificate of Recognition.',
    laurel: 'Leadership',
  },
  {
    id: 'leetcode',
    title: '500+ Solved',
    org: 'LeetCode',
    detail: 'Solved 500+ Data Structures & Algorithms problems on LeetCode, sharpening problem-solving and competitive-coding skills.',
    laurel: 'Problem Solving',
  },
  {
    id: 'infosys-springboard',
    title: 'AI Mentorship',
    org: 'Infosys Springboard',
    detail: 'Hands-on experience in artificial intelligence — Deep Learning, NLP and Neural Networks — under expert mentorship.',
    laurel: 'Mentorship',
  },
  {
    id: 'team-contributor',
    title: 'Team Contributor',
    org: 'Full-Stack Development',
    detail: 'Contributed to full-stack application development by providing valuable suggestions and improvements.',
    laurel: 'Collaboration',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'IBM', name: 'Full Stack Cloud Developer Program' },
  { issuer: 'NPTEL', name: 'Cloud Computing' },
  { issuer: 'NPTEL', name: 'Introduction to Industry 4.0' },
  { issuer: 'Infosys Springboard', name: 'Artificial Intelligence — Deep Learning, NLP & Neural Networks' },
  { issuer: 'Udemy', name: 'Power BI Certification' },
  { issuer: 'Deeplearning.ai', name: 'Artificial Intelligence, Agentic AI certifications'}
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'From C to the web',
    skills: [
      { name: 'Java', mono: 'Jv' },
      { name: 'Python', mono: 'Py', note: 'Core' },
      { name: 'C', mono: 'C' },
      { name: 'JavaScript', mono: 'Js' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & the web platform',
    skills: [
      { name: 'React.js', mono: 'Re' },
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side logic',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'Spring Boot', mono: 'Sb' },
      { name: 'Socket.io', mono: 'So' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational & document stores',
    skills: [
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'MySQL', mono: 'My' },
      { name: 'SQL', mono: 'Sq' },
    ],
  },
  {
    id: 'infra',
    title: 'Tools & APIs',
    subtitle: 'Shipping & integration',
    skills: [
      { name: 'REST APIs', mono: 'Ap' },
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'JavaFX', mono: 'Fx' },
      { name: 'JDBC', mono: 'Jd' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'CS Fundamentals',
    subtitle: 'Coursework',
    skills: [
      { name: 'DSA', mono: 'Ds' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'Operating Systems', mono: 'Os' },
      { name: 'Computer Networks', mono: 'Cn'},
      { name: 'System Design', mono: 'Sy'},
    ],
  },
  {
    id: 'soft',
    title: 'Soft Skills',
    subtitle: 'How I work',
    skills: [
      { name: 'Problem Solving', mono: 'Ps' },
      { name: 'Communication', mono: 'Cm' },
      { name: 'Team Collaboration', mono: 'Tc' },
      { name: 'Time Management', mono: 'Tm' },
      { name: 'Critical Thinking', mono: 'Ct' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, internships or certifications on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  Java: ['Library Management System', 'Student Management System'],
  Python: ['Sign Language Recognition', 'Oasis Infobyte internship'],
  JavaScript: ['Future Intern — Chat application'],
  'React.js': ['MERN stack projects (Future Intern)'],
  HTML: ['Future Intern — Chat application'],
  CSS: ['Future Intern — Chat application'],
  'Node.js': ['Future Intern — Chat application', 'MERN projects'],
  'Express.js': ['Future Intern — Chat application', 'MERN projects'],
  'Spring Boot': ['Student Management System'],
  'Socket.io': ['Future Intern — real-time Chat application'],
  MongoDB: ['Future Intern — MERN stack'],
  MySQL: ['Library Management System', 'Student Management System'],
  JavaFX: ['Library Management System'],
  JDBC: ['Library Management System'],
  'REST APIs': ['Oasis Infobyte — Weather Forecast (OpenWeatherMap)'],
  DBMS: ['Coursework', 'Student & Library Management Systems'],
  DSA: ['Code-Swap — First Prize'],
  'Cloud Computing': ['IBM Full Stack Cloud Developer', 'NPTEL Cloud Computing'],
  'System Design': ['Payment & multi-service project architecture'],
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

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: '2020 – 2022',
    synopsis: 'Intermediate years at Sri Chaitanya Junior College, Visakhapatnam.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Foundation',
        description: 'Class XII at Sri Chaitanya Junior College, Visakhapatnam — finishing with a grade of 93%.',
        tags: ['Class XII', 'Grade 93%'],
        runtime: 'Jun 2020 – Mar 2022',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: Engineering',
    period: '2022 – Present',
    synopsis: 'B.Tech in Computer Science & Engineering (AI & ML) at ANITS, Visakhapatnam.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Engineer',
        description: 'Bachelor of Technology in Computer Science & Engineering (AI & ML) — CGPA 9.12.',
        tags: ['B.Tech', 'CSE (AI & ML)', 'CGPA 9.12'],
        runtime: 'Oct 2022 – May 2026',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'The Coursework',
        description: 'Building the fundamentals — Data Structures & Algorithms, DBMS and Operating Systems.',
        tags: ['DSA', 'DBMS', 'OS'],
        runtime: 'Across the degree',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'The Internships',
    period: '2024 – 2025',
    synopsis: 'Two remote internships — one in Python, one in full-stack web development.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Python Intern',
        description: 'At Oasis Infobyte — a Weather Forecast app (OpenWeatherMap API), a BMI calculator and a Random Password Generator.',
        tags: ['Python', 'APIs'],
        runtime: 'May 2024 – Jun 2024',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'The Full-Stack Intern',
        description: 'At Future Intern — a real-time Chat app with Socket.io, plus E-commerce and Employee Management apps on the MERN stack.',
        tags: ['MERN', 'Socket.io', 'Node.js'],
        runtime: 'May 2025 – Jun 2025',
        palette: violet,
      },
    ],
  },
  {
    number: 4,
    title: 'Building Real Products',
    period: '2024 – 2026',
    synopsis: 'Three projects — a JavaFX desktop app, a Spring Boot web app and an AI deep-learning system.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Builder',
        description: 'Library Management System (JavaFX + MySQL) and Student Management System (Spring Boot + MySQL).',
        tags: ['Java', 'JavaFX', 'Spring Boot'],
        runtime: '2024',
        palette: amber,
      },
      {
        code: 'S04 E02',
        title: 'The AI Builder',
        description: 'Sign Language Recognition — a Transformer-based deep-learning model translating gestures to text and speech.',
        tags: ['Python', 'Deep Learning', 'Transformers'],
        runtime: '2025',
        palette: crimson,
      },
      {
        code: 'S04 E03',
        title: 'The Chatbot Builder',
        description: 'Hotel AI Chatbot — an AI-powered assistant answering guest queries and giving hosts live booking and income insights.',
        tags: ['AI', 'Chatbot', 'NLP'],
        runtime: '2025',
        palette: violet,
      },
    ],
  },
  {
    number: 5,
    title: 'Beyond Code',
    period: 'Ongoing',
    synopsis: 'Competitions, leadership and recognition outside the classroom.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Competitor',
        description: 'Secured first prize in the Code-Swap event.',
        tags: ['Code-Swap', 'First Prize'],
        runtime: 'College',
        palette: jade,
      },
      {
        code: 'S05 E02',
        title: 'The Convenor',
        description: 'Led and managed the annual college festival; completed AI mentorship with Infosys Springboard.',
        tags: ['Fest Convenor', 'Infosys Springboard'],
        runtime: 'College',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Core languages', title: 'Java & Python', detail: 'JavaFX, Spring Boot & AI / ML work', palette: amber },
  { label: 'The AI project', title: 'Sign Language AI', detail: 'Transformers • ASL Citizen dataset', palette: crimson },
  { label: 'Full-stack internship', title: 'Future Intern', detail: 'MERN • Socket.io • real-time chat', palette: ocean },
  { label: 'Python internship', title: 'Oasis Infobyte', detail: 'APIs & developer utilities', palette: violet },
  { label: 'Academic high', title: 'CGPA 9.12', detail: 'B.Tech CSE (AI & ML)', palette: jade },
  { label: 'Competition', title: 'Code-Swap', detail: 'First Prize', palette: crimson },
  { label: 'Leadership', title: 'Fest Convenor', detail: 'Annual college festival', palette: amber },
  { label: 'Cloud credential', title: 'IBM Cloud', detail: 'Full Stack Cloud Developer Program', palette: ocean },
  { label: 'AI mentorship', title: 'Infosys Springboard', detail: 'Deep Learning • NLP • Neural Nets', palette: violet },
  { label: 'Current focus', title: 'MERN Stack', detail: 'React • Node • Express • MongoDB', palette: jade },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · CSE (AI & ML)',
    lines: ['Anil Neerukonda Institute of Technology & Sciences', 'October 2022 – May 2026'],
    chips: ['CGPA 9.12'],
  },
  {
    kicker: 'Skills',
    title: 'Java & the MERN stack.',
    lines: ['Java, Python, C, JavaScript · React, Node.js, Express.js', 'MongoDB, MySQL, SQL · Spring Boot, Socket.io, REST'],
    chips: ['Java', 'Python', 'React', 'Node.js', 'MongoDB', 'Spring Boot'],
  },
  {
    kicker: 'Internships',
    title: 'Two Internships',
    lines: ['Oasis Infobyte — Python Programming Intern', 'Future Intern — Full-Stack Web Developer', 'APIs · MERN · Socket.io · real-time communication'],
  },
  {
    kicker: 'Projects',
    title: 'Three Originals',
    lines: ['Sign Language Recognition — Transformers & deep learning', 'Student Management System — Spring Boot & MySQL', 'Library Management System — JavaFX & MySQL'],
  },
  {
    kicker: 'Achievements',
    title: 'Top Moments',
    lines: ['First Prize — Code-Swap', 'Fest Convenor — annual college festival', 'AI Mentorship — Infosys Springboard'],
  },
  {
    kicker: 'Certified',
    title: '5 Certifications',
    lines: ['IBM Full Stack Cloud Developer · NPTEL Cloud Computing', 'Industry 4.0 · Infosys AI · Power BI'],
  },
  {
    kicker: 'Current mission',
    title: 'Now exploring',
    lines: ['Artificial Intelligence · Full-Stack Development · Cloud Computing'],
  },
];

export type ProfileId = 'sabareesh' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'sabareesh',
    name: 'Sabareesh',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & internships', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
