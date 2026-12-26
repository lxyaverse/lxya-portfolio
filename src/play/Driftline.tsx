import { useCallback, useMemo, useState } from 'react';
import { driftlineModel } from '../blocks/models';
import { useModel } from '../blocks/Stage';
import { readSeason } from '../rules/driftline';
import { Choices, Panel, Result } from './parts';
import { seasons } from './start';

const percent = (value: number) => {
  const rounded = Math.round(value * 100);
  return rounded >= 100 ? 'over 99%' : rounded <= 0 ? 'under 1%' : `${rounded}%`;
};

const Driftline = () => {
  const [season, setSeason] = useState<string | null>(seasons[0].label);
  const [games, setGames] = useState(seasons[0].games);
  const reading = useMemo(() => readSeason(games), [games]);
  const flip = useCallback((game: number) => {
    setSeason(null);
    setGames((list) => list.map((win, i) => (i === game ? !win : win)));
  }, []);
  useModel(useMemo(() => driftlineModel(games, reading, flip), [games, reading, flip]));

  const { changes, segments, sureOfChange } = reading;
  const [change] = changes;
  const before = change && segments.find(({ end }) => end === change.index);
  const after = change && segments.find(({ start }) => start === change.index);

  return (
    <Panel>
      <p>Each square is one game. A filled square means the team won the fight for an objective. Click one to change history.</p>
      <Choices
        label="Example seasons"
        options={seasons.map(({ label }) => ({ value: label, label }))}
        value={season}
        onChange={(label) => {
          setSeason(label);
          setGames(seasons.find((item) => item.label === label)?.games ?? games);
        }}
      />
      <div role="group" aria-label="Forty games, in order" className="grid max-w-[34rem] grid-cols-10 sm:grid-cols-[repeat(20,minmax(0,1fr))]">
        {games.map((win, game) => (
          <button
            key={game}
            type="button"
            aria-pressed={win}
            aria-label={`Game ${game + 1}, ${win ? 'won' : 'lost'}`}
            onClick={() => flip(game)}
            className="game group flex h-9 items-center justify-center p-0.5"
          >
            <span className={`h-full w-full rounded-[4px] border-2 border-fg ${win ? 'bg-fg' : 'group-hover:bg-fg/20'}`} />
          </button>
        ))}
      </div>
      {change && before && after ? (
        <Result title={`${percent(change.sure)[0].toUpperCase()}${percent(change.sure).slice(1)} sure they changed`}>
          <p>
            {changes.length > 1 ? `It found ${changes.length} changes. The first is ` : 'Most likely '}at game {change.index + 1}
            {change.low < change.high && `, somewhere between ${change.low + 1} and ${change.high + 1}`}. They won {percent(before.rate)} before it and{' '}
            {percent(after.rate)} after.
          </p>
        </Result>
      ) : (
        <Result title="No change worth reporting">
          <p>It is only {percent(sureOfChange)} sure that anything changed. Below 80%, Driftline stays quiet.</p>
        </Result>
      )}
    </Panel>
  );
};

export default Driftline;
