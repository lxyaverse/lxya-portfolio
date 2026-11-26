import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, Volume2, VolumeX } from 'lucide-react';

const SRC = `${process.env.PUBLIC_URL}/audio/background.mp3`;

/**
 * Floating background-music toggle. Browsers refuse audible autoplay, so if the
 * first attempt is blocked, playback starts on the visitor's first interaction.
 * Renders nothing visible until the track has actually loaded.
 */
const MusicPlayer = () => {
  const audioRef = useRef(null);
  const controlsRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.35);

  useEffect(() => {
    const audio = audioRef.current;

    const events = ['pointerdown', 'keydown'];
    const release = () => events.forEach((name) => window.removeEventListener(name, onGesture));
    function onGesture(event) {
      // The player's own controls decide for themselves.
      if (controlsRef.current?.contains(event.target)) {
        release();
        return;
      }
      audio.play().then(release, () => {});
    }

    audio.play().catch(() => events.forEach((name) => window.addEventListener(name, onGesture)));
    return release;
  }, []);

  useEffect(() => {
    audioRef.current.volume = volume;
  }, [volume]);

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
      <div
        ref={controlsRef}
        className={`group fixed bottom-6 left-6 z-40 flex h-12 items-center rounded-full border border-rule bg-surface/90 px-[3px] backdrop-blur ${
          ready ? '' : 'hidden'
        }`}
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause background music' : 'Play background music'}
          aria-pressed={playing}
          className="grid h-10 w-10 place-items-center rounded-full bg-accent text-on-accent"
        >
          {playing ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Music className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
        {/* Opens on hover or keyboard focus; stays open where there is no hover. */}
        <div className="flex max-w-0 items-center gap-3 overflow-hidden opacity-0 transition-all duration-300 group-hover:max-w-[12rem] group-hover:pl-3 group-hover:pr-3 group-hover:opacity-100 group-has-[:focus-visible]:max-w-[12rem] group-has-[:focus-visible]:pl-3 group-has-[:focus-visible]:pr-3 group-has-[:focus-visible]:opacity-100 [@media(hover:none)]:max-w-[12rem] [@media(hover:none)]:pl-3 [@media(hover:none)]:pr-3 [@media(hover:none)]:opacity-100">
          {volume > 0 ? (
            <Volume2 className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
          )}
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
            aria-label="Music volume"
            className="w-20 cursor-pointer accent-[rgb(var(--accent))] sm:w-24"
          />
        </div>
      </div>
    </>
  );
};

export default MusicPlayer;
