// Bridgr's match score, copied from lib/matching.ts with its own demo profiles.

export interface Developer {
  id: string;
  name: string;
  skills: string[];
  rateMin: number;
  rateMax: number;
  available: boolean;
  /** Commits in the last year, or null when GitHub is not connected. */
  commits: number | null;
  leetcode: boolean;
  codeforces: boolean;
}

export interface Brief {
  skills: string[];
  budgetMin: number;
  budgetMax: number;
}

export const developers: Developer[] = [
  { id: 'aisha', name: 'Aisha', skills: ['React', 'TypeScript', 'Next.js', 'Tailwind', 'Node.js'], rateMin: 1200, rateMax: 3500, available: true, commits: 1240, leetcode: true, codeforces: true },
  { id: 'diego', name: 'Diego', skills: ['Node.js', 'PostgreSQL', 'Go', 'Docker', 'GraphQL'], rateMin: 2000, rateMax: 5000, available: true, commits: 2103, leetcode: false, codeforces: true },
  { id: 'priya', name: 'Priya', skills: ['React', 'Tailwind', 'Figma', 'TypeScript', 'Accessibility'], rateMin: 800, rateMax: 2200, available: true, commits: 540, leetcode: true, codeforces: false },
  { id: 'marco', name: 'Marco', skills: ['Python', 'FastAPI', 'PostgreSQL', 'PyTorch', 'Docker'], rateMin: 1500, rateMax: 4000, available: false, commits: 880, leetcode: true, codeforces: false },
  { id: 'lena', name: 'Lena', skills: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind', 'Stripe'], rateMin: 1800, rateMax: 4500, available: true, commits: 1605, leetcode: true, codeforces: true },
  { id: 'sam', name: 'Sam', skills: ['React Native', 'JavaScript', 'Firebase', 'TypeScript'], rateMin: 600, rateMax: 1800, available: true, commits: null, leetcode: true, codeforces: false },
];

const clamp = (value: number) => Math.max(0, Math.min(1, value));

const skillRatio = (needed: string[], has: string[]) => {
  if (!needed.length) return 0;
  const own = new Set(has.map((skill) => skill.toLowerCase().trim()));
  return needed.filter((skill) => own.has(skill.toLowerCase().trim())).length / needed.length;
};

const budgetRatio = (brief: Brief, person: Developer) => {
  if (person.rateMin <= brief.budgetMax && person.rateMax >= brief.budgetMin) return 1;
  const gap = person.rateMin > brief.budgetMax ? person.rateMin - brief.budgetMax : brief.budgetMin - person.rateMax;
  return clamp(1 - gap / Math.max(brief.budgetMax, 1));
};

const activityRatio = ({ commits, leetcode, codeforces }: Developer) =>
  Math.min(1, (commits === null ? 0 : 0.6 + (commits > 500 ? 0.15 : 0)) + (leetcode ? 0.15 : 0) + (codeforces ? 0.1 : 0));

export const score = (brief: Brief, person: Developer) => {
  const skills = skillRatio(brief.skills, person.skills) * 0.62 * 100;
  const budget = budgetRatio(brief, person) * 0.22 * 100;
  const activity = activityRatio(person) * 0.16 * 100;
  return {
    person,
    score: Math.round(skills + budget + activity),
    skills: Math.round(skills),
    budget: Math.round(budget),
    activity: Math.round(activity),
  };
};

export type Scored = ReturnType<typeof score>;

/** Anyone who is not available is left out before scoring. */
export const rank = (brief: Brief, people: Developer[] = developers) =>
  people
    .filter(({ available }) => available)
    .map((person) => score(brief, person))
    .sort((a, b) => b.score - a.score);
