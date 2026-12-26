import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { getProject } from '../data/projects';
import type { Engine } from './engine';
import type { Model, Room } from './types';

interface Stage {
  room: Room;
  /** The project standing on the home page. Kept here so Back returns to the same one. */
  setHomeRoom: (room: Room) => void;
  show: (model: Model) => void;
  setFrame: (frame: HTMLElement | null) => void;
}

const StageContext = createContext<Stage | null>(null);

const roomFor = (pathname: string): Room => {
  const path = pathname.replace(/\/+$/, '');
  const project = getProject(path.match(/^\/work\/([^/]+)$/)?.[1]);
  if (project) return project.slug;
  return path === '/work' ? 'work' : path === '/about' ? 'about' : path === '/contact' ? 'contact' : 'lost';
};

/** Lets the browser answer the visitor before the next piece of work. */
const breath = () => new Promise((next) => setTimeout(next, 0));

/** Holds the one canvas that stays in place while pages change, and paints the room around it. */
export const StageProvider = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  const [homeRoom, setHomeRoom] = useState<Room>('driftline');
  const room = pathname === '/' ? homeRoom : roomFor(pathname);

  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<HTMLDivElement>(null);
  const engine = useRef<Engine | null>(null);
  const wanted = useRef<Model | null>(null);
  const frame = useRef<HTMLElement | null>(null);

  const show = useCallback((model: Model) => {
    wanted.current = model;
    engine.current?.show(model);
  }, []);
  const setFrame = useCallback((next: HTMLElement | null) => {
    frame.current = next;
    engine.current?.setFrame(next);
  }, []);

  useEffect(() => {
    const wrapper = root.current;
    if (!wrapper || !canvas.current) return undefined;
    if (!('WebGL2RenderingContext' in window)) {
      wrapper.dataset.blocks = 'still';
      return undefined;
    }
    let gone = false;
    const fail = () => {
      if (!gone) wrapper.dataset.blocks = 'still';
    };
    const begin = () =>
      import('./engine')
        .then(async ({ createEngine }) => {
          if (gone || !canvas.current) return;
          const made = createEngine({
            canvas: canvas.current,
            labels: labels.current ?? undefined,
            still: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            tones: () => {
              const style = getComputedStyle(wrapper);
              return [0, 1, 2, 3, 4, 5].map((i) => style.getPropertyValue(`--b${i}`).trim());
            },
          });
          // If the graphics card says no, createEngine throws and the still pictures stay.
          await breath();
          await made.ready();
          await breath();
          if (gone) {
            made.destroy();
            return;
          }
          engine.current = made;
          made.setFrame(frame.current);
          if (wanted.current) made.show(wanted.current, window.location.pathname === '/');
          wrapper.dataset.blocks = 'live';
        })
        .catch(fail);
    // The words come first. The blocks load as soon as the browser has a free moment.
    const idle = 'requestIdleCallback' in window;
    const waiting = idle ? window.requestIdleCallback(begin, { timeout: 1200 }) : window.setTimeout(begin, 200);
    return () => {
      gone = true;
      if (idle) window.cancelIdleCallback(waiting);
      else window.clearTimeout(waiting);
      engine.current?.destroy();
      engine.current = null;
    };
  }, []);

  const stage = useMemo(() => ({ room, setHomeRoom, show, setFrame }), [room, show, setFrame]);

  return (
    <StageContext.Provider value={stage}>
      <div ref={root} className="room" data-room={room}>
        <canvas ref={canvas} className="blocks" aria-hidden="true" />
        <div ref={labels} className="block-labels" aria-hidden="true" />
        {children}
      </div>
    </StageContext.Provider>
  );
};

export const useStage = () => {
  const stage = useContext(StageContext);
  if (!stage) throw new Error('useStage needs a StageProvider');
  return stage;
};

/** Asks for a model. The blocks move whenever it changes. */
export const useModel = (model: Model) => {
  const { show } = useStage();
  useEffect(() => show(model), [show, model]);
};

/** The place on the page where the blocks stand. A still picture fills it until they arrive. */
export const Frame = ({ room, alt, className = '', build }: { room: Room; alt: string; className?: string; build?: boolean }) => {
  const { setFrame } = useStage();
  return (
    <div ref={setFrame} role="img" aria-label={alt} className={`frame ${className}`} data-build={build ? '' : undefined}>
      <img src={`/posters/${room}.webp`} width={1200} height={900} alt="" draggable={false} />
    </div>
  );
};
