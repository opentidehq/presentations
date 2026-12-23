/** The current of opentide.org (opentidehq/website, lib/motion/stream.js), drawn with WebGL 2. */
export type StreamState = {
  links?: { a: number; b: number; head: number; tail: number; bend: number }[];
  src?: number[][];
  whirls?: { x: number; y: number; r: number; on: number; vx: number; vy: number; turn: number; hot: number }[];
  fields?: { x: number; y: number; r: number; spin: number }[];
};
export type StreamHandle = {
  size: () => boolean;
  step: (dt: number) => void;
  draw: () => void;
  thin: () => void;
  set: (state: StreamState, now?: boolean) => void;
};
export function Stream(canvas: HTMLCanvasElement, options: Record<string, number | string>): StreamHandle | null;
