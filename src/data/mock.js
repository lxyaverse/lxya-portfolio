// Single source of truth for the site's content.
// Every section reads from here, so copy changes never require touching a component.

export const SITE_URL = 'https://lakshya-dev.vercel.app';

export const personalInfo = {
  name: 'Lakshya Mittal',
  shortName: 'Lakshya',
  initials: 'LM',
  title: 'Full-Stack Developer',
  roles: ['Full-Stack Developer', "LFX'26 Mentee @ Magma Core"],
  tagline: 'I build production web products, then keep them running.',
  bio: "Full-Stack Developer and CSE undergraduate at LNMIIT Jaipur. I shipped user-facing features as a Full-Stack Developer Intern at Ascure Technologies, and I was selected as an LFX 2026 Mentee at Magma Core, the Linux Foundation's cloud-native telecom project. In between, I build AI-assisted products with Next.js, TypeScript, PostgreSQL, and AWS.",
  email: 'lakshyamittal583@gmail.com',
  phone: '+91 9461504250',
  location: 'Jaipur, Rajasthan, India',
  social: {
    github: 'https://github.com/lxyaverse',
    linkedin: 'https://www.linkedin.com/in/lakshya-mittal-369120327/',
    email: 'mailto:lakshyamittal583@gmail.com'
  },
  resumeUrl: 'https://drive.google.com/file/d/1peHtRMgPccR7kMWBHIz1U5-1f6bxMUUP/view?usp=sharing'
};

// Short credibility markers shown under the hero.
export const heroProof = [
  { label: 'LFX 2026 Mentee', detail: 'Linux Foundation' },
  { label: 'Full-Stack Intern', detail: 'Ascure Technologies' },
  { label: 'JEE Main', detail: '98.2 percentile' },
  { label: 'CSE 2028', detail: 'LNMIIT Jaipur' }
];

// Notes on the newer fields, all consumed by components/Work.jsx:
//   duration     optional, renders after the year as "2026 · 3 months". Left blank
//                until you fill in the real build time.
//   metricLabel  small caps label above the big stat.
//   metricValue  the stat itself. Keep it to two or three words so it holds the
//                display face. Swap these for harder numbers when you have them.
//   builtFor     one line, who the thing is actually for.
//   liveUrl, githubUrl  give at least one. A blank one is left off the card.
//   tone         panel tint, must be a key of TONES in components/Work.jsx.
export const projects = [
  {
    id: 1,
    index: '01',
    title: 'Synapse AI',
    subtitle: 'Adaptive learning & tutor platform',
    description:
      'An AI-powered adaptive learning and knowledge intelligence platform that turns study materials into a citing tutor, builds relational concept graphs, and generates personalized study paths.',
    proof: 'Grounded RAG with grounding reliability scores',
    metricLabel: 'Grounding',
    metricValue: 'Reliable citations',
    builtFor: 'Students & professionals managing course material',
    tone: 'moss',
    duration: '',
    tags: ['Next.js', 'React', 'FastAPI', 'Python', 'FAISS', 'Gemini API', 'SQLite'],
    githubUrl: 'https://github.com/lxyaverse/synapse-ai',
    liveUrl: 'https://synapse-ai-three-omega.vercel.app/',
    year: '2026'
  },
  {
    id: 2,
    index: '02',
    title: 'Driftline',
    subtitle: 'Esports scouting tool',
    description:
      "A League of Legends scouting tool that detects when a team's play changed, instead of reporting season averages. I used AI coding agents to build it, and every change it reports carries a probability.",
    proof: 'Found 5 of 6 shifts planted in synthetic match data',
    metricLabel: 'False positives',
    metricValue: '1.3% at most',
    builtFor: 'Coaches and analysts preparing for a match',
    tone: 'indigo',
    duration: '',
    tags: ['Python', 'FastAPI', 'DuckDB', 'React', 'TypeScript'],
    githubUrl: 'https://github.com/lxyaverse/driftline',
    liveUrl: '',
    year: '2026'
  },
  {
    id: 3,
    index: '03',
    title: 'Maplewood',
    subtitle: 'Multiplayer study town',
    description:
      'A calm study town you walk through in the browser. Meet friends in an autumn forest, then sit down in a café or the library and run a focus timer together. I built it with AI coding agents.',
    proof: 'Everyone in a town moves in real time over WebSockets',
    metricLabel: 'Players per town',
    metricValue: 'Up to 24',
    builtFor: 'Students who study better with company',
    tone: 'clay',
    duration: '',
    tags: ['Three.js', 'JavaScript', 'Node.js', 'WebSockets', 'Discord Sign-in'],
    githubUrl: 'https://github.com/lxyaverse/MapleWood',
    liveUrl: 'https://maplewood.onrender.com/',
    year: '2026'
  },
  {
    id: 4,
    index: '04',
    title: 'Bridgr',
    subtitle: 'Freelance marketplace',
    description:
      'A marketplace that ranks developers for a project and shows how each score was worked out. An AI helper turns a rough idea into a brief you can edit. I built it with v0, and card payments are simulated.',
    proof: 'Every match score splits into skills, budget and verification',
    metricLabel: 'Match score',
    metricValue: 'Explained',
    builtFor: 'Startups hiring early-career developers',
    tone: 'indigo',
    duration: '',
    tags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'NVIDIA NIM', 'v0'],
    githubUrl: 'https://github.com/lxyaverse/bridgr-marketplace',
    liveUrl: 'https://bridgr-marketplace.vercel.app/',
    year: '2026'
  },
  {
    id: 5,
    index: '05',
    title: 'DecisionGraph',
    subtitle: 'Jira app for team decisions',
    description:
      'An Atlassian Forge app that warns you when a Jira issue goes against a decision your team already wrote down in Confluence. I built it with AI coding agents for the Codegeist 2026 hackathon.',
    proof: 'Each warning names the rule, its owner and the source page',
    metricLabel: 'Automated tests',
    metricValue: '30 passing',
    builtFor: 'Engineering teams that plan in Jira',
    tone: 'moss',
    duration: '',
    tags: ['Atlassian Forge', 'JavaScript', 'React', 'Rovo', 'Jest'],
    githubUrl: 'https://github.com/lxyaverse/decisiongraph-forge',
    liveUrl: '',
    year: '2026'
  },
  {
    id: 6,
    index: '06',
    title: 'ProofRail',
    subtitle: 'Checks on AI agent work',
    description:
      "A command-line tool that checks an AI agent's \"done\" against real files and test runs, then answers pass, fail or inconclusive. No AI model decides the result. I built it with AI coding agents.",
    proof: 'Missing evidence comes back as inconclusive, never as a pass',
    metricLabel: 'Automated tests',
    metricValue: '304 passing',
    builtFor: 'Developers who hand work to coding agents',
    tone: 'clay',
    duration: '',
    tags: ['Python', 'CLI', 'pytest', 'JavaScript'],
    githubUrl: 'https://github.com/lxyaverse/stitch_proofrail_ai_verification_platform',
    liveUrl: '',
    year: '2026'
  }
];

export const experience = [
  {
    id: 1,
    role: 'Full-Stack Developer Intern',
    company: 'Ascure Technologies',
    location: 'Remote, India',
    period: 'Jun 2026 - Jul 2026',
    points: [
      'Built production-grade features with Next.js, React, TypeScript, and Firebase that shipped to real users.',
      'Implemented authentication flows, REST APIs, and reusable Full-Stack modules across the product.'
    ]
  },
  {
    id: 2,
    role: 'LFX 2026 Mentee',
    company: 'Magma Core, Linux Foundation',
    location: 'Remote',
    period: 'Jun 2026 - Jul 2026',
    points: [
      'Selected for the Linux Foundation Mentorship program on cloud-native telecom infrastructure.',
      'Worked across Kubernetes, Docker, Wireshark, and networking layers; contributed documentation, debugging, and open-source collaboration.'
    ]
  }
];

export const education = [
  {
    id: 1,
    degree: 'B.Tech, Computer Science and Engineering',
    institution: 'The LNM Institute of Information Technology',
    location: 'Jaipur, India',
    period: '2024 - Expected May 2028',
    detail: 'Relevant coursework across systems, data, and algorithms.',
    coursework: [
      'Object Oriented Programming (OOPS)',
      'Database Management Systems (DBMS)',
      'Discrete Mathematics (DISMAT)',
      'Data Structures and Algorithms (DSA)',
      'Design and Analysis of Algorithms (DAA)',
      'Operating Systems (OS)',
      'Computer Networks (CN)'
    ]
  },
  {
    id: 2,
    degree: 'Senior Secondary, Class XII (Science)',
    institution: 'Board of Secondary Education, Rajasthan (RBSE)',
    location: 'Rajasthan, India',
    period: '94%',
    detail: 'Scored 94% in the RBSE Class XII board examination and 98.2 percentile in JEE Main.',
    coursework: []
  }
];

export const skillGroups = [
  {
    id: 1,
    title: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML5', 'CSS3']
  },
  {
    id: 2,
    title: 'Frontend',
    items: ['React 19', 'Next.js 16 (App Router)', 'Tailwind CSS v4', 'Framer Motion', 'SPA architecture', 'REST integration']
  },
  {
    id: 3,
    title: 'Backend & Data',
    items: ['Node.js', 'Express.js', 'FastAPI', 'WordPress', 'REST APIs', 'PostgreSQL', 'Amazon Aurora', 'MongoDB', 'Firebase']
  },
  {
    id: 4,
    title: 'Cloud, AI & DevOps',
    items: ['AWS', 'Kubernetes', 'Docker', 'GitHub Actions', 'NVIDIA NIM', 'Stripe Escrow']
  },
  {
    id: 5,
    title: 'Tools',
    items: ['Git', 'GitHub', 'Vercel', 'Hugo', 'Wireshark', 'Chrome DevTools']
  },
  {
    id: 6,
    title: 'Foundations',
    items: ['Data Structures & Algorithms', 'Object-Oriented Design', 'DBMS', 'Computer Networks', 'Operating Systems']
  }
];

// Each principle is lifted from something already built, not written for this page.
export const method = [
  {
    id: 1,
    index: '01',
    title: 'Ship to real users, not to a demo',
    body: 'At Ascure the features I built went to production, so the definition of done included auth edge cases and error states, not a happy path screenshot.',
    source: 'Ascure Technologies'
  },
  {
    id: 2,
    index: '02',
    title: 'Read the infrastructure before you change it',
    body: 'Magma Core is cloud-native telecom. Debugging it meant Wireshark captures and Kubernetes logs first, patches second, and documentation for the person who arrives after me.',
    source: 'LFX 2026, Linux Foundation'
  },
  {
    id: 3,
    index: '03',
    title: 'Study copilots need grounding, not hallucinations',
    body: 'Synapse AI operates on raw study documents. A RAG pipeline with grounding reliability scores means every answer is traceable back to a source chunk and page, not a model hallucination.',
    source: 'Synapse AI'
  },
  {
    id: 4,
    index: '04',
    title: 'Say how sure you are',
    body: 'Driftline puts a probability on every change it reports. Its validation run checks those reports against shifts planted in synthetic data, and it counts the ones it missed.',
    source: 'Driftline'
  },
  {
    id: 5,
    index: '05',
    title: 'Adapt difficulty to mastery, not age',
    body: 'Synapse AI adaptively generates quiz questions whose difficulty responds to the student\'s mastery level, updating their learning path automatically after each graded attempt.',
    source: 'Synapse AI'
  }
];

export const wins = [
  { id: 1, title: 'LFX 2026 Mentee', org: 'Linux Foundation, Magma Core', year: '2026', kind: 'Selection' },
  { id: 3, title: 'JEE Main, 98.2 percentile', org: 'National Testing Agency', year: '2024', kind: 'Academic' },
  { id: 4, title: 'Class XII, 94%', org: 'RBSE, Rajasthan', year: '2024', kind: 'Academic' },
  { id: 5, title: 'AI Fundamentals', org: 'Google', year: 'Aug 2026', kind: 'Certification' },
  { id: 10, title: 'Neural Networks and Deep Learning', org: 'DeepLearning.AI', year: 'Sep 2026', kind: 'Certification' },
  { id: 6, title: 'OCI AI Foundations Associate', org: 'Oracle Cloud Infrastructure', year: '2025, 2026', kind: 'Certification' },
  { id: 7, title: 'Data Analytics Job Simulation', org: 'Deloitte Australia via Forage', year: '2026', kind: 'Certification' },
  { id: 8, title: 'Software Engineering Simulation', org: 'JPMorgan Chase', year: '2025', kind: 'Certification' },
  { id: 9, title: 'Operations Job Simulation', org: 'Goldman Sachs', year: '2025', kind: 'Certification' }
];

export const sections = [
  { id: 'work', number: '01', label: 'Work', nav: 'Work' },
  { id: 'experience', number: '02', label: 'Experience', nav: 'Experience' },
  { id: 'skills', number: '03', label: 'Skills', nav: 'Skills' },
  { id: 'method', number: '04', label: 'Method', nav: 'Method' },
  { id: 'wins', number: '05', label: 'Wins', nav: 'Wins' },
  { id: 'contact', number: '06', label: 'Contact', nav: 'Contact' }
];

// Kept for backwards compatibility with anything still importing the old names.
export const skills = skillGroups;
export const achievements = wins;
