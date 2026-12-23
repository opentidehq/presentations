// The slide kit: the opentide design system on open-slide's 1920 by 1080 canvas.
// Every deck imports its frame, water, code, tables and diagrams from here, so a change to the
// visual language is one change. The rules are in themes/opentide.md.
import { MorphElement, type SlideTransition, Step, Steps, useIsActivePage, useSlidePageNumber } from '@open-slide/core';
import { type CSSProperties, Fragment, type ReactElement, type ReactNode, useEffect, useRef } from 'react';
import waterCaught from '@assets/water/water-caught.png';
import waterCover from '@assets/water/water-cover.png';
import waterFoot from '@assets/water/water-foot.png';
import { highlight, type Lang, type Token } from './highlight';
import './kit.css';
import { Stream } from './stream';

export type { Lang } from './highlight';

/** The page that leaves holds still; the page that comes fades in over it. */
export const transition: SlideTransition = {
  duration: 260,
  easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  exit: { duration: 260, keyframes: [{ opacity: 1 }, { opacity: 1 }] },
  enter: { duration: 260, keyframes: [{ opacity: 0 }, { opacity: 1 }] },
};

/** For two neighbouring pages that show the same object, with the same words and colours: give it the
    same `morph` name on both, and set this as `transition` on both pages. The object moves and the rest
    of the page fades in around it. Objects whose words or colours differ look muddy halfway: don't. */
export const morphing: SlideTransition = {
  duration: 320,
  exit: { duration: 320, keyframes: [{ opacity: 1 }, { opacity: 1 }] },
  enter: { duration: 320, easing: 'cubic-bezier(0, 0, 0.2, 1)', keyframes: [{ opacity: 0 }, { opacity: 1 }] },
  morph: { duration: 760, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
};
const Morph = ({ id, children }: { id?: string; children: ReactElement }) => (id ? <MorphElement id={id}>{children}</MorphElement> : children);

const WAVES =
  'M80-120v-80q38 0 68-14.5t65-40.5q30 25 65.5 39.5T347-201q33 0 69-14t65-40q32 28 66 41t68 13q33 0 64.5-13t69.5-41q39 30 69 42.5t62 12.5v80q-35 0-67.5-9.5T749-157q-32 20-66.5 28.5T615-120q-33 0-67.5-8.5T481-157q-29 19-64 28t-70 9q-34 0-68-9t-66-28q-31 18-64.5 27.5T80-120Zm0-180v-80q0-97 37.5-181T220-707q65-62 152.5-97.5T560-840q33 0 65.5 3.5T684-827q-21 32-32.5 67.5T640-693q0 55 39 94t94 39h107v80H773q-89 0-151-62t-62-151q0-14 2-29.5t6-30.5q-74 18-121 76.5T400-540q0 36 11.5 68.5T444-410q8-5 17-11.5t19-13.5q29 26 67 40t68 14q30 0 67-14.5t67-39.5q32 24 63.5 39.5T880-380v80q-35 0-67.5-9.5T749-337q-32 20-65 28.5t-69 8.5q-36 0-72-10t-62-27q-31 19-65 27.5t-69 9.5q-35 1-69-9t-65-28q-31 18-64.5 27.5T80-300Zm265-81h10q5 0 10-1-22-35-33.5-75T320-540q0-81 37-146.5T460-794v44q-62 16-114.5 48.5t-92 78.5Q214-577 190-520.5T161-400q15-9 26-16t26-19q37 27 67 40.5t65 13.5Zm-75-168Z';

/** The mark: waves in a disc, in the colours of the ground it is on. */
export const Mark = ({ size = 36 }: { size?: number }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
    <circle className="disc" cx="50" cy="50" r="50" />
    <svg x="11" y="11" width="78" height="78" viewBox="0 -960 960 960">
      <path className="waves" d={WAVES} />
    </svg>
  </svg>
);

const Foot = ({ source, page = true }: { source?: ReactNode; page?: boolean }) => {
  const { current } = useSlidePageNumber();
  return (
    <div className="foot">
      <span className="brand">
        <Mark />
        opentide
      </span>
      <span>{source}</span>
      {page && <span className="page">{current}</span>}
    </div>
  );
};

type Ground = 'white' | 'blue' | 'sun';

/** A content slide: a title that states something, then one thing, then the foot. */
export const Slide = ({
  title,
  lead,
  tag,
  source,
  ground = 'white',
  gap = 52,
  mainStyle,
  children,
}: {
  title?: ReactNode;
  lead?: ReactNode;
  /** Planned, Illustrative and the like, at the end of the title. */
  tag?: string;
  source?: ReactNode;
  ground?: Ground;
  /** Space between the head and the main part. */
  gap?: number;
  mainStyle?: CSSProperties;
  children?: ReactNode;
}) => (
  <div className="ot" data-theme={ground}>
    {title && (
      <h2 className="slide-title">
        {title}
        {tag && <span className="status">{tag}</span>}
      </h2>
    )}
    {lead && <p className="slide-lead">{lead}</p>}
    <div className="slide-main" style={{ marginTop: title || lead ? gap : 0, ...mainStyle }}>
      {children}
    </div>
    <Foot source={source} />
  </div>
);

// ── Water ────────────────────────────────────────────────────────────────────
type WaterKind = 'cover' | 'foot' | 'caught';
const STILL: Record<WaterKind, string> = { cover: waterCover, foot: waterFoot, caught: waterCaught };
// Where the threats turn (part of the width, part of the height, radius, direction, caught), and the
// links between them. The stills were drawn from these same numbers.
const THREATS: Record<WaterKind, [number, number, number, number, number][]> = {
  cover: [[0.66, 0.26, 64, 1, 0], [0.9, 0.42, 64, -1, 0], [0.72, 0.74, 64, 1, 0]],
  foot: [[0.3, 0.8, 56, 1, 0], [0.52, 0.88, 56, -1, 0], [0.78, 0.8, 56, 1, 0]],
  caught: [[0.3, 0.8, 56, 1, 1], [0.55, 0.86, 56, -1, 1], [0.8, 0.78, 56, 1, 1]],
};
const LINKS = [
  { a: 0, b: 1, head: 1, tail: 0, bend: 0.16 },
  { a: 1, b: 2, head: 1, tail: 0, bend: 0.18 },
];

/**
 * The current with its threats. A still everywhere (thumbnails, presenter view, PDF, reduced motion,
 * no WebGL 2); on the page being shown it runs, and takes over from the still once it has settled.
 */
const Water = ({ kind }: { kind: WaterKind }) => {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const active = useIsActivePage();
  useEffect(() => {
    const root = box.current;
    const cv = canvas.current;
    if (!active || !root || !cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let stream: ReturnType<typeof Stream> = null;
    try {
      stream = Stream(cv, {
        count: 90000, ink: '#aebcff', mark: '#ff6b5e', deep: '#ffa398', hot: '#ff6b5e', caught: '#ffcc00',
        whirl: 900, run: 520, speed: 84, alpha: 0.62, still: 0.5, give: 0.1, cell: 9, thick: 1.35,
      });
    } catch {
      return;
    }
    if (!stream?.size()) return;
    const water = stream;
    // The canvas is laid out in the slide's scaled pixels: measure it as it is drawn.
    const W = cv.getBoundingClientRect().width;
    const H = cv.getBoundingClientRect().height;
    const k = W / 1920;
    const spots = THREATS[kind];
    const place = () =>
      water.set({
        links: kind === 'caught' ? [] : LINKS,
        src: spots.map(([x, y, r, , hot]) => [x * W, y * H, r * k * 0.7 * (1 - hot)]),
        whirls: spots.map(([x, y, r, turn, hot]) => ({ x: x * W, y: y * H, r: r * k, on: 1, vx: 40, vy: 0, turn, hot })),
        fields: spots.map(([x, y, r, turn]) => ({ x: x * W, y: y * H, r: r * k * 1.5, spin: turn * 560 })),
      });
    place();
    let frame = 0;
    let last = 0;
    let settled = 0;
    let slow = 0;
    const tick = (now: number) => {
      const dt = last ? (now - last) / 1000 : 0.016;
      last = now;
      if (settled < 150) {
        // Let the wakes form out of sight, a few steps a frame, before the still gives way.
        for (let i = 0; i < 5; i++) water.step(0.03);
        settled += 5;
        water.draw();
        if (settled >= 150) root.dataset.live = '';
      } else {
        if (dt > 0.034 && ++slow === 40) {
          water.thin();
          slow = 0;
        }
        water.step(Math.min(dt, 0.04));
        water.draw();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      delete root.dataset.live;
    };
  }, [active, kind]);
  return (
    <div className="water" data-kind={kind} ref={box} aria-hidden="true">
      <img src={STILL[kind]} alt="" />
      <canvas ref={canvas} />
    </div>
  );
};

/** The cover: blue, with threats loose in the current. */
export const Cover = ({ title, lead, meta, size = 168, children }: { title: ReactNode; lead?: ReactNode; meta?: ReactNode; size?: number; children?: ReactNode }) => (
  <div className="ot" data-theme="blue">
    <Water kind="cover" />
    <h1 className="slide-hero" style={{ margin: 'auto 0 0', maxWidth: 1120, fontSize: size }}>
      {title}
    </h1>
    {lead && (
      <p className="slide-lead" style={{ color: 'var(--pale)', maxWidth: 1000, margin: '40px 0 auto' }}>
        {lead}
      </p>
    )}
    {children}
    <Foot source={meta} page={false} />
  </div>
);

/** A chapter: one statement over the current. */
export const Divider = ({ title, lead }: { title: ReactNode; lead?: ReactNode }) => (
  <div className="ot" data-theme="blue">
    <Water kind="foot" />
    <h1 className="slide-statement" style={{ marginTop: 40, maxWidth: 1600 }}>
      {title}
    </h1>
    {lead && (
      <p className="slide-lead" style={{ color: 'var(--pale)', marginTop: 32, maxWidth: 1240 }}>
        {lead}
      </p>
    )}
    <Foot />
  </div>
);

/** The end: the same current, with the threats caught. */
export const Close = ({ title, lead, command = 'pip install opentide', links }: { title: ReactNode; lead?: ReactNode; command?: string; links?: string[] }) => (
  <div className="ot" data-theme="blue">
    <Water kind="caught" />
    <h1 className="slide-statement" style={{ marginTop: 16, maxWidth: 1700 }}>
      {title}
    </h1>
    {lead && (
      <p className="slide-lead" style={{ color: 'var(--pale)', marginTop: 28, maxWidth: 1300 }}>
        {lead}
      </p>
    )}
    <div style={{ display: 'flex', alignItems: 'center', gap: 44, marginTop: 40 }}>
      <span className="command">
        <i>$</i>
        {command}
      </span>
      {(links ?? ['opentide.org']).map((link) => (
        <span key={link} style={{ fontSize: 34, fontWeight: 560 }}>
          {link}
        </span>
      ))}
    </div>
    <Foot />
  </div>
);

// ── Words ────────────────────────────────────────────────────────────────────
export type Tone = 'full' | 'past' | 'caught' | 'fail';
/** An outlined tag. Passed is `full`, failed is `fail`, off is `past`; `caught` is the one yellow thing. */
export const Status = ({ tone, morph, children, style }: { tone?: Tone; morph?: string; children: ReactNode; style?: CSSProperties }) => (
  <Morph id={morph}>
    <span className={`status ${tone ?? ''}`} style={style}>
      {children}
    </span>
  </Morph>
);
export const M = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => <code style={style}>{children}</code>;

/** A list on a rule, with hairlines between its rows. Each child is a row. */
export const Rows = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <div className="rows" style={style}>
    {children}
  </div>
);
/** A row that says a thing, and under it (or beside it) what it means. */
export const Row = ({ head, children, beside, style }: { head: ReactNode; children?: ReactNode; beside?: string; style?: CSSProperties }) => (
  <div style={beside ? { display: 'grid', gridTemplateColumns: beside, gap: 32, alignItems: 'baseline', ...style } : style}>
    <div style={{ fontSize: 32, fontWeight: 600, lineHeight: 1.25, letterSpacing: '-0.02em' }}>{head}</div>
    {children && <div style={{ marginTop: beside ? 0 : 6, fontSize: 28, lineHeight: 1.4, color: 'var(--mut)' }}>{children}</div>}
  </div>
);
/** A figure with what it counts. */
export const Stat = ({ value, label, note, size = 112, style }: { value: ReactNode; label: ReactNode; note?: ReactNode; size?: number; style?: CSSProperties }) => (
  <div style={style}>
    <div className="num" style={{ fontSize: size, fontWeight: 620, lineHeight: 0.95, letterSpacing: '-0.055em' }}>
      {value}
    </div>
    <div style={{ marginTop: 16, fontSize: 32, fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.02em' }}>{label}</div>
    {note && <div style={{ marginTop: 8, fontSize: 24, lineHeight: 1.35, color: 'var(--mut)' }}>{note}</div>}
  </div>
);
export const Panel = ({ tone, children, style }: { tone?: 'sun' | 'main'; children: ReactNode; style?: CSSProperties }) => (
  <div className={`panel ${tone ?? ''}`} style={style}>
    {children}
  </div>
);
/** What a person types to their coding agent: the agent's side is yellow, and there is one a slide. */
export const Prompt = ({ title, children, size = 30, style }: { title?: ReactNode; children: ReactNode; size?: number; style?: CSSProperties }) => (
  <div className="panel sun" style={{ alignSelf: 'start', ...style }}>
    {title && <div style={{ fontSize: 28, fontWeight: 640, letterSpacing: '-0.02em', marginBottom: 18 }}>{title}</div>}
    <div style={{ fontSize: size, lineHeight: 1.42, display: 'grid', gap: 14 }}>{children}</div>
  </div>
);

// ── Code ─────────────────────────────────────────────────────────────────────
function paint(tokens: Token[], marks: (string | undefined)[], key: string): ReactNode[] {
  const line = tokens.map((token) => token.text).join('');
  const which = marks.findIndex((text) => text && line.includes(text));
  const mark = marks[which];
  const at = mark ? line.indexOf(mark) : -1;
  const out: ReactNode[] = [];
  const marked: ReactNode[] = [];
  let pos = 0;
  let placed = false;
  const piece = (text: string, name: string | undefined, id: string) => (name ? <span key={id} className={name}>{text}</span> : <Fragment key={id}>{text}</Fragment>);
  tokens.forEach((token, i) => {
    const end = pos + token.text.length;
    const from = at < 0 ? end : Math.max(pos, Math.min(end, at));
    const to = at < 0 ? end : Math.max(pos, Math.min(end, at + (mark?.length ?? 0)));
    if (from > pos) out.push(piece(token.text.slice(0, from - pos), token.name, `${key}-${i}a`));
    if (at >= 0 && to > from) {
      marked.push(piece(token.text.slice(from - pos, to - pos), token.name, `${key}-${i}b`));
      if (!placed) {
        placed = true;
        out.push(<span key={`${key}-hl`} className={which ? 'hl two' : 'hl'}>{marked}</span>);
      }
    }
    if (at >= 0 && end > to) out.push(piece(token.text.slice(Math.max(0, to - pos)), token.name, `${key}-${i}c`));
    pos = end;
  });
  return out;
}

/** Code, a file or a terminal: always black. `mark` is the one part to look at (each line that
    holds it); a second in the list is outlined, to follow two ids from file to file. */
export const Code = ({
  code,
  lang = 'text',
  title,
  tag,
  size = 26,
  leading = 1.6,
  mark,
  inset = 40,
  morph,
  style,
}: {
  code: string;
  lang?: Lang;
  title?: ReactNode;
  tag?: ReactNode;
  /** 24 to 32. */
  size?: number;
  leading?: number;
  mark?: string | (string | undefined)[];
  /** Space at the sides, for code that stands in a column. */
  inset?: number;
  morph?: string;
  style?: CSSProperties;
}) => {
  const lines = highlight(code, lang);
  return (
    <Morph id={morph}>
      <figure className="code" style={{ alignSelf: 'start', ['--inset' as string]: `${inset}px`, ...style }}>
        {(title || tag) && (
          <figcaption>
            <span>{title}</span>
            <span>{tag}</span>
          </figcaption>
        )}
        <pre style={{ fontSize: size, lineHeight: leading }}>
          <code>
            {lines.map((line, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: the lines of a fixed text
              <Fragment key={i}>
                {paint(line, Array.isArray(mark) ? mark : [mark], String(i))}
                {i < lines.length - 1 ? '\n' : ''}
              </Fragment>
            ))}
          </code>
        </pre>
      </figure>
    </Morph>
  );
};

// ── Tables and bars ──────────────────────────────────────────────────────────
/** `cols` are the widths, e.g. ['28%', '20%', 'auto']; `right` lists the columns of figures. */
export const Table = ({ head, cols, right = [], pad = 17, size = 28, children }: { head: ReactNode[]; cols?: string[]; right?: number[]; pad?: number; size?: number; children: ReactNode }) => (
  <table className="table" style={{ fontSize: size, ['--pad' as string]: `${pad}px`, tableLayout: cols ? 'fixed' : 'auto' }}>
    {cols && (
      <colgroup>
        {cols.map((width, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed columns
          <col key={i} style={{ width }} />
        ))}
      </colgroup>
    )}
    <thead>
      <tr>
        {head.map((cell, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed columns
          <th key={i} className={right.includes(i) ? 'n' : ''}>
            {cell}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>{children}</tbody>
  </table>
);
export type BarTone = 'd2' | 'd3' | 'rest' | 'foe' | 'hot';
/** Horizontal bars, one `Bar` a row: what it is, its length, its value. */
export const Bars = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <div className="bars" style={style}>
    {children}
  </div>
);
export const Bar = ({ label, of, value, tone, height = 56 }: { label: ReactNode; /** 0 to 100 */ of: number; value: ReactNode; tone?: BarTone; height?: number }) => (
  <>
    <span>{label}</span>
    <i className={`bar ${tone ?? ''}`} style={{ width: `${of}%`, height }} />
    <b>{value}</b>
  </>
);

// ── Diagrams ─────────────────────────────────────────────────────────────────
export type NodeKind = 'main' | 'now' | 'foe' | 'out';
/** A box of a diagram, placed in pixels in the nearest positioned parent (`.slide-main` is one). */
export const Node = ({ x, y, w, h, kind, morph, children, style }: { x: number; y: number; w: number; h: number; kind?: NodeKind; morph?: string; children: ReactNode; style?: CSSProperties }) => (
  <Morph id={morph}>
    <div className={`node ${kind ?? ''}`} style={{ position: 'absolute', left: x, top: y, width: w, height: h, ...style }}>
      {children}
    </div>
  </Morph>
);
/** A straight 4px line through `points`, in the same pixels as the nodes, with a plain head at its end. */
export const Arrow = ({ points, color = 'var(--ink)', dashed, head = true, width = 4 }: { points: [number, number][]; color?: string; dashed?: boolean; head?: boolean; width?: number }) => {
  const [x2, y2] = points[points.length - 1];
  const [x1, y1] = points[points.length - 2];
  const length = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / length;
  const uy = (y2 - y1) / length;
  const size = 18;
  const base: [number, number] = [x2 - ux * size, y2 - uy * size];
  const line = [...points.slice(0, -1), head ? base : points[points.length - 1]];
  return (
    <svg className="arrow" aria-hidden="true">
      <path d={`M${line.map((p) => p.join(' ')).join(' L')}`} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeLinecap={dashed ? 'butt' : 'round'} strokeDasharray={dashed ? '12 10' : undefined} />
      {head && <path d={`M${x2} ${y2} L${base[0] - uy * 9} ${base[1] + ux * 9} L${base[0] + uy * 9} ${base[1] - ux * 9} Z`} fill={color} />}
    </svg>
  );
};
/** Words placed in a diagram. 24px at the least. */
export const At = ({ x, y, w, align = 'left', size = 24, children, style }: { x: number; y: number; w?: number; align?: 'left' | 'center' | 'right'; size?: number; children: ReactNode; style?: CSSProperties }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, textAlign: align, fontSize: size, lineHeight: 1.35, whiteSpace: w ? undefined : 'nowrap', ...style }}>{children}</div>
);

// ── People and the loop ──────────────────────────────────────────────────────
const STAGE = 148;
const PITCH = (1210 - STAGE) / 5;
const Track = ({ y, people = [] }: { y: number; /** the gaps a person stands in, from 0 */ people?: number[] }) => (
  <>
    {['Read', 'Write', 'Check', 'Merge', 'Deploy', 'Watch'].map((stage, i) => (
      <Fragment key={stage}>
        <Node x={518 + i * PITCH} y={y} w={STAGE} h={80} style={{ padding: 0, alignItems: 'center' }}>
          {stage}
        </Node>
        {i < 5 && !people.includes(i) && <Arrow points={[[518 + i * PITCH + STAGE, y + 40], [518 + (i + 1) * PITCH, y + 40]]} />}
        {i < 5 && people.includes(i) && <Person x={518 + i * PITCH + STAGE + (PITCH - STAGE) / 2} y={y + 40} />}
      </Fragment>
    ))}
  </>
);
const Person = ({ x, y }: { x: number; y: number }) => (
  <svg width={52} height={52} viewBox="0 0 52 52" aria-hidden="true" style={{ position: 'absolute', left: x - 26, top: y - 26 }}>
    <circle cx={26} cy={26} r={26} fill="var(--acc)" />
    <circle cx={26} cy={19} r={7.5} fill="var(--on)" />
    <path d="M11.5 41 C11.5 33 18 29.5 26 29.5 S40.5 33 40.5 41" fill="var(--on)" />
  </svg>
);
const Way = ({ y, name, tag, children }: { y: number; name: string; tag?: ReactNode; children: ReactNode }) => (
  <>
    {y > 0 && <div style={{ position: 'absolute', left: 0, right: 0, top: y - 32, height: 2, background: 'var(--line)' }} />}
    <At x={0} y={y} w={450} size={26}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 10 }}>
        <span className="slide-sub">{name}</span>
        {tag}
      </span>
      {children}
    </At>
  </>
);
/** Where people stand: at every step, at the merge as opentide has it today, or above the loop, which is
    where opentide is going and is never shown as shipped. Fills the main part of a `Slide`; each way is a click. */
export const LoopWays = () => (
  <Steps>
    <Step>
      <Way y={0} name="In the loop">
        A person approves every step. Work moves when they get to it.
      </Way>
      <Track y={28} people={[0, 1, 2, 3, 4]} />
    </Step>
    <Step>
      <Way y={212} name="Today" tag={<Status tone="full">opentide 1.4.1</Status>}>
        Agents write, CI checks and the pipeline deploys. Only the merge waits for a person.
      </Way>
      <Track y={250} people={[2]} />
    </Step>
    <Step>
      <Way y={442} name="Above the loop" tag={<Status>The goal</Status>}>
        You set the limits, and only the exceptions come up to you. This is where opentide is going, end to end.
      </Way>
      <Panel tone="sun" style={{ position: 'absolute', left: 518, top: 442, width: 1210, height: 76, padding: 0 }}>
        <Person x={48} y={38} />
        <At x={94} y={18} size={30}>
          <b>You set the limits</b>
        </At>
      </Panel>
      <Arrow points={[[518 + 2 * PITCH + STAGE / 2, 604], [518 + 2 * PITCH + STAGE / 2, 520]]} dashed />
      <Arrow points={[[518 + 5 * PITCH + STAGE / 2, 604], [518 + 5 * PITCH + STAGE / 2, 520]]} dashed />
      <At x={518 + 2 * PITCH + STAGE / 2 + 24} y={544} size={26}>
        Only the exceptions come up
      </At>
      <Track y={604} />
    </Step>
  </Steps>
);
