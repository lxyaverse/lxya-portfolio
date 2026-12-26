export const BLOCKS = 720;

/** Rests block `i` with its underside at height `y`. `tone` is one of the room's six block colours. */
export type Put = (
  i: number, x: number, y: number, z: number, w: number, h: number, d: number, tone: number, ry?: number, rx?: number, rz?: number
) => void;

export interface Label {
  text: string;
  at: [number, number, number];
  strong?: boolean;
}

export interface Model {
  key: string;
  /** Lowest and highest x, y, z the model reaches. The camera frames this box. */
  bounds: [number, number, number, number, number, number];
  /** Camera angles in radians for a frame of this shape (width divided by height). */
  view: (shape: number) => [number, number];
  /** Must place all 720 blocks. */
  draw: (put: Put, time: number, dt: number) => void;
  labels?: Label[];
  /** Keeps drawing because something in the model moves by itself. */
  live?: boolean;
  /** The moment to show when the visitor has asked for reduced motion. */
  stillAt?: number;
  canPick?: (block: number) => boolean;
  onPick?: (block: number) => boolean;
  onPoint?: (x: number, z: number) => void;
}

export type Room =
  | 'driftline' | 'synapse-ai' | 'maplewood' | 'bridgr' | 'decisiongraph' | 'proofrail'
  | 'work' | 'about' | 'contact' | 'lost';
