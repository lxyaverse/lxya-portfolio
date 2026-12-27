// What each project looks like when it is built out of small cubes. Every function returns a list of [x, y, z, size].
// They all fit in a ball of radius 1.45. build() adds a fifth number, the brightness.
import { readSeason } from '../rules/driftline';

const line = (from, to, steps, size) => Array.from({ length: steps }, (_, i) => {
  const t = steps > 1 ? i / (steps - 1) : 0;
  return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, from[2] + (to[2] - from[2]) * t, size];
});
const ball = ([x, y, z], radius, step, size) => {
  const out = [];
  for (let a = -radius; a <= radius; a += step) for (let b = -radius; b <= radius; b += step) for (let c = -radius; c <= radius; c += step) {
    const far = Math.hypot(a, b, c);
    if (far <= radius && far > radius - step * 1.5) out.push([x + a, y + b, z + c, size]);
  }
  return out;
};

/** Driftline: a season of forty games. Each bar is how often the team did it lately, so the change stands up. */
const driftline = () => {
  const wins = [...'0010000100010000001000101110111101111011'].map((mark) => mark === '1');
  const turn = readSeason(wins).changes[0].index;
  const out = [];
  for (let i = 0; i < 20; i += 1) {
    const near = wins.slice(Math.max(0, i * 2 - 2), i * 2 + 4);
    const tall = 2 + Math.round((near.filter(Boolean).length / near.length) * 14);
    for (let y = 0; y < tall; y += 1) for (let z = 0; z < 4; z += 1) out.push([(i - 9.5) * 0.122, -0.82 + y * 0.106, (z - 1.5) * 0.106, i * 2 >= turn - 1 ? 0.1 : 0.074]);
  }
  return out;
};

/** Synapse AI: an open book leaning towards you, with one page standing up. */
const synapse = () => {
  const out = [];
  const lean = 0.72;
  [168, 160, 151, 96, 29, 20, 12].forEach((degrees, page) => {
    const a = (degrees * Math.PI) / 180;
    for (let u = 1; u <= 13; u += 1) for (let v = 0; v < 15; v += 1) {
      const r = u * 0.088;
      const bend = page === 3 ? Math.sin(u * 0.2) * 0.1 : Math.sin((u / 13) * Math.PI) * 0.12;
      const y = Math.sin(a) * r + bend - 0.3;
      const z = (v - 7) * 0.1;
      out.push([Math.cos(a) * r + (page === 3 ? bend : 0), y * Math.cos(lean) - z * Math.sin(lean), y * Math.sin(lean) + z * Math.cos(lean), page === 3 ? 0.084 : 0.07]);
    }
  });
  return out;
};

/** Maplewood: a maple tree on its patch of ground. */
const maplewood = () => {
  const out = [];
  const step = 0.125;
  for (let x = -8; x <= 8; x += 1) for (let z = -8; z <= 8; z += 1) if (x * x + z * z <= 58) out.push([x * step, -1.02, z * step, 0.116]);
  for (let y = 0; y < 7; y += 1) for (let x = 0; x < 2; x += 1) for (let z = 0; z < 2; z += 1) out.push([(x - 0.5) * step, -0.9 + y * step, (z - 0.5) * step, 0.122]);
  [[0, 0.42, 0, 0.62], [-0.4, 0.16, 0.12, 0.4], [0.42, 0.2, -0.1, 0.42], [0.05, 0.86, 0.02, 0.34], [0.1, 0.18, 0.42, 0.36]].forEach(([x, y, z, radius]) => out.push(...ball([x, y, z], radius, step, 0.112)));
  [[-0.7, -0.93, 0.35], [0.55, -0.93, 0.55], [0.75, -0.93, -0.3], [-0.45, -0.93, -0.6], [0.2, -0.93, 0.8], [-0.85, -0.93, -0.1]].forEach(([x, y, z]) => out.push([x, y, z, 0.075]));
  return out;
};

/** Bridgr: a hanging bridge. */
const bridgr = () => {
  const out = [];
  const step = 0.09;
  for (let x = -14; x <= 14; x += 1) for (let z = -2; z <= 2; z += 1) out.push([x * step, -0.36, z * step, 0.082]);
  [-0.68, 0.68].forEach((x) => {
    [-0.24, 0.24].forEach((z) => { for (let y = -10; y <= 13; y += 1) for (let w = 0; w < 2; w += 1) out.push([x + (w - 0.5) * 0.085, y * 0.085, z, 0.082]); });
    [0.32, 0.86, 1.08].forEach((y) => out.push(...line([x, y, -0.2], [x, y, 0.2], 5, 0.082)));
  });
  [-0.24, 0.24].forEach((z) => {
    for (let i = -34; i <= 34; i += 1) {
      const x = i * 0.0378;
      const y = Math.abs(x) <= 0.68 ? -0.2 + ((x / 0.68) ** 2) * 1.28 : 1.08 - ((Math.abs(x) - 0.68) / 0.6) * 1.3;
      out.push([x, y, z, 0.05]);
      if (i % 4 === 0) for (let h = -0.28; h < y - 0.04; h += 0.075) out.push([x, h, z, 0.026]);
    }
  });
  return out;
};

/** DecisionGraph: one ticket in the middle, joined to the five decisions around it. */
const decisiongraph = () => {
  const spots = [[-0.95, 0.55, 0.15], [0.9, 0.72, -0.2], [1.02, -0.38, 0.28], [-0.1, -0.98, -0.12], [-0.98, -0.45, -0.3]];
  const out = [...ball([0, 0.02, 0], 0.32, 0.085, 0.08)];
  spots.forEach((spot, i) => {
    out.push(...ball(spot, i === 2 ? 0.25 : 0.19, 0.075, 0.07));
    [-0.03, 0.03].forEach((shift) => out.push(...line([shift, shift, 0], [spot[0] + shift, spot[1] + shift, spot[2]], 24, i === 2 ? 0.06 : 0.034)));
  });
  [[0, 1], [2, 3], [3, 4], [4, 0]].forEach(([a, b]) => out.push(...line(spots[a], spots[b], 26, 0.022)));
  return out;
};

/** ProofRail: a thick tick, standing on two rails. */
const proofrail = () => {
  const out = [];
  const stroke = (from, to, steps) => {
    const long = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const side = [-(to[1] - from[1]) / long, (to[0] - from[0]) / long];
    line([...from, 0], [...to, 0], steps, 0.088).forEach(([x, y]) => { for (let w = -2; w <= 2; w += 1) for (let z = -1; z <= 2; z += 1) out.push([x + side[0] * w * 0.092, y + side[1] * w * 0.092, (z - 0.5) * 0.092, 0.088]); });
  };
  stroke([-0.78, 0.1], [-0.27, -0.42], 8);
  stroke([-0.22, -0.4], [0.82, 0.82], 17);
  [-0.22, 0.22].forEach((z) => out.push(...line([-1.15, -0.8, z], [1.15, -0.8, z], 40, 0.052)));
  for (let i = -6; i <= 6; i += 1) out.push(...line([i * 0.18, -0.87, -0.34], [i * 0.18, -0.87, 0.34], 10, 0.05));
  return out;
};

const near = (x, y, z, [a, b, c], far) => Math.hypot(x - a, y - b, z - c) < far;

/** How bright each cube is, so the part that matters stands out from the rest. */
const tones = [
  (x, y, z, size) => (size > 0.09 ? 1 : 0.3),
  (x, y, z, size) => (size > 0.08 ? 1 : 0.34),
  (x, y, z) => (y < -1 ? 0.2 : y < -0.02 && Math.abs(x) < 0.1 && Math.abs(z) < 0.1 ? 0.16 : 0.92),
  (x, y, z, size) => (size < 0.06 ? 0.8 : Math.abs(Math.abs(x) - 0.68) < 0.1 ? 1 : 0.42),
  (x, y, z, size) => (size === 0.06 || near(x, y, z, [0, 0.02, 0], 0.36) || near(x, y, z, [1.02, -0.38, 0.28], 0.28) ? 1 : 0.34),
  (x, y, z, size) => (size > 0.08 ? 1 : 0.3),
];

/** All six, cut or filled to the same number of cubes so that one can turn into the next. */
export const build = (count) => [driftline, synapse, maplewood, bridgr, decisiongraph, proofrail].map((make, shape) => {
  const cubes = make();
  const out = new Float32Array(count * 5);
  const keep = Math.min(1, count / cubes.length);
  for (let i = 0; i < count; i += 1) {
    const cube = cubes[keep < 1 ? Math.floor(i / keep) : i % cubes.length];
    out.set([cube[0], cube[1], cube[2], keep === 1 && i >= cubes.length ? 0 : cube[3], tones[shape](...cube)], i * 5);
  }
  return out;
});
