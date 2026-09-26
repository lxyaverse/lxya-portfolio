// Single source of truth for the site's content.
// Every section reads from here, so copy changes never require touching a component.

export const SITE_URL = 'https://lxya-portfolio.vercel.app';

export const personalInfo = {
  name: 'Lakshya Mittal',
  shortName: 'Lakshya',
  initials: 'LM',
  title: 'Full-Stack Developer',
  roles: ['Full-Stack Developer', "LFX'26 Mentee @ Magma Core", "GSSoC'26 Contributor"],
  tagline: 'I build production web products, then keep them running.',
  bio: "Full-Stack Developer and CSE undergraduate at LNMIIT Jaipur. I shipped user-facing features as a Full-Stack Developer Intern at Ascure Technologies, and I was selected as an LFX 2026 Mentee at Magma Core, the Linux Foundation's cloud-native telecom project. In between, I build AI-assisted products with Next.js, TypeScript, PostgreSQL, and AWS.",
  email: 'lakshyamittal583@gmail.com',
  phone: '+91 9461504250',
  location: 'Jaipur, Rajasthan, India',
  profileImage: process.env.PUBLIC_URL + '/profile_pic.jpeg',
  social: {
    github: 'https://github.com/lxyaverse',
    linkedin: 'https://www.linkedin.com/in/lakshya-mittal-369120327/',
    email: 'mailto:lakshyamittal583@gmail.com'
  },
  resumeUrl: '/resume.pdf'
};

// Short credibility markers shown under the hero.
export const heroProof = [
  { label: 'LFX 2026 Mentee', detail: 'Linux Foundation' },
  { label: 'Full-Stack Intern', detail: 'Ascure Technologies' },
  { label: 'GSSoC 2026', detail: 'Open Source Contributor' },
  { label: 'CSE 2028', detail: 'LNMIIT Jaipur' }
];

// Notes on the newer fields, all consumed by components/Work.jsx:
//   duration     optional, renders after the year as "2026 · 3 months". Left blank
//                until you fill in the real build time.
//   metricLabel  small caps label above the big stat.
//   metricValue  the stat itself. Keep it to two or three words so it holds the
//                display face. Swap these for harder numbers when you have them.
//   builtFor     one line, who the thing is actually for.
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
    liveUrl: '#',
    year: '2026'
  },
  {
    id: 2,
    index: '02',
    title: 'AtlasHub',
    subtitle: 'Interactive labs & MCP recommendation server',
    description:
      'An educational and productivity platform providing over 200 interactive science and math HTML simulations. Features an Express + Model Model Context Protocol (MCP) server for intelligent local search and recommendations.',
    proof: 'Over 200 standalone HTML labs & simulations',
    metricLabel: 'Content scale',
    metricValue: '200+ active labs',
    builtFor: 'Students, educators and AI agents',
    tone: 'indigo',
    duration: '',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express', 'Model Context Protocol'],
    githubUrl: 'https://github.com/lxyaverse/atlashub',
    liveUrl: '#',
    year: '2026'
  },
  {
    id: 3,
    index: '03',
    title: 'WardWatch',
    subtitle: 'AI-triaged civic issue reporting, as a WordPress plugin',
    description:
      'A WordPress plugin that lets citizens report local civic issues (potholes, garbage, broken streetlights) with a photo and geotag, auto-categorizes and prioritizes reports with AI, and routes them to the right municipal department on a public status board.',
    proof: 'AI triage cut manual sorting to zero at demo scale, built as an installable WP plugin',
    metricLabel: 'Time to route',
    metricValue: 'Under 5 seconds',
    builtFor: 'City residents, ward officers and civic-tech hackathon judges',
    tone: 'clay',
    duration: '2026 · Hackathon build',
    tags: ['WordPress', 'PHP', 'WP REST API', 'MySQL', 'JavaScript', 'Leaflet.js', 'Gemini API'],
    githubUrl: 'https://github.com/lxyaverse/wardwatch',
    liveUrl: '#',
    year: '2026'
  },
  {
    id: 4,
    index: '04',
    title: 'BedGrid',
    subtitle: 'Real-time hospital bed & emergency resource coordinator',
    description:
      'A CodeIgniter 4 platform that gives hospitals a shared, real-time view of ICU/general bed availability, oxygen and blood-bank stock, so ambulances and disaster-response teams can route patients to the nearest hospital with capacity instead of calling around.',
    proof: 'Multi-hospital dashboard with live capacity sync, built for a disaster-response hackathon track',
    metricLabel: 'Hospitals synced',
    metricValue: 'Live in one view',
    builtFor: 'Hospital admins, ambulance dispatch and disaster-relief coordinators',
    tone: 'indigo',
    duration: '2026 · Hackathon build',
    tags: ['CodeIgniter 4', 'PHP', 'MySQL', 'REST APIs', 'Bootstrap', 'Chart.js', 'WebSockets'],
    githubUrl: 'https://github.com/lxyaverse/bedgrid',
    liveUrl: '#',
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
  },
  {
    id: 3,
    role: 'Open Source Contributor',
    company: 'GirlScript Summer of Code 2026',
    location: 'Remote',
    period: 'May 2026 - Jul 2026',
    points: [
      'Contributed bug fixes, documentation improvements, and feature work across open-source repositories.',
      'Participated in code review and community collaboration; earned the official GSSoC 2026 Contributor badge.'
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
    items: ['Node.js', 'Express.js', 'FastAPI', 'CodeIgniter', 'WordPress', 'REST APIs', 'PostgreSQL', 'Amazon Aurora', 'MongoDB', 'Firebase']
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
    title: 'Recommendations should follow a map, not a guess',
    body: 'AtlasHub hosts over 200 distinct educational simulations. An Express + Model Context Protocol (MCP) server indexes the local labs and matches requests to the precise math or physics concept needed.',
    source: 'AtlasHub'
  },
  {
    id: 5,
    index: '05',
    title: 'Adapt difficulty to mastery, not age',
    body: 'Synapse AI adaptively generates quiz questions whose difficulty responds to the student\'s mastery level, updating their learning path automatically after each graded attempt.',
    source: 'Synapse AI'
  },
  {
    id: 6,
    index: '06',
    title: 'Open source is code review at scale',
    body: 'GSSoC put my patches in front of maintainers who had no reason to be gentle. That review loop taught me more about writing readable code than any solo project did.',
    source: 'GSSoC 2026'
  }
];

export const wins = [
  { id: 1, title: 'LFX 2026 Mentee', org: 'Linux Foundation, Magma Core', year: '2026', kind: 'Selection' },
  { id: 2, title: 'GSSoC 2026 Contributor', org: 'GirlScript Summer of Code', year: '2026', kind: 'Open source' },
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
