import React, { useRef, useState } from 'react';

/** One song, silent until it is asked for. It keeps playing from page to page. */
const Music = () => {
  const audio = useRef(null);
  const [state, setState] = useState('off');

  const toggle = () => {
    if (!audio.current) {
      const player = new Audio('/music/salamuri-chill.mp3');
      player.loop = true;
      player.volume = 0.4;
      player.addEventListener('playing', () => setState('on'));
      player.addEventListener('pause', () => setState('off'));
      audio.current = player;
    }
    if (!audio.current.paused) { audio.current.pause(); return; }
    setState('wait');
    audio.current.play().catch((error) => { if (error.name !== 'AbortError') setState('failed'); });
  };

  const text = { off: 'Play music', wait: 'Loading', on: 'Pause music', failed: 'Try music again' }[state];
  return (
    <button type="button" className={`music ${state === 'on' ? 'playing' : ''}`} onClick={toggle} aria-label={text} title={state === 'on' ? 'Salamuri Chill' : text}>
      <i /><i /><i /><i />
    </button>
  );
};
export default Music;
