// Synapse AI's relevance filter and grounding label, rewritten in TypeScript for this page.
// Original: backend/services/reliability_scoring.py. The full project first asks FAISS for the
// four closest passages and ends with Gemini writing the answer; neither happens here.

export type Grounding = 'High' | 'Medium' | 'Low';

export const wordsIn = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}_]+/gu) ?? [];

export const ground = (question: string, passages: string[]) => {
  const asked = new Set(wordsIn(question));
  const shared = passages.map((passage) => {
    const words = new Set(wordsIn(passage));
    return [...asked].filter((word) => words.has(word));
  });
  const scores = shared.map((words) => words.length);
  const total = scores.reduce((sum, score) => sum + score, 0);
  const label: Grounding = total >= 6 ? 'High' : total >= 2 ? 'Medium' : 'Low';
  const order = scores.map((_, index) => index).sort((a, b) => scores[b] - scores[a]);
  const kept = order.filter((index) => scores[index] > 0);
  return { shared, scores, total, label, kept, cited: (kept.length ? kept : order.slice(0, 2)).slice(0, 3) };
};
