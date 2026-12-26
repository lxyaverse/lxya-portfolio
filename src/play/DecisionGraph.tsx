import { useMemo, useState } from 'react';
import { decisionModel } from '../blocks/models';
import { useModel } from '../blocks/Stage';
import { compare, decisions } from '../rules/decisiongraph';
import { Choices, Panel, Result } from './parts';
import { recordNames } from './start';
import { tickets } from './tickets';

const DecisionGraph = () => {
  const [ticket, setTicket] = useState(tickets[0].text);
  const matches = useMemo(() => compare(ticket), [ticket]);
  useModel(useMemo(() => decisionModel(matches, recordNames), [matches]));
  const [top] = matches;
  const decision = top && decisions[top.index];

  return (
    <Panel>
      <div>
        <label htmlFor="ticket">Write a ticket</label>
        <input id="ticket" className="input mt-2" value={ticket} maxLength={140} autoComplete="off" onChange={(event) => setTicket(event.target.value)} />
      </div>
      <Choices label="Example tickets" options={tickets.map(({ label, text }) => ({ value: text, label }))} value={ticket} onChange={setTicket} />
      {decision ? (
        <Result title={top.level === 'conflict' ? 'Possible conflict' : 'Related decision'}>
          <p>“{decision.rule}”</p>
          <p className="mt-2 text-small">
            Owner: {decision.owner}. Matched {top.matched.map((word) => `“${word}”`).join(', ')} for {top.score} {top.score === 1 ? 'point' : 'points'}
            {top.level === 'conflict' ? '; three are enough for a warning.' : '; a warning needs three.'}
            {matches.length > 1 && ` ${matches.length - 1} more ${matches.length === 2 ? 'decision' : 'decisions'} matched.`}
          </p>
        </Result>
      ) : (
        <Result title="Nothing to review">
          <p>No written decision shares a meaningful word with this ticket.</p>
        </Result>
      )}
    </Panel>
  );
};

export default DecisionGraph;
