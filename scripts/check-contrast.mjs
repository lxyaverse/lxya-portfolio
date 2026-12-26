// Checks every text and control colour pair in src/index.css against WCAG AA.
import { readFile } from 'node:fs/promises';

const css = await readFile('src/index.css', 'utf8');
const read = (block) =>
  Object.fromEntries([...block.matchAll(/--([\w-]+): (\d+) (\d+) (\d+)/g)].map(([, name, ...rgb]) => [name, rgb.map(Number)]));
const themes = { light: read(css.match(/:root \{([^}]+)\}/)[1]), dark: read(css.match(/\n {2}\.dark \{([^}]+)\}/)[1]) };
const accents = { light: {}, dark: {} };
for (const [, dark, name, body] of css.matchAll(/(\.dark )?\[data-project='([\w-]+)'\] \{([^}]+)\}/g)) {
  accents[dark ? 'dark' : 'light'][name] = read(body).project;
}

const luminance = (rgb) => {
  const [r, g, b] = rgb.map((value) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
};

let failed = 0;
const check = (label, a, b, minimum) => {
  const value = ratio(a, b);
  if (value < minimum) failed += 1;
  console.log(`${value < minimum ? 'FAIL' : 'ok  '} ${value.toFixed(2)} ${label}`);
};
for (const [theme, colour] of Object.entries(themes)) {
  for (const ground of ['paper', 'surface']) {
    for (const text of ['ink', 'muted', 'rust']) check(`${theme} ${text} on ${ground}`, colour[text], colour[ground], 4.5);
    check(`${theme} field on ${ground}`, colour.field, colour[ground], 3);
  }
  check(`${theme} on-rust on rust`, colour['on-rust'], colour.rust, 4.5);
  for (const [name, accent] of Object.entries(accents[theme])) check(`${theme} ${name} on paper`, accent, colour.paper, 4.5);
}
if (failed) process.exit(1);
