// The state every model opens with. Used by the home page, the project pages and the still pictures.
import { bridgrModel, boxModel, decisionModel, driftlineModel, envelopeModel, GAMES, heapModel, maplewoodModel, proofrailModel, synapseModel, targetModel } from '../blocks/models';
import type { Model, Room } from '../blocks/types';
import { developers, rank } from '../rules/bridgr';
import type { Brief } from '../rules/bridgr';
import { compare } from '../rules/decisiongraph';
import { readSeason } from '../rules/driftline';
import { decide } from '../rules/proofrail';
import type { Verdict } from '../rules/proofrail';
import { ground, wordsIn } from '../rules/synapse';
import { passages } from './notes';
import { tickets } from './tickets';

const season = (text: string) => [...text].map((mark) => mark === '1');
/** Forty made-up games each: true means the team won the fight for an objective. */
export const seasons = [
  { label: 'Changed once', games: season('0010000100010000001000101110111101111011') },
  { label: 'Never changed', games: season('0110100101101001011010110010110100101101') },
  { label: 'Changed twice', games: season('0000100000001111101111111110000010000000') },
];
if (seasons.some(({ games }) => games.length !== GAMES)) throw new Error('Every season needs 40 games');

export const brief: Brief = { skills: ['React', 'TypeScript', 'Next.js', 'Tailwind'], budgetMin: 2000, budgetMax: 4000 };
export const peopleOrder = developers.map(({ id }) => id);
export const peopleOut = developers.filter(({ available }) => !available).map(({ id }) => id);
export const recordNames = ['OAuth 2.0', 'PostgreSQL', 'JSON logs', 'Vault', 'Versioned URLs'];
export const claim: Verdict[] = ['pass', 'inconclusive', 'pass'];

export const pagesFor = (question: string) => {
  const result = ground(question, passages);
  const pages = passages.map((passage, page) =>
    passage.split(/\s+/).map((word) => ({ word, hit: wordsIn(word).some((part) => result.shared[page].includes(part)) }))
  );
  return { result, model: synapseModel(pages, result.scores, result.cited) };
};
export const firstQuestion = 'Which conditions allow deadlock?';

export const startModel = (room: Room): Model => {
  switch (room) {
    case 'driftline':
      return driftlineModel(seasons[0].games, readSeason(seasons[0].games));
    case 'synapse-ai':
      return pagesFor(firstQuestion).model;
    case 'maplewood':
      return maplewoodModel({ target: { x: 8, z: 10 }, wander: true, delay: 0.6 });
    case 'bridgr':
      return bridgrModel(peopleOrder, rank(brief), peopleOut);
    case 'decisiongraph':
      return decisionModel(compare(tickets[0].text), recordNames);
    case 'proofrail':
      return proofrailModel(claim, decide(claim));
    case 'work':
      return boxModel();
    case 'about':
      return targetModel();
    case 'contact':
      return envelopeModel('waiting');
    default:
      return heapModel();
  }
};
