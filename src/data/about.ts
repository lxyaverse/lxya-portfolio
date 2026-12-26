import type { Slug } from './projects';

export const experience = [
  {
    role: 'Full-stack developer intern',
    place: 'Ascure Technologies',
    where: 'Remote, India',
    when: 'June to July 2026',
    points: [
      'Built features with Next.js, React, TypeScript and Firebase that shipped to real users.',
      'Built sign-in flows, REST APIs and shared modules used across the product.',
    ],
  },
  {
    role: 'LFX 2026 mentee',
    place: 'Magma Core, Linux Foundation',
    where: 'Remote',
    when: 'June to July 2026',
    points: [
      'Selected for the Linux Foundation mentorship on open-source telecom infrastructure.',
      'Worked with Kubernetes, Docker, Wireshark and networking, on documentation, debugging and open-source collaboration.',
    ],
  },
];

export const education = [
  {
    title: 'B.Tech, Computer Science and Engineering',
    place: 'The LNM Institute of Information Technology, Jaipur',
    when: '2024 to 2028 (expected)',
    detail:
      'Courses include data structures, algorithms, databases, operating systems, computer networks, object-oriented programming and discrete mathematics.',
  },
  {
    title: 'Class XII, Science',
    place: 'Board of Secondary Education, Rajasthan',
    when: '2024',
    detail: 'Scored 94%.',
  },
];

export const principles = [
  {
    title: 'Ship to real users, not to a demo',
    body: 'At Ascure my features went to production, so “done” included sign-in edge cases and error states.',
  },
  {
    title: 'Read the infrastructure before changing it',
    body: 'Debugging Magma Core meant Wireshark captures and Kubernetes logs first, changes second, and notes for whoever comes next.',
  },
  {
    title: 'Show the source',
    body: 'Synapse AI lists the passages and pages behind an answer, so a student can check it.',
  },
  {
    title: 'Say how sure you are',
    body: 'Driftline puts a probability on every change it reports, and its validation run counts the ones it missed.',
  },
];

export interface Skill {
  name: string;
  /** Project slugs, or the name of a role or other repo. */
  usedIn: (Slug | { label: string; href?: string })[];
}

const ascure = { label: 'Ascure Technologies' };
const magma = { label: 'Magma Core' };
const repo = (label: string, name: string) => ({ label, href: `https://github.com/lxyaverse/${name}` });
const alumni = repo('Alumni Mentorship Portal', 'alumni-mentorship-portal');
const notes = repo('AI with Lxya', 'ai-with-lxya');

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'TypeScript', usedIn: ['driftline', 'bridgr', ascure] },
      { name: 'JavaScript', usedIn: ['maplewood', 'decisiongraph'] },
      { name: 'Python', usedIn: ['driftline', 'synapse-ai', 'proofrail'] },
      { name: 'SQL', usedIn: ['bridgr', 'synapse-ai'] },
    ],
  },
  {
    title: 'Front end',
    skills: [
      { name: 'React', usedIn: ['driftline', 'synapse-ai', 'bridgr', ascure] },
      { name: 'Next.js', usedIn: ['bridgr', ascure] },
      { name: 'Tailwind CSS', usedIn: ['bridgr'] },
      { name: 'Framer Motion', usedIn: ['synapse-ai'] },
      { name: 'Three.js', usedIn: ['maplewood'] },
    ],
  },
  {
    title: 'Back end and data',
    skills: [
      { name: 'Node.js, WebSockets', usedIn: ['maplewood'] },
      { name: 'Express.js', usedIn: [alumni] },
      { name: 'FastAPI', usedIn: ['driftline', 'synapse-ai'] },
      { name: 'PostgreSQL, Amazon Aurora', usedIn: ['bridgr'] },
      { name: 'MongoDB', usedIn: [repo('Placement Cell', 'TPC')] },
      { name: 'Firebase', usedIn: [ascure] },
      { name: 'WordPress plugins', usedIn: [repo('WardWatch', 'wardwatch')] },
    ],
  },
  {
    title: 'Cloud, AI and tools',
    skills: [
      { name: 'AWS (database sign-in)', usedIn: ['bridgr'] },
      { name: 'Kubernetes, Docker, Wireshark', usedIn: [magma] },
      { name: 'Gemini API, FAISS', usedIn: ['synapse-ai'] },
      { name: 'NVIDIA NIM', usedIn: ['bridgr'] },
      { name: 'Atlassian Forge', usedIn: ['decisiongraph'] },
      { name: 'Hugo, GitHub Actions', usedIn: [notes] },
    ],
  },
];

export const wins = [
  {
    title: 'Selection',
    items: [{ name: 'LFX 2026 mentee', by: 'Linux Foundation, Magma Core', when: '2026' }],
  },
  {
    title: 'Academic results',
    items: [
      { name: 'JEE Main, 98.2 percentile', by: 'National Testing Agency', when: '2024' },
      { name: 'Class XII, 94%', by: 'RBSE, Rajasthan', when: '2024' },
    ],
  },
  {
    title: 'Certifications',
    items: [
      { name: 'Neural Networks and Deep Learning', by: 'DeepLearning.AI', when: 'September 2026' },
      { name: 'AI Fundamentals', by: 'Google', when: 'August 2026' },
      { name: 'OCI AI Foundations Associate', by: 'Oracle Cloud Infrastructure', when: '2025, 2026' },
    ],
  },
  {
    title: 'Job simulations',
    note: 'Online exercises, not employment.',
    items: [
      { name: 'Data analytics job simulation', by: 'Deloitte Australia, via Forage', when: '2026' },
      { name: 'Software engineering job simulation', by: 'JPMorgan Chase', when: '2025' },
      { name: 'Operations job simulation', by: 'Goldman Sachs', when: '2025' },
    ],
  },
];
