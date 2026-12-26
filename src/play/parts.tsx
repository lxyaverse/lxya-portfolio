import type { ReactNode } from 'react';

/** A row of choices where exactly one is on. */
export const Choices = <T extends string | number>({ label, options, value, onChange }: {
  label: string;
  options: { value: T; label: string }[];
  value: T | null;
  onChange: (value: T) => void;
}) => (
  <div role="group" aria-label={label} className="flex flex-wrap gap-2">
    {options.map((option) => (
      <button key={option.value} type="button" className="chip" aria-pressed={option.value === value} onClick={() => onChange(option.value)}>
        {option.label}
      </button>
    ))}
  </div>
);

/** The answer of the rule, read out when it changes. */
export const Result = ({ title, children }: { title: string; children: ReactNode }) => (
  <div role="status" className="border-t-2 border-fg pt-4">
    <p key={title} className="swap font-display text-result">
      {title}
    </p>
    <div className="mt-2 max-w-read">{children}</div>
  </div>
);

export const Panel = ({ children }: { children: ReactNode }) => <div className="space-y-4">{children}</div>;
