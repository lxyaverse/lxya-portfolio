// Something to try for each project. The rules are the projects' own, ported in ./rules; the data is made up.
import { passages, questions } from '../data/notes';
import { developers, rank } from '../rules/bridgr';
import { compare, decisions } from '../rules/decisiongraph';
import { readSeason } from '../rules/driftline';
import { decide, judgeTests } from '../rules/proofrail';
import type { Verdict } from '../rules/proofrail';
import { ground, wordsIn } from '../rules/synapse';

type Child = Node | string;
const make = <K extends keyof HTMLElementTagNameMap>(tag: K, set: Record<string, unknown> = {}, ...children: Child[]) => {
  const node = document.createElement(tag);
  Object.entries(set).forEach(([key, value]) => {
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value as EventListener);
    else if (value !== undefined && value !== false) node.setAttribute(key, String(value));
  });
  node.append(...children);
  return node;
};

/** A row of choices where one is on. */
const choices = (label: string, options: string[], first: number, pick: (index: number) => void) => {
  const buttons = options.map((text, i) => make('button', { type: 'button', 'aria-pressed': i === first, onclick: () => { mark(i); pick(i); } }, text));
  const mark = (on: number) => buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === on)));
  return { node: make('div', { class: 'chips', role: 'group', 'aria-label': label }, ...buttons), mark };
};
const answer = () => {
  const node = make('div', { class: 'say', role: 'status' });
  return { node, say: (title: string, text: string) => node.replaceChildren(make('b', {}, title), text) };
};

const percent = (value: number) => {
  const whole = Math.round(value * 100);
  return whole >= 100 ? 'over 99%' : whole <= 0 ? 'under 1%' : `${whole}%`;
};
const upper = (text: string) => text[0].toUpperCase() + text.slice(1);

const driftline = (box: HTMLElement) => {
  const seasons = [
    ['Changed once', '0010000100010000001000101110111101111011'],
    ['Never changed', '0110100101101001011010110010110100101101'],
    ['Changed twice', '0000100000001111101111111110000010000000'],
  ];
  let games = [...seasons[0][1]].map((mark) => mark === '1');
  const pick = choices('Example seasons', seasons.map(([name]) => name), 0, (i) => { games = [...seasons[i][1]].map((mark) => mark === '1'); draw(); });
  const cells = games.map((_, i) => make('button', { type: 'button', onclick: () => { games[i] = !games[i]; pick.mark(-1); draw(); } }));
  const { node, say } = answer();
  const draw = () => {
    const { changes, segments, sureOfChange, boundary } = readSeason(games);
    cells.forEach((cell, i) => {
      cell.setAttribute('aria-pressed', String(games[i]));
      cell.setAttribute('aria-label', `Game ${i + 1}, ${games[i] ? 'won' : 'lost'}`);
      cell.style.setProperty('--odds', String(Math.min(1, boundary[i] || 0)));
    });
    const [change] = changes;
    if (!change) return say('No change worth reporting', `It is only ${percent(sureOfChange)} sure that anything changed. Below 80%, Driftline stays quiet.`);
    const before = segments.find(({ end }) => end === change.index);
    const after = segments.find(({ start }) => start === change.index);
    return say(
      `${upper(percent(change.sure))} sure they changed`,
      `${changes.length > 1 ? `It found ${changes.length} changes. The first is` : 'Most likely'} at game ${change.index + 1}${change.low < change.high ? `, somewhere between ${change.low + 1} and ${change.high + 1}` : ''}. They won ${Math.round((before?.rate ?? 0) * 100)}% before it and ${Math.round((after?.rate ?? 0) * 100)}% after.`
    );
  };
  box.append(
    make('p', {}, 'Forty games in a row. A filled square is a win, and the bar above a game shows how likely the change began there. Click any game to flip it.'),
    pick.node, make('div', { class: 'games', role: 'group', 'aria-label': 'Forty games, in order' }, ...cells), node
  );
  draw();
};

const synapse = (box: HTMLElement) => {
  const input = make('input', { id: 'question', type: 'text', maxlength: 120, autocomplete: 'off', value: questions[0], oninput: () => { pick.mark(questions.indexOf(input.value)); draw(); } });
  const pick = choices('Example questions', questions, 0, (i) => { input.value = questions[i]; draw(); });
  const leaves = passages.map(() => make('p'));
  const { node, say } = answer();
  const draw = () => {
    const { shared, cited, kept, label } = ground(input.value, passages);
    leaves.forEach((leaf, page) => {
      leaf.className = kept.length && cited.includes(page) ? 'hit' : '';
      leaf.replaceChildren(...passages[page].split(/(\s+)/).map((part) => (wordsIn(part).some((word) => shared[page].includes(word)) ? make('mark', {}, part) : part)));
    });
    const tiny = shared.every((words) => words.every((word) => word.length < 4));
    say(
      `${label} grounding`,
      !kept.length ? 'No page shares a word with that, so the answer would be marked as weakly supported.'
        : tiny ? 'Fooled. Only tiny words match, and this rule counts every word. It is one of the limits below.'
          : `Page ${cited[0] + 1} shares the most words. The tutor would read it before it answers, and show it to you.`
    );
  };
  box.append(make('p', {}, make('label', { for: 'question' }, 'Ask the notes something'), input), pick.node, node, make('div', { class: 'leaves' }, ...leaves));
  draw();
};

const bridgr = (box: HTMLElement) => {
  const skills = ['React', 'TypeScript', 'Next.js', 'Tailwind', 'Node.js', 'PostgreSQL', 'Docker', 'Figma'];
  const needed = new Set(skills.slice(0, 4));
  let budget = 4000;
  const chips = skills.map((skill) => make('button', { type: 'button', 'aria-pressed': needed.has(skill), onclick: (event: Event) => {
    if (!needed.delete(skill)) needed.add(skill);
    (event.currentTarget as HTMLElement).setAttribute('aria-pressed', String(needed.has(skill)));
    draw();
  } }, skill));
  const shown = make('span');
  const range = make('input', { id: 'budget', type: 'range', min: 500, max: 10000, step: 500, value: budget, style: 'width:100%', oninput: () => { budget = Number(range.value); draw(); } });
  const list = make('ol', { class: 'ranks' });
  const { node, say } = answer();
  const draw = () => {
    const low = Math.max(0, budget - 2000);
    shown.textContent = `Budget: ${low.toLocaleString('en')} to ${budget.toLocaleString('en')} dollars`;
    const ranked = rank({ skills: [...needed], budgetMin: low, budgetMax: budget });
    list.replaceChildren(...ranked.map((row) => {
      const parts = [['a', row.skills], ['b', row.budget], ['c', row.activity]] as const;
      return make('li', {}, row.person.name, make('i', { role: 'img', 'aria-label': `Skills ${row.skills}, budget ${row.budget}, activity ${row.activity}` }, ...parts.map(([name, size]) => make('span', { class: name, style: `width:${size}%` }))), make('strong', {}, String(row.score)));
    }));
    const [first, second] = ranked;
    const out = developers.filter(({ available }) => !available).map(({ name }) => name).join(' and ');
    say(first.score === second.score ? `${first.person.name} and ${second.person.name} tie` : `${first.person.name} comes first`,
      `${first.skills} points for skills, ${first.budget} for budget and ${first.activity} for activity. ${out} is not available, so Bridgr leaves that profile out.`);
  };
  box.append(
    make('div', { class: 'chips', role: 'group', 'aria-label': 'Skills you need' }, ...chips),
    make('p', {}, make('label', { for: 'budget' }, shown), range), node,
    make('p', { class: 'key dim' }, make('span', { style: '--c:#ffb020' }, 'Skills, up to 62'), make('span', { style: '--c:#ffe3ab' }, 'Budget, up to 22'), make('span', { style: '--c:#a35c00' }, 'Activity, up to 16')), list
  );
  draw();
};

const decisiongraph = (box: HTMLElement) => {
  // Demo tickets from the DecisionGraph repo's DEMO_DATA.md, shortened to their summaries.
  const tickets = [
    ['MongoDB', 'Provision MongoDB datastore for order history'],
    ['Plain text logs', 'Switch service log output to plain text format'],
    ['Credentials in the repo', 'Commit third-party service credentials to repo config'],
    ['Checkout button', 'Improve shopping cart checkout button accessibility'],
  ];
  const input = make('input', { id: 'ticket', type: 'text', maxlength: 140, autocomplete: 'off', value: tickets[0][1], oninput: () => { pick.mark(tickets.findIndex(([, text]) => text === input.value)); draw(); } });
  const pick = choices('Example tickets', tickets.map(([name]) => name), 0, (i) => { input.value = tickets[i][1]; draw(); });
  const rules = decisions.map(({ rule }) => make('li', {}, rule));
  const { node, say } = answer();
  const draw = () => {
    const matches = compare(input.value);
    rules.forEach((item, i) => { item.className = matches.find(({ index }) => index === i)?.level ?? ''; });
    const [best] = matches;
    if (!best) return say('Nothing to review', 'No written decision shares a meaningful word with this ticket.');
    const words = best.matched.map((word) => `“${word}”`).join(', ');
    return say(best.level === 'conflict' ? 'Possible conflict' : 'Related decision', `Matched ${words} for ${best.score} ${best.score === 1 ? 'point' : 'points'}. Three points make a warning. Ask the ${decisions[best.index].owner}.`);
  };
  box.append(make('p', {}, make('label', { for: 'ticket' }, 'Write a ticket'), input), pick.node, node, make('p', { class: 'dim' }, 'The five rules the team wrote down:'), make('ul', { class: 'rules' }, ...rules));
  draw();
};

const proofrail = (box: HTMLElement) => {
  type Evidence = [label: string, verdict: Verdict, why: string];
  const groups: [string, number, Evidence[]][] = [
    ['The report', 0, [['Is there', 'pass', ''], ['Is missing', 'fail', 'The report the agent mentioned does not exist.']]],
    ['The tests', 1, [
      ['3 passed', judgeTests(0, '3 passed in 0.02s'), ''],
      ['Clean exit, no tests ran', judgeTests(0, 'done'), 'The test command exited cleanly but never said “passed”. That proves nothing.'],
      ['1 failed', judgeTests(1, '1 failed, 2 passed'), 'A test failed.']]],
    ['The version', 0, [['2.0, as asked', 'pass', ''], ['1.9', 'fail', 'The version is 1.9, and the contract asks for 2.0.'], ['File will not open', 'inconclusive', 'The file with the version cannot be read.']]],
  ];
  const chosen = groups.map(([, first]) => first);
  const { node, say } = answer();
  const draw = () => {
    const evidence = groups.map(([, , options], i) => options[chosen[i]]);
    const verdict = decide(evidence.map(([, one]) => one));
    say(upper(verdict), evidence.find(([, one]) => one === verdict)?.[2] || 'Every check found its evidence. Only now does “done” count.');
  };
  box.append(make('p', {}, 'An agent says: “All done, tests pass.” Choose what is really on the disk.'),
    ...groups.map(([name, first, options], i) => make('div', {}, make('p', { style: 'margin-bottom:.4rem' }, name), choices(name, options.map(([label]) => label), first, (at) => { chosen[i] = at; draw(); }).node)), node);
  draw();
};

const maplewood = (box: HTMLElement) => {
  const W = 320, H = 400;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const towns = [0, 1].map(() => make('canvas', { width: W * 2, height: H * 2 }));
  const pens = towns.map((town) => town.getContext('2d') as CanvasRenderingContext2D);
  const colours = ['#8a3512', '#a34316', '#b9531b', '#752b10', '#98400f'];
  const ground = (pen: CanvasRenderingContext2D) => {
    pen.setTransform(2, 0, 0, 2, 0, 0);
    let seed = 7;
    const next = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let y = 0; y < H; y += 8) for (let x = 0; x < W; x += 8) { pen.fillStyle = colours[Math.floor(next() * 5)]; pen.fillRect(x, y, 8, 8); }
  };
  const start = { x: 70, y: 320 };
  const people = [0, 1].map(() => ({ ...start, px: start.x, py: start.y, left: true }));
  const sent: { at: number; x: number; y: number }[] = [];
  let goal = { x: 230, y: 110 }, own = false, delay = 600, last = 0, count = 0, lastSent = 0, on = false;
  const layers = [0, 1].map(() => { const layer = document.createElement('canvas'); layer.width = W * 2; layer.height = H * 2; return layer.getContext('2d') as CanvasRenderingContext2D; });
  layers.forEach(ground);
  const total = make('span', {}, '0');
  const walk = (who: number, x: number, y: number) => {
    const one = people[who], far = Math.hypot(x - one.px, y - one.py);
    if (far > 13) {
      const a = Math.atan2(y - one.py, x - one.px), side = one.left ? 5 : -5;
      layers[who].save(); layers[who].translate(x - Math.sin(a) * side, y + Math.cos(a) * side); layers[who].rotate(a);
      layers[who].fillStyle = '#3a1608'; layers[who].beginPath(); layers[who].ellipse(0, 0, 6, 3, 0, 0, 7); layers[who].fill(); layers[who].restore();
      one.px = x; one.py = y; one.left = !one.left;
    }
    one.x = x; one.y = y;
  };
  const paint = () => pens.forEach((pen, who) => {
    pen.setTransform(1, 0, 0, 1, 0, 0); pen.drawImage(layers[who].canvas, 0, 0); pen.setTransform(2, 0, 0, 2, 0, 0);
    if (!who && own) { pen.strokeStyle = '#fff'; pen.lineWidth = 2; pen.beginPath(); pen.arc(goal.x, goal.y, 9, 0, 7); pen.stroke(); }
    const { x, y } = people[who];
    pen.fillStyle = '#0a1a22'; pen.fillRect(x - 7, y - 20, 14, 20); pen.fillStyle = '#fff'; pen.fillRect(x - 6, y - 33, 12, 13);
  });
  const step = (now: number) => {
    if (!on || !box.isConnected) { on = false; return; }
    const passed = Math.min(50, now - last); last = now;
    const me = people[0], far = Math.hypot(goal.x - me.x, goal.y - me.y);
    if (far > 2) { const move = Math.min(far, passed * .07); walk(0, me.x + (goal.x - me.x) / far * move, me.y + (goal.y - me.y) / far * move); }
    else if (!own) goal = { x: 40 + Math.random() * 240, y: 60 + Math.random() * 310 };
    if (now - lastSent > 50 && far > 2) { lastSent = now; count += 1; total.textContent = count.toLocaleString('en'); sent.push({ at: now, x: me.x, y: me.y }); }
    while (sent.length && now - sent[0].at > delay) { const { x, y } = sent.shift()!; walk(1, x, y); }
    paint(); requestAnimationFrame(step);
  };
  const run = () => { if (on) return; on = true; last = performance.now(); requestAnimationFrame(step); };
  const send = (x: number, y: number) => { own = true; goal = { x: Math.min(W - 10, Math.max(10, x)), y: Math.min(H - 6, Math.max(36, y)) }; run(); };
  towns[0].addEventListener('pointerdown', (event) => { const r = towns[0].getBoundingClientRect(); send((event.clientX - r.left) / r.width * W, (event.clientY - r.top) / r.height * H); });
  const moves: [string, number, number][] = [['Left', -80, 0], ['Up', 0, -80], ['Down', 0, 80], ['Right', 80, 0]];
  const { node, say } = answer();
  say('No footprints were sent', 'Only positions travel. The trail on the right comes late, but it always ends up the same.');
  node.append(make('p', { 'aria-hidden': 'true' }, 'Positions sent: ', total));
  box.append(
    make('p', {}, 'Click the left screen to walk there. Your friend’s screen gets only your position, and draws the footprints by itself.'),
    make('div', { class: 'towns' }, make('div', {}, towns[0], make('p', {}, 'Your screen')), make('div', {}, towns[1], make('p', {}, 'Your friend’s screen'))),
    make('div', { class: 'chips', role: 'group', 'aria-label': 'Walk' }, ...moves.map(([name, x, y]) => make('button', { type: 'button', onclick: () => send((own ? goal : people[0]).x + x, (own ? goal : people[0]).y + y) }, name))),
    make('p', { style: 'margin-bottom:-.6rem' }, 'Connection'),
    choices('Connection', ['Fast', 'Normal', 'Slow'], 1, (i) => { delay = [100, 600, 2000][i]; }).node, node
  );
  paint();
  if (!still) new IntersectionObserver(([entry]) => { if (entry.isIntersecting) run(); else on = false; }).observe(towns[0]);
};

export const demos: Record<string, (box: HTMLElement) => void> = { driftline, 'synapse-ai': synapse, bridgr, decisiongraph, proofrail, maplewood };
