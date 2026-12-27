// One pinned scene for each project. Each draws the project's own rule at work, and the scroll plays it.
// Everything is drawn in its finished state first, so it still reads without motion.
import React from 'react';
import { passages, questions } from '../data/notes';
import { rank, score, developers } from '../rules/bridgr';
import { compare, decisions } from '../rules/decisiongraph';
import { readSeason } from '../rules/driftline';
import { judgeTests } from '../rules/proofrail';
import { ground, wordsIn } from '../rules/synapse';

const percent = (value) => `${Math.round(value * 100)}%`;

// ---- Driftline: an average that describes no game ----
const season = [...'0010000100010000001000101110111101111011'].map((mark) => mark === '1');
const reading = readSeason(season);
const turn = reading.changes[0].index;
const share = (games) => games.filter(Boolean).length / games.length;
const all = share(season);
const before = share(season.slice(0, turn));
const after = share(season.slice(turn));

const driftline = {
  beats: [
    ['Forty games, one after another', 'A tall bar is a game where the team took the objective. A short bar is a game where it did not.'],
    [`The season average says ${percent(all)}`, 'It is a tidy number. The team never played a stretch of games that looked like it.'],
    [`The team changed at game ${turn + 1}`, `It went from ${percent(before)} to ${percent(after)}. Driftline finds the game, and says how sure it is.`],
  ],
  made: 'A made-up season, read by Driftline’s own detector.',
  Draw: () => (
    <div className="stage dl" role="img" aria-label={`Forty bars. The average is ${percent(all)}, but it is ${percent(before)} before game ${turn + 1} and ${percent(after)} after it.`}>
      {season.map((won, i) => <i key={i} className={i === turn ? 'turn' : won ? 'won' : ''} />)}
      <b className="dl-a" style={{ left: 0, width: `${(turn / 40) * 100}%`, bottom: `${before * 100}%` }}><span>{percent(before)}</span></b>
      <b className="dl-b" style={{ left: `${(turn / 40) * 100}%`, right: 0, bottom: `${after * 100}%` }}><span>{percent(after)}</span></b>
      <b className="dl-c" style={{ left: 0, right: 0, bottom: `${all * 100}%`, opacity: 0 }}><span>{percent(all)}</span></b>
    </div>
  ),
  play: (line, q) => line
    .from(q('.dl i'), { scaleY: 0, transformOrigin: 'bottom', stagger: 0.018, duration: 0.3, ease: 'power2.out' }, 0)
    .set(q('.dl i.turn'), { backgroundColor: '#8d8d8d' }, 0)
    .set(q('.dl-a, .dl-b'), { opacity: 0 }, 0)
    .fromTo(q('.dl-c'), { opacity: 1, scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 0.45, ease: 'power2.inOut', immediateRender: false }, 1.05)
    .set(q('.dl-c'), { opacity: 0 }, 2.05).set(q('.dl-a, .dl-b'), { opacity: 1 }, 2.05)
    .from(q('.dl-a'), { bottom: `${all * 100}%`, duration: 0.5, ease: 'power3.inOut' }, 2.05)
    .from(q('.dl-b'), { bottom: `${all * 100}%`, duration: 0.5, ease: 'power3.inOut' }, 2.05)
    .to(q('.dl i.turn'), { backgroundColor: 'var(--c)', duration: 0.2 }, 2.45),
};

// ---- Synapse AI: which page holds the answer ----
const asked = ground(questions[0], passages);
const best = asked.cited[0];
const synapse = {
  beats: [
    ['Six pages of notes', 'You ask in your own words. The notes do not have to use the same sentence.'],
    ['Pages with nothing in common fall away', 'The words your question shares with a page are marked. A page that shares none is dropped.'],
    [`The answer comes from page ${best + 1}`, 'The tutor reads the pages that are left, then shows you which ones it used.'],
  ],
  made: 'Sample notes and Synapse AI’s own word filter. The full app first searches by meaning.',
  Draw: () => (
    <div className="stage sy">
      <p className="sy-ask">{questions[0]}</p>
      {passages.map((passage, page) => (
        <p key={page} className={`sy-page ${asked.scores[page] ? 'keep' : 'off'} ${page === best ? 'best' : ''}`}>
          {passage.split(/(\s+)/).map((part, i) => (wordsIn(part).some((word) => asked.shared[page].includes(word)) ? <em key={i}>{part}</em> : part))}
          {page === best && <b>Page {best + 1}</b>}
        </p>
      ))}
    </div>
  ),
  play: (line, q) => line
    .from(q('.sy-ask'), { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.55, ease: 'none' }, 0.1)
    .fromTo(q('.sy-page'), { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.05, duration: 0.35 }, 0)
    .from(q('.sy em'), { backgroundSize: '0% 100%', color: '#b5b5b5', stagger: 0.03, duration: 0.2, ease: 'none' }, 1.1)
    .to(q('.sy .off'), { opacity: 0.13, duration: 0.35 }, 1.5)
    .to(q('.sy .keep:not(.best)'), { opacity: 0.45, duration: 0.3 }, 2.1)
    .to(q('.sy .best'), { backgroundColor: '#262626', color: '#f5f5f5', scale: 1.06, duration: 0.4 }, 2.1)
    .from(q('.sy .best b'), { opacity: 0, duration: 0.2 }, 2.35),
};

// ---- Maplewood: send the walk, not the footprints ----
const steps = Array.from({ length: 15 }, (_, i) => {
  const t = i / 14;
  const x = 60 + t * 270;
  const y = 330 - Math.sin(t * 2.6) * 190 - t * 40;
  const slope = Math.atan2(-Math.cos(t * 2.6) * 190 * 2.6 - 40, 270);
  const side = i % 2 ? 9 : -9;
  // Rounded, because Node and the browser can differ in the last digit and React compares the two.
  const near = (value) => Math.round(value * 100) / 100;
  return { x: near(x - Math.sin(slope) * side), y: near(y + Math.cos(slope) * side), turn: near((slope * 180) / Math.PI), px: near(x), py: near(y) };
});
const tiles = (() => {
  const tones = ['#8a3512', '#a34316', '#b9531b', '#752b10', '#98400f'];
  let seed = 7;
  const next = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const rows = tones.map(() => '');
  for (let y = 0; y < 400; y += 20) for (let x = 0; x < 400; x += 20) rows[Math.floor(next() * 5)] += `M${x} ${y}h20v20h-20z`;
  return rows.map((d, i) => <path key={i} d={d} fill={tones[i]} />);
})();
const Town = ({ x, name }) => (
  <g transform={`translate(${x} 0)`} className={name}>
    {tiles}
    {steps.map((s, i) => <ellipse key={i} className="print" cx={s.x} cy={s.y} rx="9" ry="4.5" fill="#35130a" transform={`rotate(${s.turn} ${s.x} ${s.y})`} />)}
    <g className="walker" transform={`translate(${steps[14].px} ${steps[14].py})`}><rect x="-11" y="-32" width="22" height="32" fill="#0b1c25" /><rect x="-9" y="-51" width="18" height="19" fill="#fff" /></g>
  </g>
);
const maplewood = {
  beats: [
    ['You walk, and leave footprints', 'Your browser draws them as you go. Your friend should see them too.'],
    ['Only your position is sent', 'A few numbers cross the network, up to 20 times a second. No picture of the ground does.'],
    ['Their browser walks it again', 'It replays the same movement, so the same footprints appear on the other side.'],
  ],
  made: 'A small drawing of how the game does it.',
  Draw: () => (
    <div className="stage mw">
      <svg viewBox="0 0 1000 400" role="img" aria-label="Two copies of the same ground. Dots travel between them, and the same footprints appear on both.">
        <Town x={0} name="mine" />
        {Array.from({ length: 9 }, (_, i) => <circle key={i} className="sent" cx={420 + i * 20} cy="200" r="4" fill="#ff6a2b" />)}
        <Town x={600} name="theirs" />
      </svg>
    </div>
  ),
  play: (line, q) => {
    const walk = (who, at) => {
      line.from(q(`.${who} .print`), { opacity: 0, stagger: 0.055, duration: 0.02 }, at);
      line.fromTo(q(`.${who} .walker`), { attr: { transform: `translate(${steps[0].px} ${steps[0].py})` } }, { keyframes: steps.slice(1).map((s) => ({ attr: { transform: `translate(${s.px} ${s.py})` }, duration: 0.055, ease: 'none' })) }, at);
    };
    walk('mine', 0.05);
    line.fromTo(q('.sent'), { opacity: 0, x: -30 }, { opacity: 1, x: 0, stagger: 0.07, duration: 0.2 }, 1.1).to(q('.sent'), { x: 14, opacity: 0.25, stagger: 0.04, duration: 0.3 }, 2.2);
    walk('theirs', 2);
    return line;
  },
};

// ---- Bridgr: a score you can take apart ----
const brief = { skills: ['React', 'TypeScript', 'Next.js', 'Tailwind'], budgetMin: 2000, budgetMax: 4000 };
const ranked = rank(brief);
const unsorted = developers.filter(({ available }) => available).map((person) => score(brief, person));
const bridgr = {
  beats: [
    ['Skills count for 62 points', `The brief asks for ${brief.skills.slice(0, 3).join(', ')} and ${brief.skills[3]}. Matching all four earns the full 62.`],
    ['Budget adds up to 22, activity up to 16', 'Activity means commits and solved problems on accounts the developer has connected.'],
    [`${ranked[0].person.name} comes first, and you can see why`, 'The order is the sum of three bars. The same brief always gives the same list.'],
  ],
  made: 'Bridgr’s own scoring with its demo profiles. Nobody here is real.',
  Draw: () => (
    <div className="stage br">
      {ranked.map((row, i) => (
        <div className="br-row" key={row.person.id} data-from={unsorted.findIndex(({ person }) => person.id === row.person.id) - i}>
          <span>{row.person.name}</span>
          <span className="br-bar" role="img" aria-label={`Skills ${row.skills}, budget ${row.budget}, activity ${row.activity}`}><i className="a" style={{ width: `${row.skills}%` }} /><i className="b" style={{ width: `${row.budget}%` }} /><i className="c" style={{ width: `${row.activity}%` }} /></span>
          <strong>{row.score}</strong>
        </div>
      ))}
      <p className="key dim" style={{ marginTop: '1rem' }}><span>Skills</span><span style={{ '--c': '#ffe3ab' }}>Budget</span><span style={{ '--c': '#a35c00' }}>Activity</span></p>
    </div>
  ),
  play: (line, q) => line
    .set(q('.br-row'), { yPercent: (_, row) => Number(row.dataset.from) * 100 }, 0)
    .from(q('.br .a'), { width: 0, stagger: 0.07, duration: 0.45, ease: 'power2.out' }, 0.1)
    .from(q('.br .b'), { width: 0, stagger: 0.05, duration: 0.3, ease: 'power2.out' }, 1.1)
    .from(q('.br .c'), { width: 0, stagger: 0.05, duration: 0.3, ease: 'power2.out' }, 1.5)
    .from(q('.br strong'), { opacity: 0, stagger: 0.04, duration: 0.2 }, 2.05)
    .to(q('.br-row'), { yPercent: 0, duration: 0.5, ease: 'power3.inOut' }, 2.2),
};

// ---- DecisionGraph: a ticket meets the rules ----
const ticket = 'Commit third-party service credentials to repo config';
const matches = compare(ticket);
const top = matches[0];
const level = (i) => matches.find(({ index }) => index === i);
const spots = decisions.map((_, i) => ({ wide: [60, 2 + i * 20.5], small: [30, 21 + i * 16.2] }));
const decisiongraph = {
  beats: [
    ['Someone writes a ticket', 'It sounds harmless. Months ago, the team wrote down five rules.'],
    ['The words are compared', `“${top.matched.join('”, “')}” also ${top.matched.length > 1 ? 'appear' : 'appears'} in a rule. A shared keyword is worth three points.`],
    ['The rule finds the ticket', `${top.score} points is a possible conflict. The panel names the rule and its owner, the ${decisions[top.index].owner}, and asks for a review.`],
  ],
  made: 'DecisionGraph’s own matching rule with the demo decisions from its repo.',
  Draw: () => (
    <div className="stage dg">
      {['wide', 'small'].map((size) => (
        <svg key={size} className={size} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {spots.map((spot, i) => level(i) && (size === 'wide'
            ? <path key={i} d={`M32 50C47 50 45 ${spot.wide[1] + 7} 60 ${spot.wide[1] + 7}`} strokeWidth={1 + level(i).score * 1.2} />
            : <path key={i} d={`M10 14V${spot.small[1] + 1}Q10 ${spot.small[1] + 5} 30 ${spot.small[1] + 5}`} strokeWidth={1 + level(i).score} />))}
        </svg>
      ))}
      <div className="dg-ticket">{ticket}</div>
      {decisions.map((decision, i) => (
        <div key={decision.title} className={`dg-rule ${level(i)?.level === 'conflict' ? 'hot' : ''}`} style={{ '--x': `${spots[i].wide[0]}%`, '--y': `${spots[i].wide[1]}%`, '--sx': `${spots[i].small[0]}%`, '--sy': `${spots[i].small[1]}%` }}>{decision.title}</div>
      ))}
    </div>
  ),
  play: (line, q) => line
    .from(q('.dg-ticket'), { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.4, ease: 'power2.inOut' }, 0.05)
    .from(q('.dg-rule'), { x: 60, opacity: 0, stagger: 0.07, duration: 0.3 }, 0.35)
    .set(q('.dg .hot'), { backgroundColor: '#141414', color: '#f5f5f5' }, 0)
    .from(q('.dg svg.wide'), { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.6, ease: 'power1.inOut' }, 1.1)
    .from(q('.dg svg.small'), { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.6, ease: 'power1.inOut' }, 1.1)
    .to(q('.dg .hot'), { backgroundColor: 'var(--c)', color: '#050505', scale: 1.05, duration: 0.3 }, 2.1)
    .to(q('.dg-rule:not(.hot)'), { opacity: 0.35, duration: 0.3 }, 2.1),
};

// ---- ProofRail: "done" has to be proved ----
const checks = [
  ['The report file exists', 'pass'],
  ['The version is 2.0, as asked', 'pass'],
  ['The tests exited cleanly, but never printed “passed”', judgeTests(0, 'done')],
];
const proofrail = {
  beats: [
    ['The agent says it is done', 'That is a claim. ProofRail treats it as one, and opens the contract you wrote.'],
    ['Each check needs evidence', 'It reads the files and runs the tests itself. No AI model is asked for an opinion.'],
    ['No evidence, no pass', 'A clean exit with no test results proves nothing. One unclear check is enough to hold the whole run.'],
  ],
  made: 'ProofRail’s own verdict rules, with made-up evidence.',
  Draw: () => (
    <div className="stage pr">
      <p className="pr-word"><span>“Done.”</span><span>Inconclusive</span></p>
      <ul>{checks.map(([name, verdict]) => <li key={name}><span>{name}</span><b className={verdict}>{verdict}</b></li>)}</ul>
    </div>
  ),
  play: (line, q) => line
    .set(q('.pr-word span:last-child'), { yPercent: 115 }, 0)
    .from(q('.pr-word span:first-child'), { fontStretch: '50%', duration: 0.6 }, 0.05)
    .from(q('.pr li'), { opacity: 0, y: 40, stagger: 0.12, duration: 0.3 }, 0.95)
    .from(q('.pr li b'), { clipPath: 'inset(0% 100% 0% 0%)', stagger: 0.26, duration: 0.18, ease: 'none' }, 1.25)
    .to(q('.pr-word span:first-child'), { yPercent: -115, duration: 0.35, ease: 'power3.inOut' }, 2.1)
    .to(q('.pr-word span:last-child'), { yPercent: 0, duration: 0.35, ease: 'power3.inOut' }, 2.1),
};

export const scenes = { driftline, 'synapse-ai': synapse, maplewood, bridgr, decisiongraph, proofrail };
