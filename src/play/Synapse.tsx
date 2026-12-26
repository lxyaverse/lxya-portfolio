import { useMemo, useState } from 'react';
import { useModel } from '../blocks/Stage';
import { wordsIn } from '../rules/synapse';
import { passages, questions } from './notes';
import { Choices, Panel, Result } from './parts';
import { firstQuestion, pagesFor } from './start';

const Synapse = () => {
  const [question, setQuestion] = useState(firstQuestion);
  const { result, model } = useMemo(() => pagesFor(question), [question]);
  useModel(model);
  const best = result.cited[0];
  const found = result.kept.length > 0;
  const small = found && result.shared.every((words) => words.every((word) => word.length < 4));

  return (
    <Panel>
      <div>
        <label htmlFor="question">Ask the notes something</label>
        <input id="question" className="input mt-2" value={question} maxLength={120} autoComplete="off" onChange={(event) => setQuestion(event.target.value)} />
      </div>
      <Choices label="Example questions" options={questions.map((text) => ({ value: text, label: text }))} value={question} onChange={setQuestion} />
      <Result title={`${result.label} grounding`}>
        {found ? (
          <p>
            {small ? 'Fooled. Only tiny words match, and this rule counts every word. It is one of the limits listed below.' : (
              <>
                Page {best + 1} matches best:{' '}
                {passages[best].split(/(\s+)/).slice(0, 44).map((part, i) =>
                  wordsIn(part).some((word) => result.shared[best].includes(word)) ? (
                    <mark key={i} className="rounded-[3px] bg-fg px-1 text-bg">{part}</mark>
                  ) : part
                )}
                {passages[best].split(/\s+/).length > 22 && '…'}
              </>
            )}
          </p>
        ) : (
          <p>No page shares a word with that. The answer would be marked as weakly supported.</p>
        )}
      </Result>
    </Panel>
  );
};

export default Synapse;
