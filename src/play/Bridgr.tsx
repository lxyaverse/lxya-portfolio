import { useMemo, useState } from 'react';
import { bridgrModel } from '../blocks/models';
import { useModel } from '../blocks/Stage';
import { rank } from '../rules/bridgr';
import { Panel, Result } from './parts';
import { brief as firstBrief, peopleOrder, peopleOut } from './start';

const skills = ['React', 'TypeScript', 'Next.js', 'Tailwind', 'Node.js', 'PostgreSQL', 'Docker', 'Figma'];

const Bridgr = () => {
  const [needed, setNeeded] = useState(firstBrief.skills);
  const [budget, setBudget] = useState(firstBrief.budgetMax);
  const ranked = useMemo(() => rank({ skills: needed, budgetMin: Math.max(0, budget - 2000), budgetMax: budget }), [needed, budget]);
  useModel(useMemo(() => bridgrModel(peopleOrder, ranked, peopleOut), [ranked]));
  const [first, second] = ranked;

  return (
    <Panel>
      <fieldset>
        <legend className="mb-2">Skills you need</legend>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <button
              key={skill}
              type="button"
              className="chip"
              aria-pressed={needed.includes(skill)}
              onClick={() => setNeeded(needed.includes(skill) ? needed.filter((item) => item !== skill) : [...needed, skill])}
            >
              {skill}
            </button>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="budget" className="flex justify-between gap-4">
          <span>Budget</span>
          <span className="tabular-nums">
            {Math.max(0, budget - 2000).toLocaleString('en')} to {budget.toLocaleString('en')}
          </span>
        </label>
        <input
          id="budget"
          type="range"
          min={500}
          max={10000}
          step={500}
          value={budget}
          onChange={(event) => setBudget(Number(event.target.value))}
          className="mt-1 h-11 w-full cursor-pointer accent-current"
        />
      </div>
      <Result title={first.score === second.score ? `${first.person.name} and ${second.person.name} tie` : `${first.person.name} comes first`}>
        <table className="w-full max-w-[34rem] text-left text-small tabular-nums">
          <thead>
            <tr>
              <th className="py-1 font-semibold">Developer</th>
              <th className="py-1 text-right font-semibold">Skills</th>
              <th className="py-1 text-right font-semibold">Budget</th>
              <th className="py-1 text-right font-semibold">Activity</th>
              <th className="py-1 text-right font-semibold">Score</th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((row) => (
              <tr key={row.person.id} className="border-t border-fg/40">
                <th scope="row" className="py-1 font-normal">{row.person.name}</th>
                <td className="py-1 text-right">{row.skills}</td>
                <td className="py-1 text-right">{row.budget}</td>
                <td className="py-1 text-right">{row.activity}</td>
                <td className="py-1 text-right font-semibold">{row.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-small">Marco is not available, so Bridgr leaves that profile out.</p>
      </Result>
    </Panel>
  );
};

export default Bridgr;
