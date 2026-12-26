/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

// Every value here is described in DESIGN.md.
module.exports = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}', './public/index.html'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      paper: token('paper'),
      surface: token('surface'),
      ink: token('ink'),
      muted: token('muted'),
      rule: token('rule'),
      field: token('field'),
      rust: token('rust'),
      'on-rust': token('on-rust'),
      project: token('project'),
    },
    fontFamily: {
      display: ['Fraunces Variable', 'Georgia', 'Times New Roman', 'serif'],
      sans: ['Inter Variable', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
    },
    fontSize: {
      hero: ['clamp(2.75rem, 7vw, 5rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
      title: ['clamp(2.25rem, 5vw, 3.5rem)', { lineHeight: '1.05', letterSpacing: '-0.015em' }],
      heading: ['clamp(1.5rem, 3vw, 2rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      subhead: ['1.25rem', { lineHeight: '1.35' }],
      body: ['1.0625rem', { lineHeight: '1.65' }],
      small: ['0.9375rem', { lineHeight: '1.5' }],
    },
    borderRadius: { none: '0', DEFAULT: '6px' },
    extend: { maxWidth: { page: '68rem', read: '40rem' } },
  },
  plugins: [],
};
