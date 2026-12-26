import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import type { Slug } from '../data/projects';

const Line = ({ d }: { d: string }) => <path data-line="" pathLength={1} d={d} />;
/** Dashed lines cannot use the drawing effect, so they stay as they are. */
const Dashes = ({ d }: { d: string }) => <path strokeDasharray="3 7" d={d} />;
const Dot = ({ x, y, r = 4 }: { x: number; y: number; r?: number }) => (
  <circle cx={x} cy={y} r={r} fill="currentColor" stroke="none" />
);

const drawings: Record<Slug, ReactNode> = {
  // Linked notes leading to a source page
  'synapse-ai': (
    <>
      <Line d="M24 34h76v40H24z" />
      <Line d="M36 48h52M36 60h32" />
      <Line d="M24 126h76v40H24z" />
      <Line d="M36 140h52M36 152h24" />
      <Line d="M100 54C130 54 124 92 146 98" />
      <Line d="M100 146C130 146 124 110 146 104" />
      <Dot x={150} y={101} r={6} />
      <Line d="M156 101h40" />
      <Line d="M200 26h64l28 28v120h-92z" />
      <Line d="M264 26v28h28" />
      <Line d="M216 74h60M216 88h60" />
      <Line d="M214 98h64v22h-64z" />
      <Line d="M222 109h48" />
      <Line d="M216 134h60M216 148h40" />
    </>
  ),
  // A steady line that shifts
  driftline: (
    <>
      <Line d="M24 24v152h272" />
      <Dashes d="M36 104h252" />
      <Line d="M36 142l16-7 16 10 16-8 16 7 16-9 16 8 16-6 14 4" />
      <Line d="M162 141C176 138 174 66 190 64" />
      <Line d="M190 64l16 6 16-9 16 8 16-7 16 9 14-6" />
      <Dashes d="M176 28v140" />
      <Dot x={176} y={103} r={6} />
    </>
  ),
  // A small town with a study table
  maplewood: (
    <>
      <Line d="M12 172h296" />
      <Line d="M34 172v-62l34-28 34 28v62" />
      <Line d="M26 117l42-35 42 35" />
      <Line d="M58 172v-30h20v30" />
      <Line d="M58 112h20v14H58z" />
      <Line d="M246 172v-76h48v76" />
      <Line d="M238 96h64l-12-22h-40z" />
      <Line d="M260 112h20v18h-20z" />
      <Line d="M214 172v-42" />
      <Line d="M214 130c-20 0-26-16-18-28-4-16 12-26 22-20 14-4 24 12 16 24 6 12-4 24-20 24z" />
      <Line d="M124 142h60" />
      <Line d="M132 142v30M176 142v30" />
      <Line d="M140 142c0-8 14-8 14 0 0-8 14-8 14 0" />
      <Line d="M154 118v-14M148 104h12l4 10h-20z" />
    </>
  ),
  // Two sides joined by a scored bridge
  bridgr: (
    <>
      <Line d="M12 116h52v60" />
      <Line d="M308 116h-52v60" />
      <Line d="M64 116h192" />
      <Line d="M64 116C96 44 224 44 256 116" />
      <Line d="M96 116V82M128 116V67M160 116V62M192 116V67M224 116V82" />
      <Line d="M64 136h118M190 136h36M234 136h22" />
      <Line d="M64 130v12M182 130v12M190 130v12M226 130v12M234 130v12M256 130v12" />
      <Dot x={38} y={98} r={7} />
      <Dot x={282} y={98} r={7} />
    </>
  ),
  // A decision tree with one flagged branch
  decisiongraph: (
    <>
      <Line d="M126 20h68v32h-68z" />
      <Line d="M140 36h40" />
      <Line d="M160 52v22M72 96V74h176v22" />
      <Line d="M44 96h56v30H44z" />
      <Line d="M220 96h56v30h-56z" />
      <Line d="M72 126v18M44 164v-20h56v20" />
      <Dot x={44} y={170} r={6} />
      <Dot x={100} y={170} r={6} />
      <Line d="M248 126v54" />
      <Line d="M248 144h40l-10 11 10 11h-40" />
      <Line d="M248 104v8" />
      <Dot x={248} y={118} r={2} />
    </>
  ),
  // A rail with a pass, fail or inconclusive gate
  proofrail: (
    <>
      <Line d="M12 92h124M12 108h124" />
      <Line d="M30 84v32M54 84v32M78 84v32M102 84v32" />
      <Line d="M136 60v80M160 60v80M130 60h36M130 140h36" />
      <Line d="M160 100h68" />
      <Line d="M160 84C196 84 192 40 228 40" />
      <Line d="M160 116C196 116 192 160 228 160" />
      <Line d="M232 22h36v36h-36z" />
      <Line d="M241 41l7 7 12-15" />
      <Line d="M232 82h36v36h-36z" />
      <Line d="M242 92l16 16M258 92l-16 16" />
      <Line d="M232 142h36v36h-36z" />
      <Line d="M243 160h14" />
    </>
  ),
};

/** One line drawing per project. Decorative: the text beside it says the same thing. */
const Figure = forwardRef<SVGSVGElement, { slug: Slug }>(({ slug }, outer) => {
  const ref = useRef<SVGSVGElement>(null);
  useImperativeHandle(outer, () => ref.current as SVGSVGElement);

  useLayoutEffect(() => {
    const svg = ref.current;
    if (!svg || typeof IntersectionObserver === 'undefined') return undefined;
    const still = !window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches;
    // Anything already on screen stays finished, so nothing blinks out after loading.
    if (still || svg.getBoundingClientRect().top < window.innerHeight) return undefined;

    svg.dataset.draw = 'wait';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        svg.dataset.draw = 'go';
        observer.disconnect();
      },
      { rootMargin: '0px 0px -15% 0px' }
    );
    observer.observe(svg);
    return () => {
      observer.disconnect();
      delete svg.dataset.draw;
    };
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 320 200"
      width={320}
      height={200}
      className="figure"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {drawings[slug]}
    </svg>
  );
});

Figure.displayName = 'Figure';

export default Figure;
