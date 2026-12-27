import React from 'react';

/** Text cut into words, for headings that rise and paragraphs that light up. Read aloud as one sentence. */
export const Words = ({ children }) => (
  <>
    <span className="sr">{children}</span>
    <span aria-hidden="true">
      {children.split(' ').map((word, i) => (
        <React.Fragment key={i}><span className="w"><span>{word}</span></span>{' '}</React.Fragment>
      ))}
    </span>
  </>
);

/** Text cut into letters, for the big names. Decorative copies stay hidden from screen readers. */
export const Letters = ({ children, className = '', ...rest }) => (
  <span className={className} aria-hidden="true" {...rest}>
    {[...children].map((letter, i) => <span className="ch" key={i}><span>{letter === ' ' ? '\u00a0' : letter}</span></span>)}
  </span>
);

export const Out = ({ href, children, className = 'link' }) => <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
