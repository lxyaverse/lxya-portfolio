import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause } from 'lucide-react';

const SRC = `${process.env.PUBLIC_URL}/audio/background.mp3`;

/**
 * Floating background-music toggle. Browsers refuse audible autoplay, so if the
 * first attempt is blocked, playback starts on the visitor's first interaction.
 * Renders nothing visible until the track has actually loaded.
 */
const MusicPlayer = () => {
  const audioRef = useRef(null);
  const buttonRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = 0.35;

    const events = ['pointerdown', 'keydown'];
    const release = () => events.forEach((name) => window.removeEventListener(name, onGesture));
    function onGesture(event) {
      // The button handles its own clicks.
      if (buttonRef.current?.contains(event.target)) {
        release();
        return;
      }
      audio.play().then(release, () => {});
    }

    audio.play().catch(() => events.forEach((name) => window.addEventListener(name, onGesture)));
    return release;
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  };

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio
        ref={audioRef}
        src={SRC}
        loop
        preload="auto"
        onLoadedMetadata={() => setReady(true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause background music' : 'Play background music'}
        aria-pressed={playing}
        className={`fixed bottom-6 left-6 z-40 grid h-12 w-12 place-items-center rounded-full border border-rule bg-surface/90 text-accent backdrop-blur ${
          ready ? '' : 'hidden'
        }`}
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        {playing ? (
          <Pause className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Music className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </>
  );
};

export default MusicPlayer;
