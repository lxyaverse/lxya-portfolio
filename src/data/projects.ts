export type Category = 'ai' | 'web-app' | 'developer-tool';

export type Slug = 'synapse-ai' | 'driftline' | 'maplewood' | 'bridgr' | 'decisiongraph' | 'proofrail';

export interface Step {
  title: string;
  detail: string;
}

export interface Project {
  slug: Slug;
  name: string;
  kind: string;
  /** One line, used on cards, at the top of the page and in search results. */
  summary: string;
  /** The question its model answers. */
  question: string;
  /** What the model stands for, for people who cannot see it. */
  model: string;
  /** Where the rule in the model comes from. */
  origin: string;
  categories: Category[];
  stack: string[];
  liveUrl?: string;
  liveNote?: string;
  sourceUrl: string;
  /** An older app of the same idea that is still online. */
  firstUrl?: string;
  shot?: { alt: string; caption: string; width: number; height: number };
  problem: string[];
  audience: string;
  how: { intro: string; steps: Step[] };
  decision?: { title: string; body: string[] };
  /** Short enough for a card. */
  result: string;
  proof: { points: string[]; measured: string };
  limits: string[];
}

export const categoryLabels: Record<Category, string> = {
  ai: 'AI',
  'web-app': 'Web app',
  'developer-tool': 'Developer tool',
};

export const projects: Project[] = [
  {
    slug: 'driftline',
    name: 'Driftline',
    kind: 'Esports scouting tool',
    summary: 'Finds when a League of Legends team changed how it plays, and says how sure it is.',
    question: 'In which game did this team change?',
    model:
      'Forty games in a row, with blocks piled up behind the game where the team most likely changed.',
    origin:
      'This is Driftline’s own detector, rewritten for the browser and checked against the original on 150 random seasons. The games are made up.',
    categories: ['web-app'],
    stack: ['Python', 'FastAPI', 'DuckDB', 'React', 'TypeScript'],
    liveUrl: 'https://driftline-psi-gray.vercel.app/',
    sourceUrl: 'https://github.com/lxyaverse/driftline',
    shot: {
      alt: 'Driftline’s drift radar, listing teams whose play changed, each with a confidence figure and a small before-and-after line.',
      caption: 'The drift radar. The banner on top states that every team and figure is synthetic.',
      width: 1600,
      height: 1000,
    },
    problem: [
      'A team that ignored an objective for nine weeks, then took it every game, has a season average near 50%. That number describes neither the team you watched nor the one you are about to play.',
      'Averages also hide how much to trust them. A rate from nineteen games looks the same as a rate from ninety.',
    ],
    audience: 'Coaches and analysts preparing for a match.',
    how: {
      intro: 'One command builds the data, one checks the statistics, and one serves the API and the interface together.',
      steps: [
        { title: 'Match events', detail: 'Read as a stream, then stored as Parquet files that DuckDB queries.' },
        { title: 'Per-game measures', detail: 'One row for each team, game and measure, in the order the games were played.' },
        { title: 'Change detection', detail: 'Works out the probability that a team changed, and a window of games for when.' },
        { title: 'Backtest', detail: 'Checks whether a team’s own history predicted its next games better than the league average.' },
        { title: 'Radar', detail: 'FastAPI serves the ranked findings to a React interface.' },
      ],
    },
    decision: {
      title: 'Weigh every possible split, not one at a time',
      body: [
        'The usual shortcut looks for the single best split, then repeats on each side. On a test team that went from 15% to 80% to 35%, that approach found nothing, because three phases blurred the evidence for any one split.',
        'Driftline adds up every way of dividing the season instead. It recovers both changes, and it gives a probability a coach can act on. It costs more computing, but a 120-game history still takes about 40 ms.',
      ],
    },
    result: 'Found 5 of 6 changes planted in synthetic data',
    proof: {
      points: [
        '5 of 6 planted changes confirmed, with a median timing error of one game.',
        'At most 1.2% of unchanged seasons were wrongly flagged.',
      ],
      measured:
        'The data generator writes the true changes to a file the pipeline never reads, and a validation command scores the results against it. False alarms were measured on 480 generated seasons with no change in them.',
    },
    limits: [
      'Every number here comes from synthetic data. It shows the method works, not anything about real teams.',
      'The one missed change reached only 12% confidence.',
      'I built it with AI coding agents. The repo documents how they were used.',
    ],
  },
  {
    slug: 'synapse-ai',
    name: 'Synapse AI',
    kind: 'Study tutor',
    summary: 'Turns your study notes into a tutor that shows the page behind each answer.',
    question: 'Which page holds the answer?',
    model:
      'Six pages of notes made of blocks, one block a word. Pages that share words with the question rise up.',
    origin:
      'The word count and the label are Synapse AI’s own. The full app first finds passages by meaning, and then Gemini writes the answer. The notes are samples.',
    categories: ['ai', 'web-app'],
    stack: ['React', 'FastAPI', 'Python', 'FAISS', 'Gemini API', 'SQLite'],
    liveUrl: 'https://synapse-ai-three-omega.vercel.app/',
    liveNote: 'needs sign-in',
    sourceUrl: 'https://github.com/lxyaverse/synapse-ai',
    problem: [
      'General chatbots answer fluently without saying where an answer came from. They do not know what you have already learned, or why you keep getting a topic wrong.',
      'Flashcards and fixed quizzes have the opposite problem: they never adapt to the person using them.',
    ],
    audience: 'Students and professionals working through their own course material.',
    how: {
      intro: 'You upload a PDF or text file. Every question after that is answered from it.',
      steps: [
        { title: 'Split the notes', detail: 'The file is cut into passages, and each keeps its page number.' },
        { title: 'Find passages', detail: 'FAISS returns the four passages closest in meaning to your question.' },
        { title: 'Filter', detail: 'Passages that share no words with the question are dropped.' },
        { title: 'Answer', detail: 'Gemini writes the answer from the passages that are left.' },
        { title: 'Cite', detail: 'You see up to three passages with page numbers, and a grounding label.' },
      ],
    },
    result: 'Answers come with the passages and pages behind them',
    proof: {
      points: [
        'Answers list up to three source passages with their page numbers.',
        'Each answer is labelled High, Medium or Low for how well your notes support it.',
      ],
      measured:
        'The label counts the words a question shares with the passages: six or more is High, two or more is Medium. I read this from the code. Answer quality has not been benchmarked.',
    },
    limits: [
      'Shared words are a rough signal. A passage can use the same words and still not answer the question.',
      'Data sits in a single SQLite database, which suits a demo more than many users at once.',
    ],
  },
  {
    slug: 'maplewood',
    name: 'Maplewood',
    kind: 'Multiplayer study town',
    summary: 'A calm autumn town in the browser where friends sit down and study together.',
    question: 'How do your footprints reach a friend?',
    model:
      'Two copies of the same autumn ground side by side. A walker leaves footprints on the left, and the same prints appear on the right a moment later.',
    origin:
      'A small model of how the game does it, made for this page.',
    categories: ['web-app'],
    stack: ['Three.js', 'JavaScript', 'Node.js', 'WebSockets'],
    liveUrl: 'https://maplewood.onrender.com/',
    liveNote: 'Discord sign-in, may take a minute to wake',
    sourceUrl: 'https://github.com/lxyaverse/MapleWood',
    shot: {
      alt: 'Maplewood’s start screen over a blocky autumn forest with a river, asking for a name, a city code and a coat colour.',
      caption: 'The start screen, running on my own computer. The live site asks you to sign in with Discord first.',
      width: 1600,
      height: 1001,
    },
    problem: [
      'Studying alone is easy to put off, and a video call is a tiring way to keep someone company.',
      'Maplewood gives friends a shared place instead. You walk to a café or the library, sit down, and start a focus timer beside each other.',
    ],
    audience: 'Students who study better with company.',
    how: {
      intro: 'The server only passes messages along. Each browser draws the town for itself.',
      steps: [
        { title: 'Join a town', detail: 'Everyone who types the same town code meets in the same place.' },
        { title: 'Share changes', detail: 'Each browser sends only what changed about its own player.' },
        { title: 'Relay', detail: 'A Node.js server merges the changes and sends them on, up to 20 times a second.' },
        { title: 'Draw', detail: 'Three.js draws the town and the other players in each browser.' },
      ],
    },
    decision: {
      title: 'Send the walk, not the footprints',
      body: [
        'Players leave footprints, and their friends should see them. The direct way is to send the marks on the ground to everyone.',
        'Maplewood sends none of that. Each browser already receives how every player moves, so it replays the footprints from the movement. The network carries less, and each browser does a little more work.',
      ],
    },
    result: 'Up to 24 people share a town in real time',
    proof: {
      points: [
        'Up to 24 players can be in one town, and the server turns away the next one.',
        'Everyone sees the others move in real time.',
      ],
      measured:
        'The test suite starts the real server, then checks message passing, late joiners, junk input, flooding and the player limit.',
    },
    limits: [
      'Players are trusted: each browser counts its own coins. That suits friends, not a public ranking.',
      'It runs on a free server that sleeps when nobody is there, so the first visit can be slow.',
      'I built it with AI coding agents.',
    ],
  },
  {
    slug: 'bridgr',
    name: 'Bridgr',
    kind: 'Freelance marketplace',
    summary: 'Ranks developers for a project and shows how each score was worked out.',
    question: 'Why did this developer come first?',
    model:
      'Six towers of blocks, one for each developer. Every block is one point for skills, budget or activity.',
    origin:
      'This is Bridgr’s own scoring, copied from the repo with its demo profiles. Nobody here is real.',
    categories: ['ai', 'web-app'],
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Amazon Aurora', 'NVIDIA NIM'],
    liveUrl: 'https://bridgr-marketplace.vercel.app/',
    sourceUrl: 'https://github.com/lxyaverse/bridgr-marketplace',
    firstUrl: 'https://bridgr-seven.vercel.app/',
    shot: {
      alt: 'Bridgr’s match list. Each developer card shows a total score split into skills, budget and verification bars.',
      caption: 'Match results with demo profiles. Each score is split into its three parts.',
      width: 1600,
      height: 721,
    },
    problem: [
      'A startup hiring its first freelancer sees a long list of profiles and little reason to trust the order they come in.',
      'Early-career developers lose out twice: they have few reviews, and nobody tells them why they ranked low.',
    ],
    audience: 'Startups hiring early-career developers.',
    how: {
      intro: 'Matching is plain arithmetic, so the same project always gives the same ranking. AI only helps with planning.',
      steps: [
        { title: 'Write a brief', detail: 'You list the skills you need and a budget.' },
        { title: 'Remove', detail: 'Developers who are not available are left out.' },
        { title: 'Score', detail: 'Skills count for 62 points, budget for 22 and verified activity for 16.' },
        { title: 'Explain', detail: 'The top five are shown with all three parts of the score.' },
        { title: 'Plan', detail: 'A model on NVIDIA NIM drafts milestones. If it fails, a standard plan is used.' },
      ],
    },
    decision: {
      title: 'Keep payments behind one file, shaped like the real thing',
      body: [
        'Payments are simulated, so marking a milestone as paid with a single line would have been enough for a demo.',
        'Instead, every payment goes through one file that copies the steps of a Stripe card payment: create, confirm, hold, release. A real provider can replace that file later without rewriting the contract pages. The cost is extra code around a payment that is not real yet.',
      ],
    },
    result: 'Every score splits into skills, budget and verification',
    proof: {
      points: [
        'Every match shows its three parts, and they add up to the total.',
        'The same brief and profiles always produce the same order.',
      ],
      measured: 'Read directly from the scoring code. It has not been tested against real hiring outcomes.',
    },
    limits: [
      'Card payments are simulated. No money moves.',
      'The weights are set by hand, not learned from data.',
      'I built it with v0, an AI app builder.',
    ],
  },
  {
    slug: 'decisiongraph',
    name: 'DecisionGraph',
    kind: 'Jira app',
    summary: 'Warns you when a Jira issue goes against a decision your team already wrote down.',
    question: 'Does this ticket break a rule?',
    model:
      'A ticket in front of five written decisions. A bridge of blocks runs to every decision the ticket touches.',
    origin:
      'This is DecisionGraph’s own matching rule with the demo decisions from its repo.',
    categories: ['ai', 'developer-tool'],
    stack: ['Atlassian Forge', 'JavaScript', 'React', 'Rovo', 'Jest'],
    sourceUrl: 'https://github.com/lxyaverse/decisiongraph-forge',
    problem: [
      'Teams agree on rules such as “all customer logins use OAuth 2.0”, write them in Confluence, and forget them.',
      'Months later someone plans work in Jira that breaks the rule. Nobody notices until the code is written.',
    ],
    audience: 'Engineering teams that plan in Jira and keep decisions in Confluence.',
    how: {
      intro: 'It runs inside Atlassian Cloud, as a panel on the Jira issue and an agent in Rovo chat.',
      steps: [
        { title: 'Import', detail: 'Reads Confluence pages titled “Decision Record” and stores each rule with its owner.' },
        { title: 'Compare', detail: 'Takes the words in a Jira issue and searches the stored decisions.' },
        { title: 'Grade', detail: 'A strong match is a possible conflict. A weak one is marked as related.' },
        { title: 'Warn', detail: 'The panel shows the rule, its owner and a link to the source page.' },
      ],
    },
    decision: {
      title: 'Match words on purpose, and leave the judgement to people',
      body: [
        'The check uses keywords. It does not try to decide whether an issue really breaks a rule.',
        'That makes each warning easy to explain, because it can name the words that matched. The cost is false alarms: an issue that follows the OAuth rule would match it too. So the panel asks for a review and never blocks the work.',
      ],
    },
    result: '30 automated tests for matching, import and storage',
    proof: {
      points: [
        'Each warning names the rule, its owner and the page it came from.',
        '30 automated tests cover matching, duplicate rules, Confluence import and storage.',
      ],
      measured: 'Counted from the test files in the repo. It has not been measured on a real team’s issues.',
    },
    limits: [
      'Keyword matching can flag work that follows the rule.',
      'It is set up for development sites and is not listed on the Atlassian Marketplace.',
      'I built it with AI coding agents for the Codegeist 2026 hackathon.',
    ],
  },
  {
    slug: 'proofrail',
    name: 'ProofRail',
    kind: 'Command-line checker',
    summary: 'Checks an AI agent’s “done” against real files and test runs.',
    question: 'The agent says it is done. Is it?',
    model:
      'A train carrying a claim rides through three checks and ends at a platform for pass, inconclusive or fail.',
    origin:
      'These are ProofRail’s own verdict rules. The evidence here is made up, while the real tool reads your files.',
    categories: ['developer-tool'],
    stack: ['Python', 'pytest', 'JavaScript'],
    sourceUrl: 'https://github.com/lxyaverse/stitch_proofrail_ai_verification_platform',
    shot: {
      alt: 'A ProofRail result panel reading “Verdict: pass”, with one check passed and the command it ran.',
      caption: 'A real result from the sample contract in the repo, run on my own computer.',
      width: 1600,
      height: 231,
    },
    problem: [
      'Coding agents say “done” when the tests were never run, or when the file they mention does not exist.',
      'Asking another AI model to check the work repeats the problem. It can be convinced too.',
    ],
    audience: 'Developers who hand work to coding agents.',
    how: {
      intro: 'You write down what “done” means as a list of checks. No AI model decides the result.',
      steps: [
        { title: 'Contract', detail: 'A JSON file lists the checks: files, contents, checksums, JSON values or tests.' },
        { title: 'Validate', detail: 'Unknown checks and unsafe paths are refused before anything runs.' },
        { title: 'Collect', detail: 'The engine reads the files and runs the approved test command.' },
        { title: 'Decide', detail: 'Each check passes, fails or is inconclusive. One failure fails the whole run.' },
      ],
    },
    decision: {
      title: 'A clean exit is not enough to pass',
      body: [
        'Most tools treat exit code 0 as success. A test run can exit cleanly after running no tests at all.',
        'ProofRail also looks for pytest’s own “passed” line. Without it, the answer is inconclusive. That is stricter and sometimes annoying, but missing evidence never turns into a pass.',
      ],
    },
    result: 'Missing evidence is never reported as a pass',
    proof: {
      points: [
        'The answer is always pass, fail or inconclusive, with the evidence saved beside it.',
        '304 automated tests pass.',
      ],
      measured: 'I ran the project’s own test suite on my computer. Another 18 tests were skipped there.',
    },
    limits: [
      'By default it is not a sandbox. The tests it runs have the same access as you do.',
      'Dishonest test code can still print a fake “passed” line. The repo includes a test that shows this.',
      'I built it with AI coding agents.',
    ],
  },
];

export const getProject = (slug?: string) => projects.find((project) => project.slug === slug);

export const nextProject = (slug: Slug) =>
  projects[(projects.findIndex((project) => project.slug === slug) + 1) % projects.length];
