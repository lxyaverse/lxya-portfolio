import React from 'react';
import { skillGroups } from '../../data/mock';

const items = skillGroups.slice(0, 4).flatMap((group) => group.items);

/** Two counter-scrolling bands of the stack, tilted in perspective. */
const TechRibbon = () => (
  <div aria-hidden="true" className="ribbon-stage">
    {[false, true].map((reverse) => (
      <div key={String(reverse)} className="ribbon">
        <div className={`ribbon-track ${reverse ? 'ribbon-reverse' : ''}`}>
          {[...items, ...items].map((item, i) => (
            <span key={`${item}-${i}`} className="ribbon-item">
              {item}
            </span>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default TechRibbon;
