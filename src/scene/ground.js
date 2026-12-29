// The ground: the cubes from inside the core, laid out as a landscape. It has six states, one for each thing I
// keep going back to, and each state runs a small real process. Nothing here touches three.js.
import { COLORS } from './colors';

export const NEAR = 2.3; // where the ground begins and ends, in scene units
export const FAR = -11;
export const FLOOR = -1.72;
export const SLOPE = 0.056;

const clamp = (n) => Math.min(1, Math.max(0, n));
const mod = (n, by) => ((n % by) + by) % by;
const soft = (n) => { const t = clamp(n); return t * t * (3 - 2 * t); };
const hash = (a, b = 0) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };
const noise = (x, y) => {
  const a = Math.floor(x), b = Math.floor(y), u = soft(x - a), v = soft(y - b);
  const top = hash(a, b) + (hash(a + 1, b) - hash(a, b)) * u;
  const low = hash(a, b + 1) + (hash(a + 1, b + 1) - hash(a, b + 1)) * u;
  return top + (low - top) * v;
};
const linear = (hex) => [1, 3, 5].map((at) => { const c = parseInt(hex.slice(at, at + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
const silver = linear('#c9cdd2');
const tints = Object.values(COLORS).map(linear);
const [cyan, yellow] = tints;

/** height, then red, green and blue. One array is reused for every cube. */
const put = (out, height, colour, bright) => { out[0] = height; out[1] = colour[0] * bright; out[2] = colour[1] * bright; out[3] = colour[2] * bright; };

/** A real quicksort, written down one swap at a time. */
const quicksort = (size) => {
  const list = Array.from({ length: size }, (_, i) => (i + 1) / size).sort((a, b) => hash(a, 7) - hash(b, 7));
  const states = [{ list: [...list], moved: [] }];
  const swap = (a, b) => { if (a === b) return; [list[a], list[b]] = [list[b], list[a]]; states.push({ list: [...list], moved: [a, b] }); };
  const sort = (from, to) => {
    if (from >= to) return;
    const pivot = list[to];
    let edge = from;
    for (let i = from; i < to; i += 1) if (list[i] < pivot) { swap(i, edge); edge += 1; }
    swap(edge, to);
    sort(from, edge - 1);
    sort(edge + 1, to);
  };
  sort(0, size - 1);
  return states;
};

/** Chooses a spacing so that the ground fills the window with no more than `count` cubes. */
export const lay = (count, aspect) => {
  const half = (z) => (10 - z) * 0.3153 * aspect + 0.35;
  const near = aspect < 0.8 ? 1.15 : NEAR; // phones need room for the words under it
  let step = 0.25;
  let cells = [];
  do {
    step += 0.01;
    cells = [];
    for (let gz = 0; near - gz * step >= FAR; gz += 1) {
      const z = near - gz * step;
      const wide = Math.floor(half(z) / step);
      for (let gx = -wide; gx <= wide; gx += 1) cells.push({ gx, gz, x: gx * step, z, wide, v: (NEAR - z) / (NEAR - FAR) });
    }
  } while (cells.length > count);
  const rows = cells.at(-1).gz + 1;
  const reach = cells.at(-1).wide;

  const bars = Math.max(12, Math.min(44, reach));
  const sorting = quicksort(bars);

  // What stays the same from frame to frame is worked out once.
  const towers = tints.map((_, k) => {
    const gz = Math.round(rows * [0.3, 0.52, 0.36, 0.6, 0.42, 0.5][k]);
    const wide = half(near - gz * step) / step;
    return { gz, gx: Math.round(((k - 2.5) / 2.5) * wide * 0.8), tall: [1.75, 2.3, 2.1, 2.5, 1.9, 1.6][k], on: k < 4 };
  });
  const branches = tints.map((_, k) => ({ from: Math.round(rows * (0.06 + k * 0.085)), to: (k % 2 ? 1 : -1) * (reach * (0.17 + Math.floor(k / 2) * 0.2)) }));
  cells.forEach((cell) => {
    const { gx, gz } = cell;
    cell.n = hash(gx, gz);
    cell.fade = 1 - soft((cell.v - 0.62) / 0.38) * 0.93;
    cell.rise = 0.6 + cell.v * 0.5;
    cell.wait = hash(gx * 0.7, gz * 1.3) * 0.25 + (cell.wide ? (gx / cell.wide) * 0.5 + 0.5 : 0) * 0.75;

    // notes
    const page = [Math.floor((gx + 6) / 13), Math.floor(gz / 14)];
    const px = mod(gx + 6, 13);
    const pz = mod(gz, 14);
    const seed = page[0] * 31 + page[1] * 17;
    cell.paper = px < 11 && pz < 12;
    cell.word = cell.paper && pz % 2 === 1 && px > 0 && px < 10 && px <= 4 + hash(seed, pz) * 6 && hash(seed + px, pz * 3) > 0.17;
    const passage = 1 + 2 * Math.floor(hash(seed, 5) * 4);
    cell.found = cell.word && hash(seed, 9) > 0.4 && (pz === passage || pz === passage + 2);

    // cluster
    cell.sx = mod(gx, 6);
    cell.sz = mod(gz + 1, 6);
    cell.node = Math.floor(gx / 6) * 13 + Math.floor((gz + 1) / 6) * 7;

    // branches
    cell.lane = Math.abs(gx) < 1 ? 6 : -1;
    branches.forEach(({ from, to }, k) => {
      if (gz < from) return;
      const path = Math.sign(to) * Math.min(Math.abs(to), (gz - from) * 1.5);
      if (cell.lane < 6 && Math.abs(gx - path) < (Math.abs(path) < Math.abs(to) ? 1.3 : 0.8)) { cell.lane = k; cell.along = gz - from; }
    });

    // skyline
    const bx = Math.floor(gx / 4);
    const bz = Math.floor(gz / 4);
    cell.street = mod(gx, 4) === 3 || mod(gz, 4) === 3;
    cell.house = 0.16 + hash(bx, bz) ** 2.4 * 1.25;
    cell.tower = towers.findIndex((tower) => Math.abs(gx - tower.gx) <= 1 && Math.abs(gz - tower.gz) <= 1);
    cell.tall = cell.tower < 0 ? 0 : towers[cell.tower].tall;
    cell.on = cell.tower >= 0 && towers[cell.tower].on;
  });

  const scenes = [
    // Artificial intelligence: pages of notes. A search passes over them and the passages it finds stand up.
    (cell, time, out) => {
      const t = mod(time, 7);
      const sweep = (t / 2.4) * 1.25 - 0.1;
      const lit = Math.exp(-(((cell.v - sweep) / 0.035) ** 2));
      if (!cell.paper) { put(out, 0.015, silver, 0.012); return; }
      if (!cell.word) { put(out, 0.04, silver, 0.03 + lit * 0.12); return; }
      if (!cell.found) { put(out, 0.14 + lit * 0.1, silver, 0.26 + lit * 0.9); return; }
      const up = soft((sweep - cell.v) * 7) * soft((7 - t) * 1.6);
      const from = 0.3 + lit;
      out[0] = 0.14 + up * 0.66;
      for (let k = 0; k < 3; k += 1) out[k + 1] = silver[k] * from * (1 - up) + yellow[k] * 1.9 * up;
    },
    // Quantitative development: every strip is a season sliding by. Past the bright line the team plays another way.
    (cell, time, out) => {
      const turn = Math.round(reach * 0.12 + Math.sin(cell.gz * 0.21) * 2.2);
      if (cell.gx === turn) { put(out, 0.34 + Math.sin(time * 2 + cell.gz * 0.5) * 0.06, silver, 1.7); return; }
      const after = soft((cell.gx - turn) / 3);
      const value = noise(cell.gx * 0.24 + time * 0.55, cell.gz * 0.33) * 0.7 + noise(cell.gx * 0.7 + time * 0.9, cell.gz * 0.9) * 0.3;
      const height = 0.05 + (cell.gx % 2 ? 0.45 : 1) * value ** 1.7 * (0.55 + after * 1.75);
      const bright = 0.025 + value ** 2 * (0.25 + after * 1.5);
      put(out, height, after > 0.5 ? cyan : silver, bright);
    },
    // Systems engineering: nodes full of pods, and packets on the streets between them. Now and then a node restarts.
    (cell, time, out) => {
      if (cell.sx > 3 || cell.sz > 3) {
        const down = cell.sx === 4 && cell.sz < 4;
        const lane = down ? cell.gx : cell.gz * 3 + 1;
        const at = mod((down ? cell.gz : cell.gx) - (hash(lane) > 0.5 ? 1 : -1) * time * (3 + hash(lane, 2) * 6) - hash(lane, 3) * 40, 17);
        const packet = (cell.sx === 4 || cell.sz === 4) && at < 2.2 ? 1 - at / 2.2 : 0;
        put(out, 0.02 + packet * 0.13, silver, 0.012 + packet * 2.6);
        return;
      }
      const turn = Math.floor(time / 5 + hash(cell.node, 4));
      const since = (time / 5 + hash(cell.node, 4) - turn) * 5;
      const ill = hash(cell.node, turn) > 0.88 ? soft(since * 2) * (1 - soft((since - 2.6) * 1.2)) : 0;
      const load = 0.24 + hash(cell.node, 1) * 0.75 + Math.sin(time * 0.8 + cell.node) * 0.08 + (cell.n - 0.5) * 0.16;
      put(out, load * (1 - ill) + 0.03, silver, (0.02 + load ** 2 * 0.2) * (1 - ill * 0.8) + (Math.sin(time * 3 + cell.n * 60) > 0.97 ? 0.9 : 0));
    },
    // Competitive programming: a quicksort. The front row is now, and each row behind it is one swap earlier.
    (cell, time, out) => {
      const last = sorting.length - 1;
      const now = mod(time * 7 - cell.gz, last + 14); // sorted, a short rest, then shuffled again
      const at = Math.min(last, now);
      const state = sorting[Math.floor(at)];
      const then = sorting[Math.min(last, Math.floor(at) + 1)];
      const bar = Math.max(0, Math.min(bars - 1, Math.floor(((cell.gx + reach) / (2 * reach + 1)) * bars)));
      let value = state.list[bar] + (then.list[bar] - state.list[bar]) * (at - Math.floor(at));
      value += (sorting[0].list[bar] - value) * soft((now - last - 8) / 6);
      const hot = now < last && state.moved.includes(bar);
      put(out, 0.05 + value ** 1.6 * 1.45, silver, hot ? 2 : 0.01 + value ** 3 * 0.55);
    },
    // Open source: one trunk and six branches, one for each public repo.
    (cell, time, out) => {
      if (cell.lane < 0) { put(out, 0.02 + cell.n * 0.05, silver, 0.018 + cell.n * 0.02); return; }
      const trunk = cell.lane === 6;
      const at = trunk ? cell.gz : cell.along;
      const pulse = Math.exp(-((mod(at - time * 9 - cell.lane * 5, 26) - 3) ** 2) / 3);
      const commit = mod(at, 5) === 2;
      put(out, (commit ? 0.62 : 0.2) + pulse * 0.3, trunk ? silver : tints[cell.lane], (commit ? 1.7 : 0.9) + pulse * 1.2);
    },
    // Building products: a town at night with six towers. The four that are online have their lights on.
    (cell, time, out) => {
      if (cell.tower >= 0) {
        const breath = cell.on ? 1.9 + Math.sin(time * 1.6 + cell.tower * 1.9) * 0.5 : 0.16;
        put(out, cell.tall * (cell.on ? 1 : 0.82), tints[cell.tower], breath);
        return;
      }
      if (cell.street) { put(out, 0.02, silver, 0.012); return; }
      const window = hash(cell.gx * 3 + Math.floor(time * 0.35 + cell.n * 9), cell.gz) > 0.93;
      put(out, cell.house, silver, window ? 1.2 : 0.02 + cell.house * 0.08);
    },
  ];
  return { cells, step, scenes };
};
