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
    title: 'Bridgr',
    subtitle: 'AI-powered freelance marketplace',
    description:
      'A marketplace that connects startups with verified early-career developers. Skill matching is transparent rather than opaque, project planning is AI-assisted, and every payment moves through escrow instead of trust.',
    proof: 'Stripe escrow · Amazon Aurora on AWS',
    metricLabel: 'Payment rail',
    metricValue: 'Stripe escrow',
    builtFor: 'Startups hiring early-career developers',
    tone: 'indigo',
    duration: '',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL', 'NVIDIA NIM', 'Stripe', 'AWS'],
    githubUrl: 'https://github.com/lxyaverse/bridgr-marketplace',
    liveUrl: 'https://bridgr-marketplace.vercel.app/',
    year: '2026'
  },
  {
    id: 2,
    index: '02',
    title: 'KleosAI',
    subtitle: 'Intelligent financial companion',
    description:
      'A spending companion built for students. It validates a purchase before the money leaves, tracks goals, visualizes transactions, and explains the behaviour behind the numbers instead of only reporting them.',
    proof: 'Onboards from a single transaction JSON upload',
    metricLabel: 'Onboarding',
    metricValue: '1 upload',
    builtFor: 'Students watching their own spending',
    tone: 'moss',
    duration: '',
    tags: ['Next.js', 'React', 'Node.js', 'Firebase', 'FinTech', 'AI'],
    githubUrl: 'https://github.com/lxyaverse/Kleos-AI',
    liveUrl: 'https://kleosai-delta.vercel.app/',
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
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'PostgreSQL', 'Amazon Aurora', 'MongoDB', 'Firebase']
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
    title: 'Money paths get escrow, not optimism',
    body: 'Bridgr moves payments between strangers. Stripe escrow and Aurora on AWS exist because a marketplace that only works when everyone behaves is not a marketplace.',
    source: 'Bridgr'
  },
  {
    id: 4,
    index: '04',
    title: 'AI should narrow a decision, not make it',
    body: 'KleosAI validates a purchase and explains the pattern behind it. Bridgr matches on stated skills and shows its reasoning. The user still decides.',
    source: 'KleosAI, Bridgr'
  },
  {
    id: 5,
    index: '05',
    title: 'Onboarding is a feature',
    body: 'KleosAI takes a transaction JSON upload and starts producing insight immediately, because a finance tool that needs an afternoon of setup never gets a second session.',
    source: 'KleosAI'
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
  { id: 5, title: 'OCI AI Foundations Associate', org: 'Oracle Cloud Infrastructure', year: '2025, 2026', kind: 'Certification' },
  { id: 6, title: 'Data Analytics Job Simulation', org: 'Deloitte Australia via Forage', year: '2026', kind: 'Certification' },
  { id: 7, title: 'Software Engineering Simulation', org: 'JPMorgan Chase', year: '2025', kind: 'Certification' },
  { id: 8, title: 'Operations Job Simulation', org: 'Goldman Sachs', year: '2025', kind: 'Certification' }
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
