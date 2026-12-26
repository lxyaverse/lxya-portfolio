// ProofRail's verdict rules, rewritten in TypeScript for this page.
// Original: proofrail/profiles.py (_classify_pytest) and proofrail/verify.py (aggregate).

export type Verdict = 'pass' | 'fail' | 'inconclusive';

export const judgeTests = (exitCode: number, printed = '', errors = ''): Verdict => {
  if (exitCode === 0) return /^=*\s*\d+ passed\b/m.test(printed) ? 'pass' : 'inconclusive';
  if (exitCode === 1 && /No module named '?pytest'?(\s|$)/.test(errors)) return 'inconclusive';
  return exitCode === 1 || exitCode === 2 ? 'fail' : 'inconclusive';
};

/** Any failure fails the run. Otherwise anything unclear, or no checks at all, is inconclusive. */
export const decide = (verdicts: Verdict[]): Verdict => {
  if (verdicts.includes('fail')) return 'fail';
  return !verdicts.length || verdicts.includes('inconclusive') ? 'inconclusive' : 'pass';
};
