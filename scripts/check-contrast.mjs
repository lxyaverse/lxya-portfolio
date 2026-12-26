// Checks every text and control colour pair against WCAG AA: the plain sheets, and all ten rooms in both themes.
import { readFile } from 'node:fs/promises';

const read = (block) =>
  Object.fromEntries([...block.matchAll(/--([\w-]+): (\d+) (\d+) (\d+)/g)].map(([, name, ...rgb]) => [name, rgb.map(Number)]));
const css = await readFile('src/index.css', 'utf8');
const sheets = { light: read(css.match(/:root \{([^}]+)\}/)[1]), dark: read(css.match(/\n {2}\.dark \{([^}]+)\}/)[1]) };
const rooms = { light: {}, dark: {} };
for (const [, selector, body] of (await readFile('src/rooms.css', 'utf8')).matchAll(/([^{}*/]+)\{([^}]+)\}/g)) {
  for (const [, dark, name] of selector.matchAll(/(\.dark )?\[data-room='([\w-]+)'\]/g)) rooms[dark ? 'dark' : 'light'][name] = read(body);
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
for (const theme of ['light', 'dark']) {
  const sheet = sheets[theme];
  for (const ground of ['paper', 'surface']) for (const text of ['ink', 'muted']) check(`${theme} ${text} on ${ground}`, sheet[text], sheet[ground], 4.5);
  for (const [name, room] of Object.entries(rooms[theme])) {
    check(`${theme} ${name}: text on the room`, room['room-ink'], room.room, 4.5);
    check(`${theme} ${name}: links on the sheet`, room.accent, sheet.paper, 4.5);
  }
}
if (Object.keys(rooms.light).length !== 10 || Object.keys(rooms.dark).length !== 10) throw new Error('Expected ten rooms in both themes');
if (failed) process.exit(1);
