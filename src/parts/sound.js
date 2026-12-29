// The one song on the site, and how loud its low notes are right now. The core moves to it.
let audio;
let meter;
let bins;
let smooth = 0;
let usual = 0;

export const player = () => {
  if (!audio) {
    audio = new Audio();
    audio.preload = 'none'; // nothing is downloaded until someone presses play
    audio.src = '/music/salamuri-chill.mp3';
    audio.loop = true;
    audio.volume = 0.4;
  }
  return audio;
};

/** Must be called from a click. If the browser refuses, the song still plays; only the movement is lost. */
export const listen = () => {
  if (meter) { meter.context.resume(); return; }
  try {
    const Context = window.AudioContext ?? window.webkitAudioContext;
    const context = new Context();
    meter = context.createAnalyser();
    meter.fftSize = 512;
    meter.smoothingTimeConstant = 0.6;
    context.createMediaElementSource(player()).connect(meter);
    meter.connect(context.destination);
    bins = new Uint8Array(meter.frequencyBinCount);
    context.resume();
  } catch { meter = undefined; }
};

/** 0 when quiet, up to 1 on a beat. Measured against the song's own recent average, so soft parts move too. */
export const beat = () => {
  if (!meter || audio.paused) { smooth *= 0.93; return smooth; }
  meter.getByteFrequencyData(bins);
  let low = 0;
  for (let i = 1; i < 7; i += 1) low += bins[i];
  low /= 6 * 255;
  usual += (low - usual) * 0.02;
  const now = Math.max(0, Math.min(1, (low - usual * 0.86) * 4.5));
  smooth += (now - smooth) * (now > smooth ? 0.5 : 0.1);
  return smooth;
};

const heard = new Float32Array(28);
/** The song from low to high in 28 steps, each 0 to 1, or nothing while it is silent. The ground shows them. */
export const notes = () => {
  if (!meter || audio.paused) return null;
  meter.getByteFrequencyData(bins);
  for (let i = 0; i < heard.length; i += 1) {
    const at = Math.floor(1 + (i / heard.length) ** 1.7 * 110);
    heard[i] += (Math.max(0, bins[at] / 255 - 0.25) * 1.33 - heard[i]) * 0.35;
  }
  return heard;
};
