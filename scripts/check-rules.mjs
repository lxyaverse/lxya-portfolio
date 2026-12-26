// Runs the rules on this site and the projects' own code on the same inputs and compares the answers.
// Usage: node scripts/check-rules.mjs <folder with the project repos>
import { execFileSync } from 'node:child_process';
import { readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const repos = path.resolve(process.argv[2] ?? '..');
const temp = path.join(os.tmpdir(), `rules-${process.pid}`);
const load = async (entry, name, options = {}) => {
  const outfile = `${temp}-${name}.mjs`;
  await build({ ...entry, outfile, bundle: true, format: 'esm', platform: 'node', logLevel: 'error', ...options });
  const module = await import(pathToFileURL(outfile).href);
  await rm(outfile);
  return module;
};
const mine = (name) => load({ entryPoints: [`src/rules/${name}.ts`] }, name);
const python = (code, input) =>
  JSON.parse(execFileSync(process.env.PYTHON || 'python', ['-c', code], { input: JSON.stringify(input), maxBuffer: 1 << 28 }));

let seed = 7;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pick = (list) => list[Math.floor(random() * list.length)];
const report = (name, cases, wrong) => {
  console.log(`${wrong ? 'FAIL' : 'ok  '} ${name}: ${cases - wrong} of ${cases} the same`);
  if (wrong) process.exitCode = 1;
};
const close = (a, b) => Math.abs(a - b) < 1e-9;

// Driftline
{
  const { readSeason } = await mine('driftline');
  const seasons = Array.from({ length: 150 }, () => {
    const rates = [random(), random(), random()];
    const cuts = [4 + Math.floor(random() * 14), 22 + Math.floor(random() * 14)];
    return Array.from({ length: pick([12, 25, 40, 60]) }, (_, i) => random() < rates[i < cuts[0] ? 0 : i < cuts[1] ? 1 : 2]);
  });
  const theirs = python(
    `import sys, json
sys.path.insert(0, ${JSON.stringify(path.join(repos, 'driftline/backend'))})
from driftline.analytics.changepoint import segment
out = []
for s in json.load(sys.stdin):
    r = segment([1.0 if x else 0.0 for x in s])
    out.append([r.prob_change, r.boundary_posterior, [[c.index, c.posterior, c.position_low, c.position_high] for c in r.change_points], [[g.start, g.end, g.mean] for g in r.segments]])
print(json.dumps(out))`,
    seasons
  );
  const wrong = seasons.filter((season, i) => {
    const a = readSeason(season);
    const [sure, boundary, changes, segments] = theirs[i];
    return !(
      close(a.sureOfChange, sure) &&
      a.boundary.every((value, t) => close(value, boundary[t])) &&
      a.changes.length === changes.length &&
      a.changes.every((c, k) => c.index === changes[k][0] && close(c.sure, changes[k][1]) && c.low === changes[k][2] && c.high === changes[k][3]) &&
      a.segments.length === segments.length &&
      a.segments.every((g, k) => g.start === segments[k][0] && g.end === segments[k][1] && close(g.rate, segments[k][2]))
    );
  });
  report('Driftline change detector', seasons.length, wrong.length);
}

// Synapse AI
{
  const { ground } = await mine('synapse');
  const { passages, questions } = await load({ entryPoints: ['src/play/notes.ts'] }, 'notes');
  const vocabulary = passages.join(' ').split(/\s+/);
  const asked = [...questions, ...Array.from({ length: 200 }, () => Array.from({ length: 1 + Math.floor(random() * 6) }, () => pick([...vocabulary, 'banana', 'why', 'Zürich'])).join(' '))];
  // Only the scoring half of the function is run: the text up to where it starts to build citations.
  const source = await readFile(path.join(repos, 'Synapse-Ai/backend/services/reliability_scoring.py'), 'utf8');
  const half = source.slice(source.indexOf('def generate_grounded_answer'), source.indexOf('    # Build citations list'));
  const theirs = python(
    `import sys, json, re
from typing import List, Dict, Any, Tuple
${half}    return scored_chunks, surviving_chunks, grounding_strength
passages, asked = json.load(sys.stdin)
chunks = [{"id": i, "page_num": i, "text": t} for i, t in enumerate(passages)]
out = []
for q in asked:
    scored, kept, label = generate_grounded_answer(q, chunks)
    out.append([sorted([c["chunk_id"], c["relevance_score"]] for c in scored), [c["chunk_id"] for c in kept[:3]], label])
print(json.dumps(out))`,
    [passages, asked]
  );
  const wrong = asked.filter((question, i) => {
    const a = ground(question, passages);
    const [scores, cited, label] = theirs[i];
    return !(a.label === label && scores.every(([id, value]) => a.scores[id] === value) && JSON.stringify(a.cited) === JSON.stringify(cited));
  });
  report('Synapse AI grounding label', asked.length, wrong.length);
}

// Bridgr
{
  const { rank, developers } = await mine('bridgr');
  const theirs = await load({ entryPoints: [path.join(repos, 'bridgr-marketplace/lib/matching.ts')] }, 'bridgr-original');
  const skills = [...new Set(developers.flatMap((person) => person.skills)), 'Rust'];
  const people = developers.map((d) => ({
    id: d.id, skill_tags: d.skills, rate_min: d.rateMin, rate_max: d.rateMax, availability: d.available,
    github_stats: d.commits === null ? null : { commits_last_12_months: d.commits },
    leetcode_stats: d.leetcode ? {} : null, codeforces_stats: d.codeforces ? {} : null,
  }));
  const briefs = Array.from({ length: 400 }, () => {
    const budgetMin = 100 * Math.floor(random() * 60);
    return { skills: skills.filter(() => random() < 0.25), budgetMin, budgetMax: budgetMin + 100 * Math.floor(random() * 30) };
  });
  const wrong = briefs.filter((brief) => {
    const b = theirs.rankMatches({ required_skills: brief.skills, budget_min: brief.budgetMin, budget_max: brief.budgetMax }, people);
    const a = rank(brief);
    return a.length !== b.length || a.some((row, i) => {
      const other = b[i];
      return row.person.id !== other.freelancer.id || row.score !== other.score || row.skills !== other.breakdown.skills ||
        row.budget !== other.breakdown.budget || row.activity !== other.breakdown.verification;
    });
  });
  report('Bridgr match score', briefs.length, wrong.length);
}

// DecisionGraph
{
  const { compare, decisions } = await mine('decisiongraph');
  const root = path.join(repos, 'decisiongraph-forge');
  const store = { name: 'store', setup: (b) => {
    b.onResolve({ filter: /^@forge\/kvs$/ }, () => ({ path: 'kvs', namespace: 'stub' }));
    b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({ contents: `
      const kept = new Map();
      export const WhereConditions = { beginsWith: () => null };
      const query = { where: () => query, limit: () => query, cursor: () => query, getMany: async () => ({ results: [...kept].map(([key, value]) => ({ key, value })), nextCursor: undefined }) };
      export const kvs = { get: async (k) => kept.get(k), set: async (k, v) => void kept.set(k, v), query: () => query };` }));
  } };
  const theirs = await load(
    { stdin: { contents: `export * from './src/decisions/store'; export * from './src/decisions/detect';`, resolveDir: root } },
    'decisions-original', { plugins: [store] }
  );
  for (const [i, d] of decisions.entries()) await theirs.upsertDecision({ id: `D${i}`, ...d, keywords: d.keywords.join(', ') });
  const { tickets } = await load({ entryPoints: ['src/play/tickets.ts'] }, 'tickets');
  const vocabulary = decisions.flatMap((d) => `${d.title} ${d.rule} ${d.keywords.join(' ')}`.split(/\s+/)).concat(['button', 'checkout', 'the', 'a', 'pay']);
  const asked = [...tickets.map((ticket) => ticket.text), ...Array.from({ length: 200 }, () => Array.from({ length: 1 + Math.floor(random() * 7) }, () => pick(vocabulary)).join(' '))];
  let wrong = 0;
  for (const text of asked) {
    const b = await theirs.detectConflicts({ summary: text });
    const a = compare(text);
    const same = a.length === b.length && a.every((match) => {
      const other = b.find(({ id }) => id === `D${match.index}`);
      return other && other.score === match.score && other.level === match.level && other.matchedTerms.join() === match.matched.join();
    });
    if (!same) wrong += 1;
  }
  report('DecisionGraph conflict check', asked.length, wrong);
}

// ProofRail
{
  const { judgeTests, decide } = await mine('proofrail');
  const outputs = ['', '3 passed in 0.02s', '===== 3 passed in 0.02s =====', '1 failed, 3 passed', 'passed', 'no tests ran in 0.01s', 'x\n12 passed'];
  const errors = ['', "No module named pytest", "No module named 'pytest'", 'No module named pytest_mock'];
  const runs = [-9, 0, 1, 2, 3, 4, 5, 9].flatMap((code) => outputs.flatMap((out) => errors.map((err) => [code, out, err])));
  const kinds = ['pass', 'fail', 'inconclusive'];
  const lists = [[], ...kinds.map((a) => [a]), ...kinds.flatMap((a) => kinds.map((b) => [a, b])), ...kinds.flatMap((a) => kinds.flatMap((b) => kinds.map((c) => [a, b, c])))];
  const theirs = python(
    `import sys, json
sys.path.insert(0, ${JSON.stringify(path.join(repos, 'stitch_proofrail_ai_verification_platform/proofrail'))})
from types import SimpleNamespace as S
from proofrail.profiles import _classify_pytest
from proofrail.verify import aggregate
from proofrail.models import Verdict
runs, lists = json.load(sys.stdin)
name = {"pass": Verdict.PASS, "fail": Verdict.FAIL, "inconclusive": Verdict.INCONCLUSIVE}
print(json.dumps([[_classify_pytest(*r)[0].name.lower() for r in runs], [aggregate([S(verdict=name[v]) for v in l]).name.lower() for l in lists]]))`,
    [runs, lists]
  );
  const wrong = runs.filter((run, i) => judgeTests(...run) !== theirs[0][i]).length + lists.filter((list, i) => decide(list) !== theirs[1][i]).length;
  report('ProofRail verdicts', runs.length + lists.length, wrong);
}
