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
      room: token('room'),
      'room-ink': token('room-ink'),
      accent: token('accent'),
      fg: token('fg'),
      bg: token('bg'),
    },
    fontFamily: {
      display: ['"Special Gothic Expanded One"', '"Arial Black"', 'Arial', 'sans-serif'],
      sans: ['"Special Gothic Variable"', 'Arial', 'sans-serif'],
    },
    fontSize: {
      hero: ['clamp(2.5rem, 6.1vw, 5.75rem)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
      title: ['clamp(min(2.25rem, 10.2vw), 4.9vw, 4.5rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
      section: ['clamp(1.75rem, 3.4vw, 3rem)', { lineHeight: '1.06', letterSpacing: '-0.015em' }],
      result: ['clamp(1.5rem, 2.2vw, 2rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
      lead: ['clamp(1.1875rem, 1.6vw, 1.4375rem)', { lineHeight: '1.45' }],
      body: ['1.0625rem', { lineHeight: '1.6' }],
      small: ['0.9375rem', { lineHeight: '1.45' }],
    },
    borderRadius: { none: '0', DEFAULT: '8px' },
    extend: { maxWidth: { page: '92rem', read: '38rem' } },
  },
  plugins: [],
};
