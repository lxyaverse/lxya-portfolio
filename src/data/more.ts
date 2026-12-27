import type { Slug } from './projects';

interface Shot { file: string; alt: string; caption: string; width: number; height: number }

/** What a person can do in each project. Every line was checked against the project's own code. */
export const features: Record<Slug, { title: string; detail: string }[]> = {
  driftline: [
    { title: 'Drift radar', detail: 'A ranked list of teams whose play changed, with the games before and after to go and watch.' },
    { title: 'Team dossier', detail: 'One team’s phases, compared with the league, and which of its habits have held up in later games.' },
    { title: 'Fearless arc', detail: 'In Fearless draft a champion can be picked once in a series. This shows how much choice is left by games four and five.' },
    { title: 'Draft board', detail: 'A live board that knows which champions are locked out, ranks each pick or ban and shows its margin of error.' },
    { title: 'Window test', detail: 'Already have a hunch? Name two stretches of games and test only that.' },
    { title: 'Reliability page', detail: 'The tool marks its own work, and lists the measures that turned out to be noise.' },
  ],
  'synapse-ai': [
    { title: 'Concept map', detail: 'Pulls 8 to 15 ideas out of a document and draws how they depend on each other.' },
    { title: 'Tutor with sources', detail: 'Ask in plain words. The answer lists the pages it came from.' },
    { title: 'Quizzes that keep score', detail: 'Every graded answer updates how well you know that idea.' },
    { title: 'Study plan', detail: 'Lists what to study next, starting from your weak spots.' },
    { title: 'Teach a beginner', detail: 'Explain an idea to an AI beginner, and it tells you where your explanation was unclear.' },
    { title: '12 languages', detail: 'Answers in English, Hindi, Tamil, Telugu, Bengali and seven more, with a simpler wording if you want it.' },
    { title: 'Delete my data', detail: 'One button removes a document and everything learned from it.' },
  ],
  maplewood: [
    { title: 'Focus timer', detail: 'Sit in a café, library or bookshop and choose 25, 50 or 90 minutes. The clock runs only while you sit.' },
    { title: 'Real breaks', detail: 'When a break starts, go for a walk outside. Then a light shows the way back to your seat.' },
    { title: 'Errands', detail: 'Deliver parcels, buy groceries for a neighbour, put library books back, or work a shift behind a café counter.' },
    { title: 'A real street map', detail: 'Streets, cafés and shop names come from OpenStreetMap. A script turns the map into a forest.' },
    { title: 'Friends with one code', detail: 'Everyone who types the same town code meets in the same town.' },
    { title: 'Inside Discord', detail: 'It also runs as an Activity in a Discord voice channel.' },
    { title: 'Opens offline', detail: 'The browser keeps a copy, so a second visit opens even while the server is asleep.' },
  ],
  bridgr: [
    { title: 'Post a project', detail: 'Write a brief with the skills and budget, and get a ranked list back.' },
    { title: 'Developer profile', detail: 'Shows GitHub, LeetCode and Codeforces activity beside the skills a person claims.' },
    { title: 'Contracts by milestone', detail: 'Split the work into parts, and release money one part at a time. The money is simulated.' },
    { title: 'AI milestone planner', detail: 'Turns a brief into a first list of milestones that you can edit.' },
    { title: 'Chat and work log', detail: 'Both sit inside the contract, next to the milestone they are about.' },
    { title: 'Disputes', detail: 'Both sides write their case for the milestone they disagree on.' },
  ],
  decisiongraph: [
    { title: 'Panel on every issue', detail: 'Open a Jira issue and see the decisions it touches, without leaving the page.' },
    { title: 'Import from Confluence', detail: 'Finds pages titled “Decision Record” and stores the rule, the owner and the link.' },
    { title: 'Ask in chat', detail: 'A Rovo agent answers questions such as “do we have a rule about logins?”' },
    { title: 'Tools for other agents', detail: 'Four actions are open to AI agents: record, search, look up and import a decision.' },
    { title: 'No duplicates', detail: 'Saving the same rule twice updates it instead of adding a copy.' },
  ],
  proofrail: [
    { title: 'Command line', detail: 'Run it on a contract file. The exit code tells your build whether to go on.' },
    { title: 'Result page', detail: 'A local web page shows the verdict, every check and the evidence behind it.' },
    { title: 'Pattern checks', detail: 'Looks for text in a file, with slow and unsafe patterns refused first.' },
    { title: 'Approved commands only', detail: 'Test commands come from a fixed list of profiles, so a contract cannot run whatever it likes.' },
    { title: 'Optional AI helper', detail: 'It can suggest checks and explain a failure. It can never change a verdict.' },
  ],
};

export const gallery: Partial<Record<Slug, Shot[]>> = {
  driftline: [
    { file: 'driftline-team', alt: 'A Driftline team page with its phases, a comparison with the league and a list of games to review.', caption: 'One team’s dossier, with the games to review.', width: 1600, height: 1000 },
    { file: 'driftline-draft', alt: 'Driftline’s draft board with ranked picks and a margin of error for each one.', caption: 'The draft board ranks each pick, with its margin of error.', width: 1600, height: 1000 },
    { file: 'driftline-fearless', alt: 'Driftline’s Fearless page, showing how many good champions each role has left from game to game.', caption: 'How much choice each role has left as a series goes on.', width: 1600, height: 1000 },
    { file: 'driftline-reliability', alt: 'Driftline’s reliability page, listing which measures predicted later games and which did not.', caption: 'The reliability page, where the tool marks its own work.', width: 1600, height: 1000 },
  ],
  bridgr: [
    { file: 'bridgr-contract', alt: 'A Bridgr contract with a progress bar and a list of milestones, each with a price.', caption: 'A contract, split into milestones. Demo data.', width: 1280, height: 577 },
    { file: 'bridgr-workspace', alt: 'A developer’s Bridgr workspace with profile fields and three verified accounts.', caption: 'A developer’s workspace, with verified accounts on the right. Demo data.', width: 1280, height: 577 },
  ],
};

/** One plain number for each project, with what it counts. */
export const numbers: Record<Slug, { value: string; label: string }[]> = {
  driftline: [{ value: '5 of 6', label: 'planted changes found' }, { value: '1.2%', label: 'false alarms at most' }, { value: '110', label: 'back-end tests' }],
  'synapse-ai': [{ value: '4', label: 'passages read for each answer' }, { value: '12', label: 'languages' }, { value: '8 to 15', label: 'ideas pulled from a document' }],
  maplewood: [{ value: '24', label: 'friends in one town' }, { value: '20', label: 'updates a second' }, { value: '9', label: 'test files' }],
  bridgr: [{ value: '62', label: 'points for skills' }, { value: '22', label: 'points for budget' }, { value: '16', label: 'points for activity' }],
  decisiongraph: [{ value: '30', label: 'tests' }, { value: '4', label: 'tools for AI agents' }, { value: '3', label: 'points make a warning' }],
  proofrail: [{ value: '304', label: 'tests pass' }, { value: '3', label: 'possible verdicts' }, { value: '0', label: 'AI models in the verdict' }],
};

export const songs = [
  { file: 'salamuri-chill', title: 'Salamuri Chill', length: '4:42' },
  { file: 'portfolio-theme', title: 'Portfolio theme', length: '2:02' },
];
