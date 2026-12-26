import { createEngine } from '../src/blocks/engine';
import type { Room } from '../src/blocks/types';
import { startModel } from '../src/play/start';

const [room, width, height, labelled] = decodeURIComponent(window.location.hash.slice(1)).split(',');
const root = document.getElementById('root') as HTMLElement;
root.dataset.room = room;
root.style.cssText = `position:relative;width:${width}px;height:${height}px`;
const canvas = document.createElement('canvas');
canvas.style.cssText = 'width:100%;height:100%;display:block';
root.append(canvas);
Object.defineProperty(window, 'devicePixelRatio', { value: 1 });
const tones = () => {
  const style = getComputedStyle(root);
  return [0, 1, 2, 3, 4, 5].map((i) => style.getPropertyValue(`--b${i}`).trim());
};
const engine = createEngine({ canvas, still: true, tones });
engine.setFrame(root);
engine.show(startModel(room as Room));
document.title = labelled ?? '';
document.body.dataset.picture = engine.picture().toDataURL('image/webp', 0.86);
