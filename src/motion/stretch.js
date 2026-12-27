// Letters that widen under the pointer while their neighbours give up the space, so the word keeps its length.
import { gsap } from './index';

export const stretch = (lines, { base = 100, reach = 70, weight = 900 } = {}) => {
  const rows = lines.map((copies) => ({ copies: copies.map((node) => [...node.querySelectorAll('.ch')]), now: [], size: copies[0].querySelectorAll('.ch').length }));
  rows.forEach((row) => { row.now = Array(row.size).fill(base); });
  const mouse = { x: 0, y: 0, on: 0 };
  let still = 0;
  const move = (event) => { if (event.pointerType !== 'mouse') return; mouse.x = event.clientX; mouse.y = event.clientY; mouse.on = 1; still = 0; };
  const leave = () => { mouse.on = 0; still = 0; };
  const tick = () => {
    if (still > 40) return;
    let moved = 0;
    rows.forEach((row) => {
      const boxes = row.copies[0].map((node) => node.getBoundingClientRect());
      if (!boxes.length || boxes[0].bottom < 0) return;
      const pull = boxes.map((box) => {
        const dx = (box.left + box.width / 2 - mouse.x) / (innerWidth * 0.16);
        const dy = (box.top + box.height / 2 - mouse.y) / (box.height * 1.1);
        return mouse.on * Math.exp(-(dx * dx) - dy * dy);
      });
      const mean = pull.reduce((sum, one) => sum + one, 0) / pull.length;
      row.now = row.now.map((width, i) => {
        const goal = Math.max(50, Math.min(150, base + (pull[i] - mean) * reach * 1.5));
        const next = width + (goal - width) * 0.14;
        moved = Math.max(moved, Math.abs(next - width));
        return next;
      });
      row.copies.forEach((letters) => letters.forEach((node, i) => { node.style.fontVariationSettings = `"wght" ${weight}, "wdth" ${row.now[i].toFixed(1)}`; }));
    });
    still = moved < 0.05 ? still + 1 : 0;
  };
  addEventListener('pointermove', move, { passive: true });
  document.documentElement.addEventListener('pointerleave', leave);
  gsap.ticker.add(tick);
  return () => {
    removeEventListener('pointermove', move);
    document.documentElement.removeEventListener('pointerleave', leave);
    gsap.ticker.remove(tick);
  };
};
