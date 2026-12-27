import React, { useEffect, useState } from 'react';
import { listen, player } from './sound';

/** One song, silent until it is asked for. It keeps playing from page to page, and the core moves to it. */
const Music = () => {
  const [state, setState] = useState('off');

  useEffect(() => {
    const song = player();
    const on = () => setState('on');
    const off = () => setState('off');
    song.addEventListener('playing', on);
    song.addEventListener('pause', off);
    return () => { song.removeEventListener('playing', on); song.removeEventListener('pause', off); };
  }, []);

  const toggle = () => {
    const song = player();
    if (!song.paused) { song.pause(); return; }
    setState('wait');
    listen();
    song.play().catch((error) => { if (error.name !== 'AbortError') setState('failed'); });
  };

  const text = { off: 'Play music', wait: 'Loading', on: 'Pause music', failed: 'Try music again' }[state];
  return (
    <button type="button" className={`music ${state === 'on' ? 'playing' : ''}`} onClick={toggle} aria-label={text} title={state === 'on' ? 'Salamuri Chill' : text}>
      <i /><i /><i /><i />
    </button>
  );
};
export default Music;
