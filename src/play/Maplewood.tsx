import { useMemo, useRef, useState } from 'react';
import { maplewoodModel } from '../blocks/models';
import type { Walk } from '../blocks/models';
import { useModel } from '../blocks/Stage';
import { Choices, Panel, Result } from './parts';

const steps = [
  { label: 'Left', x: -4, z: 0 },
  { label: 'Up', x: 0, z: -4 },
  { label: 'Down', x: 0, z: 4 },
  { label: 'Right', x: 4, z: 0 },
];
const keep = (value: number, most: number) => Math.min(most - 0.6, Math.max(0.6, value));

const Maplewood = () => {
  const [delay, setDelay] = useState(0.6);
  const sent = useRef<HTMLSpanElement>(null);
  const walk = useMemo<Walk>(
    () => ({
      target: { x: 8, z: 10 },
      wander: true,
      delay: 0.6,
      onSend: (positions) => {
        if (sent.current) sent.current.textContent = positions.toLocaleString('en');
      },
    }),
    []
  );
  useModel(useMemo(() => maplewoodModel(walk), [walk]));

  return (
    <Panel>
      <p>Point at the left side to walk there. Your friend’s screen gets only your position, and works out the footprints by itself.</p>
      <div className="flex flex-wrap gap-2">
        {steps.map(({ label, x, z }) => (
          <button
            key={label}
            type="button"
            className="chip"
            onClick={() => {
              walk.wander = false;
              walk.target = { x: keep(walk.target.x + x, 16), z: keep(walk.target.z + z, 20) };
            }}
          >
            {label}
          </button>
        ))}
        <button type="button" className="chip" onClick={() => (walk.wander = true)}>
          Walk by itself
        </button>
      </div>
      <div>
        <p className="mb-2">Connection</p>
        <Choices
          label="Connection"
          options={[
            { value: 0.1, label: 'Fast' },
            { value: 0.6, label: 'Normal' },
            { value: 2, label: 'Slow' },
          ]}
          value={delay}
          onChange={(value) => {
            walk.delay = value;
            setDelay(value);
          }}
        />
      </div>
      <Result title="0 footprints sent">
        <p>
          Positions sent: <span ref={sent} className="font-semibold tabular-nums" aria-hidden="true">0</span>. The trail on the right is late, but
          it always ends up the same.
        </p>
      </Result>
    </Panel>
  );
};

export default Maplewood;
