// Driftline's change detector, rewritten in TypeScript for this page.
// Original: backend/driftline/analytics/changepoint.py. scripts/check-rules.mjs compares the two.

const MIN_SEGMENT = 4;
const MAX_SEGMENTS = 5;
const PRIOR_ODDS = 0.15;
const THRESHOLD = 0.8;

export interface Change {
  /** The first game of the new phase, counted from zero. */
  index: number;
  sure: number;
  low: number;
  high: number;
}

export interface Reading {
  sureOfChange: number;
  /** For every game: the chance that a new phase starts there. */
  boundary: number[];
  segments: { start: number; end: number; rate: number }[];
  changes: Change[];
}

const table = (rows: number, columns: number, value: number) =>
  Array.from({ length: rows }, () => new Array<number>(columns).fill(value));

const addLogs = (values: number[]) => {
  const finite = values.filter((value) => value > -Infinity);
  if (!finite.length) return -Infinity;
  const peak = Math.max(...finite);
  return peak + Math.log(finite.reduce((sum, value) => sum + Math.exp(value - peak), 0));
};

const windowAround = (boundary: number[], index: number): [number, number] => {
  const near = boundary.reduce((sum, value, at) => (Math.abs(at - index) <= 12 ? sum + value : sum), 0);
  if (near <= 0) return [index, index];
  let low = index;
  let high = index;
  let held = boundary[index];
  while (held / near < 0.9) {
    const left = low > 0 ? boundary[low - 1] : -1;
    const right = high + 1 < boundary.length ? boundary[high + 1] : -1;
    if (left < 0 && right < 0) break;
    if (right >= left) held += boundary[(high += 1)];
    else held += boundary[(low -= 1)];
    if (high - low > 24) break;
  }
  return [low, high];
};

export const readSeason = (wins: boolean[]): Reading => {
  const n = wins.length;
  const factorial = [0];
  for (let i = 1; i <= n + 1; i += 1) factorial[i] = factorial[i - 1] + Math.log(i);
  const total = [0];
  wins.forEach((win, i) => total.push(total[i] + (win ? 1 : 0)));

  // How well one unchanging rate explains the games from start to end.
  const fit = (start: number, end: number) => {
    const won = total[end] - total[start];
    return factorial[won] + factorial[end - start - won] - factorial[end - start + 1];
  };

  const most = Math.max(1, Math.min(MAX_SEGMENTS, Math.floor(n / MIN_SEGMENT)));
  const forward = table(most + 1, n + 1, -Infinity);
  const backward = table(most + 1, n + 1, -Infinity);
  const best = table(most + 1, n + 1, -Infinity);
  const from = table(most + 1, n + 1, -1);
  const ways = table(most + 1, n + 1, 0);

  for (let t = MIN_SEGMENT; t <= n; t += 1) {
    forward[1][t] = fit(0, t);
    best[1][t] = forward[1][t];
    ways[1][t] = 1;
  }
  for (let t = 0; t <= n - MIN_SEGMENT; t += 1) backward[1][t] = fit(t, n);

  for (let k = 2; k <= most; k += 1) {
    for (let t = MIN_SEGMENT * k; t <= n; t += 1) {
      const terms: number[] = [];
      for (let s = MIN_SEGMENT * (k - 1); s <= t - MIN_SEGMENT; s += 1) {
        const piece = fit(s, t);
        terms.push(forward[k - 1][s] + piece);
        ways[k][t] += ways[k - 1][s];
        if (best[k - 1][s] + piece > best[k][t]) {
          best[k][t] = best[k - 1][s] + piece;
          from[k][t] = s;
        }
      }
      forward[k][t] = addLogs(terms);
    }
    for (let t = 0; t <= n - MIN_SEGMENT * k; t += 1) {
      const terms: number[] = [];
      for (let s = t + MIN_SEGMENT; s <= n - MIN_SEGMENT * (k - 1); s += 1) terms.push(fit(t, s) + backward[k - 1][s]);
      backward[k][t] = addLogs(terms);
    }
  }

  const prior = (k: number) => (k - 1) * Math.log(PRIOR_ODDS) - Math.log(ways[k][n]);
  const evidence = Array.from({ length: most }, (_, i) => forward[i + 1][n] + prior(i + 1));
  const whole = addLogs(evidence);
  const phases = evidence.map((value) => Math.exp(value - whole));

  const boundary = new Array<number>(n).fill(0);
  for (let k = 2; k <= most; k += 1) {
    for (let t = MIN_SEGMENT; t <= n - MIN_SEGMENT; t += 1) {
      const terms: number[] = [];
      for (let j = 1; j < k; j += 1) terms.push(forward[j][t] + backward[k - j][t]);
      const sum = addLogs(terms);
      if (sum > -Infinity) boundary[t] += Math.exp(sum + prior(k) - whole);
    }
  }

  let count = 1;
  for (let k = 2; k <= most; k += 1) if (best[k][n] + prior(k) > best[count][n] + prior(count)) count = k;
  const cuts: number[] = [];
  for (let t = n, k = count; k > 1; k -= 1) {
    t = from[k][t];
    cuts.unshift(t);
  }

  const edges = [0, ...cuts, n];
  return {
    sureOfChange: 1 - phases[0],
    boundary,
    segments: edges.slice(1).map((end, i) => ({ start: edges[i], end, rate: (total[end] - total[edges[i]]) / (end - edges[i]) })),
    changes: cuts
      .map((index, rank) => {
        const [low, high] = windowAround(boundary, index);
        return { index, sure: phases.slice(rank + 1).reduce((sum, value) => sum + value, 0), low, high };
      })
      .filter(({ sure }) => sure >= THRESHOLD),
  };
};
