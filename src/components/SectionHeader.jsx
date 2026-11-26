import React, { useRef } from 'react';
import { useDrawLine } from '../hooks/useScrollFX';

/**
 * The repeating section chrome: numbered rule, right-aligned label,
 * an oversized ghost word behind the heading, then the heading and intro.
 */
const SectionHeader = ({ number, label, title, watermark, intro, align = 'left' }) => {
  const ruleRef = useRef(null);
  useDrawLine(ruleRef);

  return (
    <header className={`relative ${align === 'center' ? 'text-center' : ''}`}>
      <div className="flex items-center gap-4 sm:gap-6">
        <span className="font-mono text-[0.68rem] tracking-[0.2em] text-accent">{number}</span>
        <span ref={ruleRef} className="h-px flex-1 bg-rule" aria-hidden="true" />
        <span className="label">{label}</span>
      </div>

      <div className="relative mt-8 sm:mt-10">
        {watermark && (
          <span
            aria-hidden="true"
            className="watermark -top-6 left-0 hidden text-[clamp(6rem,16vw,13rem)] sm:block"
          >
            {watermark}
          </span>
        )}

        <div className="relative">
          <h2 className="font-display text-section font-normal text-ink">{title}</h2>
          {intro && (
            <p className="mt-6 max-w-prose text-base leading-relaxed text-ink-muted sm:text-lg">
              {intro}
            </p>
          )}
        </div>
      </div>
    </header>
  );
};

export default SectionHeader;
