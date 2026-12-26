// The arrangements. Each function takes the state of a page and returns where all 720 blocks belong.
import { BLOCKS } from './types';
import type { Model, Put } from './types';
import type { Reading } from '../rules/driftline';
import type { Scored } from '../rules/bridgr';
import type { Match } from '../rules/decisiongraph';
import type { Verdict } from '../rules/proofrail';

const chance = (i: number, salt = 0) => {
  const x = Math.sin(i * 91.7 + salt * 47.3) * 24634.6345;
  return x - Math.floor(x);
};

/** Lays the blocks from `first` to `last` as a tiled floor, stretched to fill width by depth exactly. */
const plate = (put: Put, first: number, last: number, x: number, z: number, w: number, d: number, tone: number, y = 0, h = 0.3) => {
  const count = last - first;
  if (count <= 0) return;
  const rows = Math.max(1, Math.round(Math.sqrt((count * d) / w)));
  const deep = d / rows;
  for (let row = 0, i = first; row < rows; row += 1) {
    const here = Math.floor(((row + 1) * count) / rows) - Math.floor((row * count) / rows);
    const wide = w / here;
    for (let c = 0; c < here; c += 1, i += 1) {
      put(i, x - w / 2 + (c + 0.5) * wide, y, z - d / 2 + (row + 0.5) * deep, wide - 0.06, h, deep - 0.06, tone);
    }
  }
};

const tilt = (wide: [number, number], tall: [number, number]) => (shape: number): [number, number] => (shape < 1.15 ? tall : wide);

/* Driftline: 40 games in front, and 360 guesses piled up where the change probably began. */
export const GAMES = 40;
const GUESSES = 360;

export const driftlineModel = (games: boolean[], reading: Reading, flip?: (game: number) => void): Model => {
  const { boundary, sureOfChange, changes } = reading;
  const mass = boundary.reduce((sum, value) => sum + value, 0) || 1;
  const shares = [1 - sureOfChange, ...boundary.map((value) => (value / mass) * sureOfChange)];
  // Largest remainder, so the piles always add up to 360.
  const exact = shares.map((share) => share * GUESSES);
  const piles = exact.map(Math.floor);
  exact
    .map((value, i) => [value - piles[i], i])
    .sort((a, b) => b[0] - a[0])
    .slice(0, GUESSES - piles.reduce((sum, n) => sum + n, 0))
    .forEach(([, i]) => (piles[i] += 1));
  const likely = (game: number) => changes.some(({ low, high }) => game >= low && game <= high);

  const spots: [number, number, number, number][] = [];
  piles.forEach((count, pile) => {
    for (let n = 0; n < count; n += 1) {
      if (pile === 0) spots.push([-25 + (n % 5), 0.3 + Math.floor(n / 25) * 0.98, -3.5 + (Math.floor(n / 5) % 5), 0]);
      else spots.push([pile - 1 - 19.5, 0.3 + Math.floor(n / 5) * 0.98, -3.5 + (n % 5), likely(pile - 1) ? 2 : 0]);
    }
  });
  const peak = changes[0];
  const top = peak ? 0.3 + Math.ceil(piles[peak.index + 1] / 5) : 0;

  return {
    key: 'driftline',
    bounds: [-26, 0, -4.5, 20.5, 15, 5],
    view: tilt([0.72, 0.42], [0.98, 0.5]),
    draw: (put) => {
      games.forEach((win, g) => put(g, g - 19.5, 0.3, 3.4, 0.9, win ? 2.6 : 0.5, 0.95, win ? 3 : 5));
      spots.forEach(([x, y, z, tone], n) => put(GAMES + n, x, y, z, 0.92, 0.92, 0.92, tone));
      plate(put, GAMES + GUESSES, BLOCKS - 30, 0, 0, 40, 8.6, 1);
      plate(put, BLOCKS - 30, BLOCKS, -23, -1.5, 5.2, 5.2, 1);
    },
    labels: [
      { text: 'Game 1', at: [-19.5, 0, 6.4] },
      { text: 'Game 40', at: [19.5, 0, 6.4] },
      { text: 'No change', at: [-23, 0, 3.4] },
      ...(peak ? [{ text: `Game ${peak.index + 1}`, at: [peak.index - 19.5, Math.min(top, 15) + 1.4, -1.5] as [number, number, number], strong: true }] : []),
    ],
    canPick: (block) => Boolean(flip) && block < GAMES,
    onPick: (block) => {
      if (!flip || block >= GAMES) return false;
      flip(block);
      return true;
    },
  };
};

/* Synapse AI: six pages of notes on a desk. Every small block is one word. */
export const synapseModel = (pages: { word: string; hit: boolean }[][], scores: number[], cited: number[]): Model => {
  const spots: { page: number; x: number; z: number; w: number; hit: boolean }[] = [];
  pages.forEach((words, page) => {
    let x = -4.6;
    let line = 0;
    words.forEach(({ word, hit }) => {
      const w = 0.36 + word.length * 0.29;
      if (x + w > 4.7) {
        x = -4.6;
        line += 1;
      }
      spots.push({ page, x: x + w / 2, z: -4.9 + line * 1.2, w, hit });
      x += w + 0.24;
    });
  });
  const centre = (page: number) => [((page % 3) - 1) * 12, page < 3 ? -6.7 : 6.7];
  const lift = (page: number) => (scores[page] > 0 ? 0.8 + Math.min(scores[page], 5) * 1.7 : 0);
  const best = cited[0];
  return {
    key: 'synapse-ai',
    bounds: [-18, 0, -13, 18, 5, 13],
    view: tilt([0.3, 0.82], [0.22, 0.98]),
    draw: (put) => {
      for (let page = 0; page < 6; page += 1) {
        const [x, z] = centre(page);
        put(page, x, 0.45 + lift(page), z, 10.6, 0.4, 12, 0);
        put(6 + page, x, 0.3, z, 3, Math.max(0.05, lift(page)), 3, 4);
      }
      spots.forEach(({ page, x, z, w, hit }, n) => {
        const [cx, cz] = centre(page);
        put(12 + n, cx + x, 0.8 + lift(page), cz + z, w, hit ? 1.7 : 0.24, 0.72, hit ? 3 : 5);
      });
      plate(put, 12 + spots.length, BLOCKS, 0, 0, 36.4, 26.6, 1);
    },
    labels: pages.map((_, page) => {
      const [x, z] = centre(page);
      return { text: `Page ${page + 1}`, at: [x, 0.8 + lift(page), z + 6.9] as [number, number, number], strong: page === best && scores[page] > 0 };
    }),
  };
};

/* Maplewood: the same ground on two screens. Only a position crosses the gap. */
const WIDE = 16;
const DEEP = 20;
const CELLS = WIDE * DEEP;

export interface Walk {
  /** Where the walker is heading, in ground cells. */
  target: { x: number; z: number };
  wander: boolean;
  /** Seconds a position takes to reach the friend. */
  delay: number;
  /** Called with the number of positions sent so far. */
  onSend?: (positions: number) => void;
}

export const maplewoodModel = (walk: Walk): Model => {
  const height = (i: number) => 0.75 + chance(i) * 0.35 + Math.sin((i % WIDE) * 0.6) * 0.16 + Math.cos(Math.floor(i / WIDE) * 0.45) * 0.2;
  const make = (x: number) => ({ x, at: { x: 8, z: 14 }, ground: Float32Array.from({ length: CELLS }, (_, i) => height(i)) });
  const here = make(-9.5);
  const there = make(9.5);
  const line: { x: number; z: number; due: number }[] = [];
  let sent = 0;
  let positions = 0;
  let started = -1;

  const press = (side: typeof here) => {
    for (let z = Math.max(0, Math.floor(side.at.z - 1.2)); z <= Math.min(DEEP - 1, side.at.z + 1.2); z += 1) {
      for (let x = Math.max(0, Math.floor(side.at.x - 1.2)); x <= Math.min(WIDE - 1, side.at.x + 1.2); x += 1) {
        const i = z * WIDE + x;
        if (Math.hypot(x + 0.5 - side.at.x, z + 0.5 - side.at.z) < 1.05 && side.ground[i] > 0.3) side.ground[i] = 0.25;
      }
    }
  };

  // A path already walked, so the still picture shows footprints on both sides.
  for (let s = 0; s < 260; s += 1) {
    const a = s / 34;
    [here, there].forEach((side) => {
      side.at = { x: 8 + Math.sin(a) * 5.4, z: 10 + Math.sin(a * 0.63 + 1) * 7.6 };
      press(side);
    });
  }

  const person = (put: Put, i: number, side: typeof here, time: number, stride: number) => {
    const x = side.x - WIDE / 2 + side.at.x;
    const z = side.at.z - DEEP / 2;
    const hop = Math.abs(Math.sin(time * 9)) * 0.22 * stride;
    put(i, x, 0.3, z, 0.7, 1 + hop, 0.6, 2);
    put(i + 1, x, 1.3 + hop, z, 1.3, 1.7, 1.05, 5);
    put(i + 2, x, 3 + hop, z, 1.4, 0.4, 1.15, 4);
    put(i + 3, x, 3.4 + hop, z, 1.05, 1.05, 1.05, 4);
  };

  return {
    key: 'maplewood',
    bounds: [-18.5, 0, -11.5, 18.5, 6, 11.5],
    view: tilt([0.34, 0.66], [0.5, 0.86]),
    live: true,
    stillAt: 0,
    onPoint: (x, z) => {
      walk.wander = false;
      walk.target = {
        x: Math.min(WIDE - 0.6, Math.max(0.6, x - here.x + WIDE / 2)),
        z: Math.min(DEEP - 0.6, Math.max(0.6, z + DEEP / 2)),
      };
    },
    draw: (put, time, dt) => {
      if (started < 0) started = time;
      if (walk.wander) {
        const a = 7.6 + (time - started) * 0.42;
        walk.target = { x: 8 + Math.sin(a) * 5.4, z: 10 + Math.sin(a * 0.63 + 1) * 7.6 };
      }
      const dx = walk.target.x - here.at.x;
      const dz = walk.target.z - here.at.z;
      const far = Math.hypot(dx, dz);
      const stepping = far > 0.12 && dt > 0;
      if (stepping) {
        const go = Math.min(far, dt * 7);
        here.at = { x: here.at.x + (dx / far) * go, z: here.at.z + (dz / far) * go };
        press(here);
      }
      // Twenty times a second at most, as in the game.
      if (stepping && time - sent > 0.05) {
        sent = time;
        positions += 1;
        line.push({ ...here.at, due: time + walk.delay });
        walk.onSend?.(positions);
      }
      while (line.length && line[0].due <= time) {
        const { x, z } = line.shift() as { x: number; z: number };
        there.at = { x, z };
        press(there);
      }
      // Fallen leaves slowly cover the prints again.
      if (dt > 0) {
        [here, there].forEach((side) => {
          for (let i = 0; i < CELLS; i += 1) if (side.ground[i] < height(i)) side.ground[i] += dt * 0.012;
        });
      }

      [here, there].forEach((side, s) => {
        for (let i = 0; i < CELLS; i += 1) {
          const tone = side.ground[i] < 0.5 ? 2 : [0, 0, 3, 1][Math.floor(chance(i, 3) * 4)];
          put(s * CELLS + i, side.x - WIDE / 2 + (i % WIDE) + 0.5, 0, Math.floor(i / WIDE) - DEEP / 2 + 0.5, 0.94, side.ground[i], 0.94, tone);
        }
      });
      person(put, 640, here, time, stepping ? 1 : 0);
      person(put, 644, there, time, line.length ? 1 : 0);

      for (let k = 0; k < 10; k += 1) {
        const packet = line[Math.floor((k / 10) * line.length)];
        const on = packet && line.length > 0;
        const p = on ? Math.min(1, Math.max(0, 1 - (packet.due - time) / Math.max(walk.delay, 0.05))) : 0;
        const x0 = here.x - WIDE / 2 + here.at.x;
        const x1 = there.x - WIDE / 2 + there.at.x;
        put(648 + k, x0 + (x1 - x0) * p, 3 + Math.sin(Math.PI * p) * 3.4, here.at.z - DEEP / 2, on ? 0.42 : 0.01, on ? 0.42 : 0.01, on ? 0.42 : 0.01, 4);
      }
      // Trees along the back edge, and one in each front corner.
      for (let n = 0; n < 10; n += 1) {
        const x = [-16.6, -12.4, -8, -3.6, 2.9, 7.2, 11.4, 16.2, -17, 17][n];
        const z = n < 8 ? -10.9 - (n % 2) * 0.7 : 10.9;
        const tall = 1.6 + chance(n, 8) * 1.4;
        const tone = [0, 3, 1][n % 3];
        put(658 + n * 6, x, 0, z, 0.55, tall, 0.55, 2);
        put(659 + n * 6, x, tall - 0.2, z, 2.4, 1.3, 2.2, tone);
        put(660 + n * 6, x, tall + 1.05, z, 1.8, 1.1, 1.7, tone);
        put(661 + n * 6, x, tall + 2.1, z, 1, 0.8, 1, tone);
        put(662 + n * 6, x + 0.9, tall + 0.4, z + 0.8, 0.9, 0.9, 0.9, tone);
        put(663 + n * 6, x - 0.8, tall + 0.7, z + 0.7, 0.8, 0.8, 0.8, tone);
      }
      put(718, -0.02, 0, 0, 0.5, 0.2, DEEP, 5);
      put(719, 0.02, 0.2, 0, 0.2, 0.05, DEEP, 4);
    },
    labels: [
      { text: 'Your screen', at: [-9.5, 0, 12.2], strong: true },
      { text: 'A friend’s screen', at: [9.5, 0, 12.2] },
    ],
  };
};

/* Bridgr: a hundred blocks for each developer. One block is one point. */
const FLAT = Array.from({ length: 25 }, (_, i) => [(i % 5) - 2, Math.floor(i / 5) - 2]);
const RING = FLAT.filter(([x, z]) => Math.max(Math.abs(x), Math.abs(z)) > 1);

export const bridgrModel = (order: string[], ranked: Scored[], out: string[]): Model => {
  const seat = (id: string) => {
    const place = ranked.findIndex(({ person }) => person.id === id);
    return place < 0 ? ranked.length + out.indexOf(id) : place;
  };
  // Best on the right, so the towers climb away from the words on the left of the page.
  const x = (id: string) => (2.5 - seat(id)) * 6.4;
  return {
    key: 'bridgr',
    bounds: [-19.4, 0, -3.2, 19.4, 11.6, 3.2],
    view: tilt([-0.62, 0.4], [-0.92, 0.5]),
    draw: (put) => {
      order.forEach((id, person) => {
        const row = ranked.find((item) => item.person.id === id);
        const points = row?.score ?? 0;
        const skills = row?.skills ?? 0;
        const budget = Math.min(row?.budget ?? 0, points - skills);
        for (let n = 0; n < 100; n += 1) {
          const i = person * 100 + n;
          if (n < points) {
            put(i, x(id) + (n % 3) - 1, 0.3 + Math.floor(n / 9) * 0.98, (Math.floor(n / 3) % 3) - 1, 0.93, 0.93, 0.93, n < skills ? 0 : n < skills + budget ? 2 : 3);
          } else {
            const spots = row ? RING : FLAT;
            const k = n - points;
            const [dx, dz] = spots[k % spots.length];
            put(i, x(id) + dx, 0.3 + Math.floor(k / spots.length) * 0.32, dz, 0.86, 0.26, 0.86, 4);
          }
        }
      });
      plate(put, 600, BLOCKS, 0, 0, 38.8, 6.6, 1);
    },
    labels: order.map((id) => {
      const row = ranked.find((item) => item.person.id === id);
      const name = id[0].toUpperCase() + id.slice(1);
      return {
        text: row ? `${name} ${row.score}` : `${name}, not available`,
        at: [x(id), row ? 0.3 + Math.ceil(row.score / 9) + 1.3 : 2.6, 0] as [number, number, number],
        strong: seat(id) === 0 && Boolean(row),
      };
    }),
  };
};

/* DecisionGraph: the ticket in front, five written decisions behind, and a bridge to every one it touches. */
const SEATS = [-2, -1, 0, 1, 2].map((n) => ({ x: n * 8.1, z: -7.4 + Math.abs(n) * 2.1, turn: -n * 0.2 }));
const SPAN = 40;

export const decisionModel = (matches: Match[], names: string[]): Model => ({
  key: 'decisiongraph',
  bounds: [-20, 0, -9, 20, 9.4, 11.4],
  view: tilt([0.42, 0.5], [0.3, 0.74]),
  draw: (put) => {
    SEATS.forEach((seat, record) => {
      const match = matches.find(({ index }) => index === record);
      const rise = match ? 1.4 + Math.min(match.score, 9) * 0.28 : 0;
      for (let n = 0; n < 35; n += 1) {
        const u = (n % 5) - 2;
        const v = Math.floor(n / 5);
        // Seven rows standing up: a coloured title row on top, text rows below.
        const dx = u * 1.32;
        const lineEnds = v === 1 && u > 0;
        const tone = v === 6 ? (match ? (match.level === 'conflict' ? 3 : 5) : 2) : 0;
        put(
          record * 35 + n,
          seat.x + dx * Math.cos(seat.turn),
          0.3 + rise + v * 0.86,
          seat.z - dx * Math.sin(seat.turn),
          lineEnds ? 0.5 : 1.26, 0.8, v === 6 ? 0.9 : 0.62, tone, seat.turn
        );
      }
      for (let n = 0; n < SPAN; n += 1) {
        const p = (n + 0.5) / SPAN;
        const bx = seat.x * p;
        const bz = 8 + (seat.z + 0.8 - 8) * p;
        const heading = Math.atan2(seat.x, seat.z - 7.2);
        const i = 175 + record * SPAN + n;
        if (match) {
          put(i, bx, 0.6 + Math.sin(Math.PI * p) * 3.2 + rise * p, bz, match.level === 'conflict' ? 1.5 : 0.8, 0.42, 0.62, match.level === 'conflict' ? 3 : 5, heading);
        } else put(i, bx, 0.3, bz, 0.34, 0.12, 0.34, 4, heading);
      }
    });
    for (let n = 0; n < 45; n += 1) {
      put(375 + n, (n % 9) - 4, 0.3 + (matches.length ? 0.5 : 0), 8.2 + (Math.floor(n / 9) - 2) * 0.98, 0.93, 0.9, 0.9, Math.floor(n / 9) === 0 ? (matches[0]?.level === 'conflict' ? 3 : 2) : 0);
    }
    plate(put, 420, BLOCKS, 0, 1.2, 40.6, 20.4, 1);
  },
  labels: [
    { text: 'The ticket', at: [0, 0.6, 12.2] },
    ...SEATS.map(({ x, z }, record) => {
      const match = matches.find(({ index }) => index === record);
      return {
        text: names[record],
        at: [x, 7.6 + (match ? 1.4 + Math.min(match.score, 9) * 0.28 : 0), z] as [number, number, number],
        strong: match?.level === 'conflict',
      };
    }),
  ],
});

/* ProofRail: a claim rides through every check, and the points send it to one of three platforms. */
const toneOf: Record<Verdict, number> = { pass: 3, fail: 4, inconclusive: 5 };
const lane: Record<Verdict, number> = { pass: -5.4, inconclusive: 0, fail: 5.4 };
const TRIP = 5.4;
const REST = 3.4;

export const proofrailModel = (checks: Verdict[], verdict: Verdict): Model => {
  let began = -1;
  // The track runs straight, then bends into the platform for this verdict.
  const track = (x: number, to: number) => {
    const p = Math.min(1, Math.max(0, (x - 7) / 8));
    return to * p * p * (3 - 2 * p);
  };
  return {
    key: 'proofrail',
    bounds: [-22, 0, -8.5, 22, 8.5, 8.5],
    view: tilt([0.68, 0.5], [0.98, 0.6]),
    live: true,
    stillAt: TRIP + 1,
    draw: (put, time) => {
      if (began < 0) began = time;
      const inside = (time - began) % (TRIP + REST);
      const ride = time === TRIP + 1 ? 1 : Math.min(1, inside / TRIP);
      const smooth = ride < 1 ? ride * ride * (3 - 2 * ride) * 0.35 + ride * 0.65 : 1;
      const front = -19 + smooth * 37.4;
      let i = 0;

      // Main line, then the three platforms.
      for (let n = 0; n < 29; n += 1) put(i++, -21 + n, 0.3, 0, 0.34, 0.24, 3, 2);
      for (let n = 0; n < 28; n += 1) put(i++, -20.5 + Math.floor(n / 2) * 2, 0.54, n % 2 ? 0.95 : -0.95, 1.94, 0.24, 0.24, 0);
      (['pass', 'inconclusive', 'fail'] as Verdict[]).forEach((name) => {
        const on = name === verdict;
        for (let n = 0; n < 13; n += 1) {
          const x = 8 + n;
          const slope = Math.atan2(track(x + 0.5, lane[name]) - track(x - 0.5, lane[name]), 1);
          put(i++, x, 0.3, track(x, lane[name]), 0.34, 0.24, 2.8, on ? toneOf[name] : 2, -slope);
          put(i++, x, 0.54, track(x, lane[name]) - 0.95, 1.02, 0.24, 0.24, 0, -slope);
          put(i++, x, 0.54, track(x, lane[name]) + 0.95, 1.02, 0.24, 0.24, 0, -slope);
        }
        // The buffer at the end lights up in the colour of the verdict.
        for (let n = 0; n < 12; n += 1) put(i++, 21.2, 0.3 + Math.floor(n / 4) * 0.95, lane[name] + (n % 4) - 1.5, 0.8, 0.9, 0.94, on && ride >= 1 ? toneOf[name] : 1);
      });

      checks.forEach((check, gate) => {
        const x = -13 + gate * 8;
        const passed = front > x;
        for (let n = 0; n < 12; n += 1) put(i++, x, 0.3 + Math.floor(n / 2) * 0.95, n % 2 ? 2.5 : -2.5, 0.95, 0.9, 0.95, 0);
        for (let n = 0; n < 6; n += 1) put(i++, x, 6, n - 2.5, 0.95, 0.95, 0.95, 0);
        put(i++, x, 7, 0, 1.7, 1.7, 1.7, passed ? toneOf[check] : 1);
        put(i++, x, 5.4, 0, 0.5, 0.6, 3.6, passed ? toneOf[check] : 2);
      });

      // Three cars. The last things to cross each gate are the claim's own blocks.
      for (let car = 0; car < 3; car += 1) {
        const x = front - car * 3.3;
        const z = track(x, lane[verdict]);
        const turn = -Math.atan2(track(x + 0.5, lane[verdict]) - track(x - 0.5, lane[verdict]), 1);
        const settled = ride >= 1;
        for (let n = 0; n < 12; n += 1) {
          const u = (n % 3) - 1;
          const v = Math.floor(n / 3) % 2;
          const up = Math.floor(n / 6);
          const dx = u * 0.96;
          const dz = v - 0.5;
          const tone = car === 0 && up === 1 ? (settled ? toneOf[verdict] : 4) : 0;
          put(i++, x + dx * Math.cos(turn) + dz * Math.sin(turn), 0.95 + up * 0.95, z - dx * Math.sin(turn) + dz * Math.cos(turn), 0.92, 0.9, 0.94, car === 0 && up === 1 && !settled ? 0 : tone, turn);
        }
      }
      plate(put, i, BLOCKS, 0, 0, 44, 16.6, 1);
    },
    labels: [
      ...['Files', 'Tests', 'Values'].slice(0, checks.length).map((text, gate) => ({ text, at: [-13 + gate * 8, 9.9, 0] as [number, number, number] })),
      ...(['pass', 'inconclusive', 'fail'] as Verdict[]).map((name) => ({
        text: name[0].toUpperCase() + name.slice(1),
        at: [22.5, 3, lane[name] * 1.75] as [number, number, number],
        strong: name === verdict,
      })),
    ],
  };
};

/* Work: everything back in the box. 8 by 9 by 10 is exactly 720. */
export const boxModel = (): Model => ({
  key: 'work',
  bounds: [-6.2, 0, -6.4, 6.2, 9.4, 6.4],
  view: tilt([0.66, 0.5], [0.66, 0.5]),
  live: true,
  stillAt: 2,
  draw: (put, time) => {
    for (let i = 0; i < BLOCKS; i += 1) {
      const x = i % 8;
      const z = Math.floor(i / 8) % 10;
      const y = Math.floor(i / 80);
      // A few drawers slide out and back, never many at once.
      const wave = Math.sin(time * 0.7 + chance(i, 2) * 40);
      const pull = Math.max(0, wave - 0.86) * 9;
      const front = z === 9;
      const side = x === 7;
      const lid = y === 8;
      put(i, x - 3.5 + (side && !front ? pull : 0), y + (lid && !front && !side ? pull : 0), z - 4.5 + (front ? pull : 0), 0.94, 0.94, 0.94, Math.floor(chance(i, 9) * 6));
    }
  },
});

/* About: लक्ष्य is the Hindi word for target. */
export const targetModel = (): Model => {
  const cells: [number, number, number][] = [];
  for (let y = -13; y <= 13; y += 1) {
    for (let x = -13; x <= 13; x += 1) {
      const far = Math.hypot(x, y);
      if (far <= 13.2) cells.push([x, y, far]);
    }
  }
  const lean = -0.16;
  return {
    key: 'about',
    bounds: [-14, 0, -5, 14, 29, 9],
    view: tilt([-0.52, 0.2], [-0.5, 0.2]),
    draw: (put) => {
      let i = 0;
      cells.forEach(([x, y, far]) => {
        const ring = far < 2.3 ? 3 : Math.floor((far - 2.3) / 2.75) % 2 === 0 ? 0 : 2;
        const up = y + 14.6;
        const bump = far < 2.3 ? 0.7 : 0;
        put(i++, x, up * Math.cos(lean), up * Math.sin(lean) + bump / 2, 0.95, 0.95, 1 + bump, ring, 0, lean);
      });
      // The arrow, straight into the middle.
      for (let n = 0; n < 11; n += 1) put(i++, 0.4, 14.9 + n * 0.12, -0.6 + n * 0.98, 0.42, 0.42, 1, 1, 0, 0.12);
      for (let n = 0; n < 9; n += 1) {
        const arm = Math.floor(n / 3);
        const a = (arm / 3) * Math.PI * 2;
        put(i++, 0.4 + Math.cos(a) * 0.65, 15.8 + Math.sin(a) * 0.65, 7.6 + (n % 3) * 0.95, arm === 0 ? 1.1 : 0.7, arm === 0 ? 0.18 : 0.7, 0.9, 5, 0, 0.12, a);
      }
      for (let n = 0; n < 24; n += 1) {
        const leg = n % 3;
        const h = Math.floor(n / 3);
        const x = [-8, 8, 0][leg];
        put(i++, x, h * 1.5, leg === 2 ? -9 + h * 0.75 : -0.9 - h * 0.25, 0.8, 1.5, 0.8, 5);
      }
      plate(put, i, BLOCKS, 0, -1, 26, 13, 4);
    },
  };
};

/* Contact: an airmail envelope. Sending a message makes it leave. */
export const envelopeModel = (state: 'waiting' | 'sent'): Model => {
  const W = 27;
  const H = 17;
  return {
    key: `contact-${state}`,
    bounds: [-14.5, 0, -5, 14.5, 21, 5],
    view: tilt([-0.46, 0.26], [-0.42, 0.24]),
    live: true,
    stillAt: 0,
    draw: (put, time) => {
      let i = 0;
      const hover = state === 'sent' ? 0 : Math.sin(time * 1.1) * 0.45;
      if (state === 'waiting') {
        for (let y = 0; y < H; y += 1) {
          for (let x = 0; x < W; x += 1) {
            const edge = x === 0 || y === 0 || x === W - 1 || y === H - 1;
            const stripe = Math.floor(((x + y) % 9) / 3);
            // The flap: a wide V from the top corners to the middle.
            const fold = Math.abs(y - (H - 1 - ((W - 1) / 2 - Math.abs(x - (W - 1) / 2)) * 0.72)) < 0.62;
            const seal = Math.hypot(x - (W - 1) / 2, y - 6.4) < 1.9;
            const tone = seal ? 2 : edge ? [2, 0, 3][stripe] : fold ? 4 : 0;
            put(i++, x - (W - 1) / 2, y + 2.6 + hover, 0, 0.95, 0.95, seal ? 2 : fold ? 1.4 : edge ? 1.1 : 0.9, tone);
          }
        }
        plate(put, i, BLOCKS, 0, 0, 29, 9.6, 1);
      } else {
        // A tick, drawn three blocks thick.
        for (let n = 0; n < 360; n += 1) {
          const along = Math.floor(n / 9);
          const a = n % 3;
          const b = Math.floor(n / 3) % 3;
          const short = along < 13;
          const x = short ? -9.5 + along * 0.72 : -0.5 + (along - 13) * 0.42;
          const y = short ? 10.6 - along * 0.62 : 3.2 + (along - 13) * 0.62;
          put(i++, x + a * 0.8, y + a * 0.62, b - 1, 0.9, 0.9, 0.95, 0, 0, 0, short ? -0.71 : 0.97);
        }
        plate(put, i, BLOCKS, 0, 0, 29, 9.6, 1);
      }
    },
  };
};

/* A page that does not exist: the blocks, dropped. */
export const heapModel = (): Model => ({
  key: 'lost',
  bounds: [-13.5, 0, -12, 13.5, 9.5, 12],
  view: tilt([0.6, 0.42], [0.6, 0.5]),
  draw: (put) => {
    for (let i = 0; i < BLOCKS; i += 1) {
      const angle = chance(i, 1) * Math.PI * 2;
      const far = Math.sqrt(chance(i, 2)) * 13;
      const high = Math.max(0, 1 - far / 12.4) ** 0.8 * 10 * Math.sqrt(chance(i, 3));
      put(i, Math.cos(angle) * far, high, Math.sin(angle) * far, 0.95, 0.95, 0.95, Math.floor(chance(i, 4) * 6), chance(i, 5) * 3, high > 0.4 ? chance(i, 6) * 3 : 0, high > 0.4 ? chance(i, 7) * 3 : 0);
    }
  },
});
