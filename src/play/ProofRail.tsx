import { useMemo, useState } from 'react';
import { proofrailModel } from '../blocks/models';
import { useModel } from '../blocks/Stage';
import { decide, judgeTests } from '../rules/proofrail';
import type { Verdict } from '../rules/proofrail';
import { Choices, Panel, Result } from './parts';

interface Evidence {
  value: string;
  label: string;
  verdict: Verdict;
  why: string;
}

const files: Evidence[] = [
  { value: 'there', label: 'Report is there', verdict: 'pass', why: '' },
  { value: 'missing', label: 'Report is missing', verdict: 'fail', why: 'The report the agent mentioned does not exist.' },
];
const tests: Evidence[] = [
  { value: 'passed', label: '3 passed', verdict: judgeTests(0, '3 passed in 0.02s'), why: '' },
  { value: 'silent', label: 'Exit 0, no tests ran', verdict: judgeTests(0, 'done'), why: 'The test command exited cleanly but never said “passed”. That proves nothing.' },
  { value: 'failed', label: '1 failed', verdict: judgeTests(1, '1 failed, 2 passed'), why: 'A test failed.' },
];
const values: Evidence[] = [
  { value: 'right', label: 'Version is 2.0', verdict: 'pass', why: '' },
  { value: 'wrong', label: 'Version is 1.9', verdict: 'fail', why: 'The version is 1.9, and the contract asks for 2.0.' },
  { value: 'broken', label: 'File will not open', verdict: 'inconclusive', why: 'The file with the version is not valid JSON, so the value cannot be read.' },
];
const groups = [
  { name: 'Files', options: files },
  { name: 'Tests', options: tests },
  { name: 'Values', options: values },
];
const titles: Record<Verdict, string> = { pass: 'Pass', fail: 'Fail', inconclusive: 'Inconclusive' };

const ProofRail = () => {
  const [picked, setPicked] = useState(['there', 'silent', 'right']);
  const evidence = groups.map(({ options }, i) => options.find(({ value }) => value === picked[i]) as Evidence);
  const key = evidence.map(({ verdict }) => verdict).join();
  const verdict = decide(evidence.map((item) => item.verdict));
  useModel(
    useMemo(() => {
      const checks = key.split(',') as Verdict[];
      return proofrailModel(checks, decide(checks));
    }, [key])
  );
  const reason = evidence.find((item) => item.verdict === verdict)?.why;

  return (
    <Panel>
      <p>An agent says its work is done. Choose what is really on the disk.</p>
      {groups.map(({ name, options }, i) => (
        <div key={name} className="sm:flex sm:items-start sm:gap-4">
          <p className="mb-2 w-14 shrink-0 sm:mb-0 sm:pt-2.5">{name}</p>
          <Choices label={name} options={options} value={picked[i]} onChange={(value) => setPicked(picked.map((item, at) => (at === i ? value : item)))} />
        </div>
      ))}
      <Result title={titles[verdict]}>
        <p>{reason || 'Every check found its evidence. Only now does “done” count.'}</p>
      </Result>
    </Panel>
  );
};

export default ProofRail;
