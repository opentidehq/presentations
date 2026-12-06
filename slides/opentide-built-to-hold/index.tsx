import {
  type DesignSystem,
  MorphElement,
  type Page,
  type SlideMeta,
  type SlideTransition,
  useIsActivePage,
  useSlidePageNumber,
} from '@open-slide/core';
import { type CSSProperties, type ReactNode, useEffect, useRef } from 'react';
import InterUrl from '@assets/fonts/Inter-Variable-latin.woff2';
import MonoUrl from '@assets/fonts/JetBrainsMono-Variable-latin.woff2';
import logoNormal from '@assets/brand/logo-normal.svg';

// ─────────────────────────────────────────────────────────────────────────────
// opentide · built to hold — how opentide grows at agent speed while defects
// fall: seven layers of defence (safe Rust + data-oriented design, tests and coverage,
// mutation testing, fuzzing, budgets, the nightly, formal proof with Verus).
// Audience: non-technical. Big numbers, one idea per page, real figures only.
// Theme: themes/opentide-coastal.md. Infrastructure (chrome, icons, the ASCII
// tide, motion) is copied from slides/opentide-horizon.
// Brand: white + Pantone Reflex Blue (#001489), Inter + JetBrains Mono.
// Red and green only for a failed or passed result. Navy only in terminals.
// Figures: opentide repository and its CHANGELOG at 69d6a3ae1 (5 Dec 2026),
// the nightly run of 5 Dec 2026, the Verus and fuzzing plans (epics #2587,
// #2710, #2759). Fuzzing shows today's programme and names epic #2759's plan as a plan.
// ─────────────────────────────────────────────────────────────────────────────

export const design: DesignSystem = {
  palette: { bg: '#FFFFFF', text: '#0A0F24', accent: '#001489' },
  fonts: {
    display: "'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
    body: "'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
  },
  typeScale: { hero: 132, body: 30 },
  radius: 16,
};

// ── Tokens ───────────────────────────────────────────────────────────────────
const DISPLAY = 'var(--osd-font-display)';
const SANS = 'var(--osd-font-body)';
const MONO = "'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace";

const BLUE = '#001489'; // Pantone Reflex Blue (hex, for SVG/canvas)
const ACC = 'var(--osd-accent)'; // same blue, tweakable from the Design panel
const INK = 'var(--osd-text)';
const BG = 'var(--osd-bg)';

const C = {
  inkHex: '#0A0F24',
  muted: '#4C5672',
  subtle: '#6B7490',
  dim: '#8A93AA',
  line: 'rgba(0,20,137,0.13)',
  line2: 'rgba(0,20,137,0.26)',
  paper: '#F5F7FC',
  paper2: '#EDF1F9',
  tint: '#E6EBF7',
  blueMid: '#1A3A9E',
  blueSoft: 'rgba(0,20,137,0.06)',
  blueLine: 'rgba(0,20,137,0.38)',
  red: '#C62F3F',
  redSoft: 'rgba(198,47,63,0.07)',
  redLine: 'rgba(198,47,63,0.42)',
  green: '#0F7B4B',
  greenSoft: 'rgba(15,123,75,0.07)',
  greenLine: 'rgba(15,123,75,0.38)',
};

// Deep-tide navy (opentide.org docs tokens) — terminal windows only.
const NV = {
  bg: '#000B1F',
  head: '#001028',
  line: 'rgba(126,200,227,0.16)',
  ink: '#E8F0FF',
  muted: '#B8CCE8',
  subtle: '#8FA8D4',
  dim: '#5B6F94',
  foam: '#7EC8E3',
  ok: '#6EE7A8',
  bad: '#FF9494',
};

// ── Fonts + keyframes (module level, create-or-update, slide-keyed ids) ──────
const FONT_STYLE_ID = 'osd-fonts-opentide-built-to-hold';
const FONT_CSS = `
@font-face{font-family:'Inter';src:url(${InterUrl}) format('woff2');font-weight:100 900;font-style:normal;font-display:block;}
@font-face{font-family:'JetBrains Mono';src:url(${MonoUrl}) format('woff2');font-weight:100 800;font-style:normal;font-display:block;}
`;
const MOTION_STYLE_ID = 'osd-motion-opentide-built-to-hold';
const MOTION_CSS = `
.ot { animation-fill-mode: both; animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1); }
[data-still] .ot { animation: none !important; }
@media (prefers-reduced-motion: reduce) { .ot { animation: none !important; } }
@keyframes ot-rise { from { opacity: 0; transform: translateY(14px); } }
@keyframes ot-fade { from { opacity: 0; } }
@keyframes ot-draw { from { stroke-dashoffset: 1; } }
@keyframes ot-grow { from { transform: scaleX(0); } }
@keyframes ot-pop { from { opacity: 0; transform: scale(0.6); } }
@keyframes ot-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
@keyframes ot-ping { 0% { transform: scale(1); opacity: 0.6; } 80%, 100% { transform: scale(2.6); opacity: 0; } }
.ot-rise { animation-name: ot-rise; animation-duration: 0.7s; }
.ot-fade { animation-name: ot-fade; animation-duration: 0.8s; }
.ot-draw { stroke-dasharray: 1; stroke-dashoffset: 0; animation-name: ot-draw; animation-duration: 1.6s; }
.ot-grow { transform-origin: left center; animation-name: ot-grow; animation-duration: 1.1s; }
.ot-pop { animation-name: ot-pop; animation-duration: 0.45s; }
.ot-caret { animation: ot-blink 1.1s steps(1) infinite; }
.ot-ping { animation: ot-ping 2s cubic-bezier(0, 0, 0.2, 1) infinite; }
[data-still] .ot-caret, [data-still] .ot-ping { animation: none !important; }
@keyframes ot-travel { from { offset-distance: 0%; opacity: 0; } 8% { opacity: 1; } 92% { opacity: 1; } to { offset-distance: 100%; opacity: 0; } }
@keyframes ot-rise-y { from { transform: scaleY(0); } }
@keyframes ot-spin { to { transform: rotate(360deg); } }
@keyframes ot-glow { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } }
.ot-travel { offset-rotate: 0deg; animation: ot-travel 2.8s linear infinite; }
.ot-bar { transform-origin: center bottom; animation-name: ot-rise-y; animation-duration: 0.9s; }
.ot-spin { animation: ot-spin 18s linear infinite; }
.ot-glow { animation: ot-glow 2.4s ease-in-out infinite; }
[data-still] .ot-travel { display: none; }
[data-still] .ot-spin, [data-still] .ot-glow { animation: none !important; }
@media (prefers-reduced-motion: reduce) { .ot-travel { display: none; } .ot-spin, .ot-glow { animation: none !important; } }
@keyframes ot-drop { from { transform: translateY(var(--from)); opacity: 0; } 12% { opacity: 1; } }
.ot-drop { animation-name: ot-drop; animation-duration: 1s; animation-timing-function: cubic-bezier(0.55, 0, 0.9, 0.45); }
@keyframes ot-cell { from { opacity: 0; transform: scale(0.2); } }
.ot-cell { animation-name: ot-cell; animation-duration: 0.45s; }
`;
if (typeof document !== 'undefined') {
  for (const [id, css] of [
    [FONT_STYLE_ID, FONT_CSS],
    [MOTION_STYLE_ID, MOTION_CSS],
  ] as const) {
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('style');
      el.id = id;
      document.head.appendChild(el);
    }
    if (el.textContent !== css) el.textContent = css;
  }
}

// ── Transitions: one DNA (hold the outgoing page, fade the incoming in) ──────
const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';
const MORPH = { duration: 520, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' };

// Sequential by design: the outgoing page leaves completely before the incoming
// page arrives, so two slides are never on screen together. Every page paints
// the same white --osd-bg, so dipping through it never reads as a flash.
// The brand mark (MorphElement "ot-brand") stays pinned across every cut.

// House: lift away with a hair of blur, then rise into focus.
export const transition: SlideTransition = {
  duration: 460,
  throughBackground: true,
  morph: MORPH,
  exit: {
    duration: 150,
    easing: EASE_IN,
    keyframes: [
      { opacity: 1, transform: 'translateY(0)', filter: 'blur(0px)' },
      { opacity: 0, transform: 'translateY(-10px)', filter: 'blur(2px)' },
    ],
  },
  enter: {
    duration: 320,
    delay: 150,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(12px)', filter: 'blur(4px)' },
      { opacity: 1, transform: 'translateY(0)', filter: 'blur(0px)' },
    ],
  },
};

// Tide reveal: cover, chapter dividers and close are unveiled bottom-up, the
// way the water rises.
const tideReveal: SlideTransition = {
  duration: 760,
  throughBackground: true,
  morph: MORPH,
  exit: {
    duration: 160,
    easing: EASE_IN,
    keyframes: [
      { opacity: 1, transform: 'scale(1)' },
      { opacity: 0, transform: 'scale(0.985)' },
    ],
  },
  enter: {
    duration: 600,
    delay: 160,
    easing: EASE_OUT,
    keyframes: [
      { clipPath: 'inset(100% 0 0 0)', transform: 'translateY(10px)' },
      { clipPath: 'inset(0% 0 0 0)', transform: 'translateY(0)' },
    ],
  },
};

// ── Brand mark (Material "tsunami" glyph inside a circle, as on opentide.org) ─
const TSUNAMI =
  'M80-120v-80q38 0 68-14.5t65-40.5q30 25 65.5 39.5T347-201q33 0 69-14t65-40q32 28 66 41t68 13q33 0 64.5-13t69.5-41q39 30 69 42.5t62 12.5v80q-35 0-67.5-9.5T749-157q-32 20-66.5 28.5T615-120q-33 0-67.5-8.5T481-157q-29 19-64 28t-70 9q-34 0-68-9t-66-28q-31 18-64.5 27.5T80-120Zm0-180v-80q0-97 37.5-181T220-707q65-62 152.5-97.5T560-840q33 0 65.5 3.5T684-827q-21 32-32.5 67.5T640-693q0 55 39 94t94 39h107v80H773q-89 0-151-62t-62-151q0-14 2-29.5t6-30.5q-74 18-121 76.5T400-540q0 36 11.5 68.5T444-410q8-5 17-11.5t19-13.5q29 26 67 40t68 14q30 0 67-14.5t67-39.5q32 24 63.5 39.5T880-380v80q-35 0-67.5-9.5T749-337q-32 20-65 28.5t-69 8.5q-36 0-72-10t-62-27q-31 19-65 27.5t-69 9.5q-35 1-69-9t-65-28q-31 18-64.5 27.5T80-300Zm265-81h10q5 0 10-1-22-35-33.5-75T320-540q0-81 37-146.5T460-794v44q-62 16-114.5 48.5t-92 78.5Q214-577 190-520.5T161-400q15-9 26-16t26-19q37 27 67 40.5t65 13.5Zm-75-168Z';

const TideMark = ({ size = 34, bg = BLUE, fg = '#FFFFFF' }: { size?: number; bg?: string; fg?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden style={{ display: 'block', flex: '0 0 auto' }}>
    <circle cx="50" cy="50" r="50" fill={bg} />
    <svg x="11" y="11" width="78" height="78" viewBox="0 -960 960 960">
      <path fill={fg} d={TSUNAMI} />
    </svg>
  </svg>
);

// ── Icons (24-grid line icons, currentColor) ─────────────────────────────────
type IconName =
  | 'threat' | 'objective' | 'rule' | 'signal' | 'agent' | 'lock' | 'package' | 'doc' | 'branch'
  | 'terminal' | 'graph' | 'book' | 'plug' | 'eye' | 'warn' | 'merge' | 'check' | 'x' | 'arrow'
  | 'intel' | 'layers' | 'engine' | 'clock' | 'share' | 'editor' | 'python' | 'spark' | 'flow' | 'link'
  | 'archive' | 'user' | 'search' | 'rocket' | 'globe' | 'server' | 'chart' | 'flask' | 'cpu' | 'radar' | 'gauge' | 'loop';

const ICON_PATHS: Record<IconName, ReactNode> = {
  threat: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 1.6v4M12 18.4v4M1.6 12h4M18.4 12h4" />
    </>
  ),
  objective: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5.2" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" />
      <path d="M12 12l6.6-6.6" />
    </>
  ),
  rule: (
    <>
      <path d="M12 2.5l7.5 3v6.2c0 4.6-3.2 8.3-7.5 9.8-4.3-1.5-7.5-5.2-7.5-9.8V5.5z" />
      <path d="M8.6 12.2l2.4 2.4 4.6-4.8" />
    </>
  ),
  signal: <path d="M2 12h4l2.5-6 4 12 3-8 1.5 2H22" />,
  agent: (
    <>
      <path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z" />
      <path d="M19 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </>
  ),
  package: (
    <>
      <path d="M12 2.8l8.2 4.6v9.2L12 21.2l-8.2-4.6V7.4z" />
      <path d="M3.8 7.4L12 12l8.2-4.6M12 12v9.2" />
    </>
  ),
  doc: (
    <>
      <path d="M6 2.8h8.5L19 7.3v13.9H6z" />
      <path d="M14.5 2.8v4.5H19M9 11.5h7M9 15h7M9 18.5h4.5" />
    </>
  ),
  branch: (
    <>
      <circle cx="6.5" cy="5.5" r="2.2" />
      <circle cx="6.5" cy="18.5" r="2.2" />
      <circle cx="17.5" cy="8.5" r="2.2" />
      <path d="M6.5 7.7v8.6M17.5 10.7c0 3.5-4 3.8-8.8 6" />
    </>
  ),
  terminal: (
    <>
      <rect x="2.8" y="4.5" width="18.4" height="15" rx="2" />
      <path d="M7 9.5l3 2.5-3 2.5M12.5 15h4.5" />
    </>
  ),
  graph: (
    <>
      <circle cx="5.5" cy="6" r="2.3" />
      <circle cx="18.5" cy="6" r="2.3" />
      <circle cx="12" cy="18" r="2.3" />
      <path d="M7.8 6h8.4M6.7 8.1l4.2 7.9M17.3 8.1l-4.2 7.9" />
    </>
  ),
  book: <path d="M4 4.5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 4.5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z" />,
  plug: <path d="M9 2.5v5M15 2.5v5M6.5 7.5h11v3a5.5 5.5 0 0 1-11 0zM12 16v5.5" />,
  eye: (
    <>
      <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  warn: (
    <>
      <path d="M12 3.2L22 20.5H2z" />
      <path d="M12 9.5v5M12 17.3v.4" />
    </>
  ),
  merge: (
    <>
      <circle cx="6" cy="5.5" r="2.2" />
      <circle cx="6" cy="18.5" r="2.2" />
      <circle cx="18" cy="15" r="2.2" />
      <path d="M6 7.7v8.6M6 7.7c0 4.5 5.5 7.3 9.8 7.3" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  x: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  arrow: <path d="M4 12h15M13.5 6.5L19 12l-5.5 5.5" />,
  intel: (
    <>
      <path d="M4.5 18.5a10.5 10.5 0 0 1 0-13M8 15.3a6 6 0 0 1 0-6.6M19.5 18.5a10.5 10.5 0 0 0 0-13M16 15.3a6 6 0 0 0 0-6.6" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 13l9 5 9-5" />
    </>
  ),
  engine: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  share: (
    <>
      <circle cx="18" cy="5.5" r="2.4" />
      <circle cx="6" cy="12" r="2.4" />
      <circle cx="18" cy="18.5" r="2.4" />
      <path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1" />
    </>
  ),
  editor: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="M8.5 9.5L6 12l2.5 2.5M15.5 9.5L18 12l-2.5 2.5M13 8.5l-2 7" />
    </>
  ),
  python: (
    <>
      <path d="M12 3c-4 0-4 1.8-4 3v2.5h4.2V9H6.3C4.5 9 3 10.4 3 13s1.5 4 3.3 4H8v-2.6C8 12.6 9.4 11.5 11 11.5h4.2c1.4 0 2.8-1.1 2.8-2.6V6c0-1.5-1.8-3-6-3z" />
      <path d="M12 21c4 0 4-1.8 4-3v-2.5h-4.2V15h5.9c1.8 0 3.3-1.4 3.3-4s-1.5-4-3.3-4H16" />
    </>
  ),
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />,
  flow: (
    <>
      <rect x="2.5" y="4" width="6" height="6" rx="1.5" />
      <rect x="15.5" y="14" width="6" height="6" rx="1.5" />
      <path d="M8.5 7h4a2 2 0 0 1 2 2v6a2 2 0 0 0 2 2" />
    </>
  ),
  link: <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L12 5.6M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" />,
  archive: (
    <>
      <rect x="3" y="4" width="18" height="4.5" rx="1.2" />
      <path d="M5 8.5v10.5a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5V8.5M10 12.5h4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L21 21" />
    </>
  ),
  rocket: (
    <>
      <path d="M12 2.8c3.6 2.2 5.5 6 5.2 10.6L14.5 16h-5l-2.7-2.6C6.5 8.8 8.4 5 12 2.8z" />
      <circle cx="12" cy="9.5" r="1.8" />
      <path d="M9.5 16l-2 4.5 3-1.5M14.5 16l2 4.5-3-1.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z" />
    </>
  ),
  server: (
    <>
      <rect x="3" y="3.5" width="18" height="7" rx="1.8" />
      <rect x="3" y="13.5" width="18" height="7" rx="1.8" />
      <path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" />
    </>
  ),
  chart: <path d="M3.5 20.5h17M6.5 17v-5M11 17V7M15.5 17v-8M20 17v-3" />,
  flask: (
    <>
      <path d="M9 2.8h6M10 2.8v6.4L4.6 18.6A1.8 1.8 0 0 0 6.2 21.2h11.6a1.8 1.8 0 0 0 1.6-2.6L14 9.2V2.8" />
      <path d="M7.2 14.5h9.6" />
    </>
  ),
  cpu: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" />
      <path d="M9.5 2.5V6M14.5 2.5V6M9.5 18v3.5M14.5 18v3.5M2.5 9.5H6M2.5 14.5H6M18 9.5h3.5M18 14.5h3.5" />
    </>
  ),
  radar: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <path d="M12 12l6.4-6.4" />
      <circle cx="15.5" cy="15" r="1.2" fill="currentColor" />
    </>
  ),
  gauge: (
    <>
      <path d="M3.5 17a8.5 8.5 0 1 1 17 0" />
      <path d="M12 17l4.2-5.2M3.5 17h3M17.5 17h3" />
    </>
  ),
  loop: (
    <>
      <path d="M20 11a8 8 0 0 0-14.6-4.5M4 13a8 8 0 0 0 14.6 4.5" />
      <path d="M5 2.8v4h4M19 21.2v-4h-4" />
    </>
  ),
};

const Icon = ({ name, size = 28, color = 'currentColor', stroke = 1.8, style }: { name: IconName; size?: number; color?: string; stroke?: number; style?: CSSProperties }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    style={{ display: 'block', flex: '0 0 auto', color, ...style }}
  >
    {ICON_PATHS[name]}
  </svg>
);

// ── Chrome: top bar + footer ─────────────────────────────────────────────────
// Layer pages pass chapter={['03', 'name']}: the number picks the filled
// segment of the depth gauge. Any other number ('00', '08') is a plain label.
const LAYERS: { name: string; catches: string }[] = [
  { name: 'Safe Rust', catches: "memory bugs can't compile" },
  { name: 'Tests and coverage', catches: 'code no test ever runs' },
  { name: 'Mutation testing', catches: 'tests that check nothing' },
  { name: 'Fuzzing', catches: 'inputs nobody imagined' },
  { name: 'Budgets', catches: 'code that got slower or heavier' },
  { name: 'Nightly heavy checks', catches: 'slow, deep problems' },
  { name: 'Formal proof', catches: 'every input, by math' },
];
const layerOf = (c: string) => {
  const n = parseInt(c, 10);
  return n >= 1 && n <= LAYERS.length ? n : 0;
};

// Seven segments, one per layer; the current one is filled.
const DepthGauge = ({ n }: { n: number }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
    {LAYERS.map((_, i) => (
      <span key={i} style={{ width: 20, height: 10, borderRadius: 3, boxSizing: 'border-box', background: i + 1 === n ? BLUE : 'transparent', border: `1.5px solid ${i + 1 === n ? BLUE : C.line2}` }} />
    ))}
  </span>
);

const TopBar = ({ chapter }: { chapter?: [string, string] }) => (
  <>
    <MorphElement id="ot-brand">
      <div style={{ position: 'absolute', left: 120, top: 52, display: 'flex', alignItems: 'center', gap: 12, zIndex: 3 }}>
        <TideMark size={34} />
        <span style={{ fontFamily: SANS, fontWeight: 650, fontSize: 25, letterSpacing: '-0.02em', color: ACC }}>opentide</span>
      </div>
    </MorphElement>
    {chapter && (
      <div style={{ position: 'absolute', right: 120, top: 52, height: 34, display: 'flex', alignItems: 'center', gap: 16, fontFamily: MONO, fontSize: 19, zIndex: 3 }}>
        {layerOf(chapter[0]) > 0 && <DepthGauge n={layerOf(chapter[0])} />}
        <span style={{ color: C.muted }}>{chapter[1]}</span>
      </div>
    )}
  </>
);

const Footer = ({ source, onTide }: { source?: string; onTide?: boolean }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <div style={{ position: 'absolute', left: 120, right: 120, bottom: 42, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: MONO, fontSize: 17, color: C.dim, zIndex: 3 }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {source && (
          <>
            <Icon name="link" size={18} color={C.dim} stroke={1.8} />
            {source}
          </>
        )}
      </span>
      <span style={onTide ? { background: '#FFFFFF', padding: '6px 14px', borderRadius: 999, border: `1px solid ${C.line}` } : undefined}>
        <span style={{ color: C.muted }}>{String(current).padStart(2, '0')}</span>
        <span> / {String(total).padStart(2, '0')}</span>
      </span>
    </div>
  );
};

// Root of every page. Inactive instances (thumbnails, overview, print, the
// outgoing snapshot) get data-still so entrance motion renders settled.
const Stage = ({ children, bg = BG }: { children: ReactNode; bg?: string }) => {
  const active = useIsActivePage();
  return (
    <div
      data-still={active ? undefined : ''}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: bg,
        color: INK,
        fontFamily: SANS,
        WebkitFontSmoothing: 'antialiased',
        fontFeatureSettings: "'cv11' on",
      }}
    >
      {children}
    </div>
  );
};

// Standard content page: chrome + a 1680×820 content box (x 120, y 150).
const Frame = ({ chapter, source, children, bg }: { chapter?: [string, string]; source?: string; children: ReactNode; bg?: string }) => (
  <Stage bg={bg}>
    <TopBar chapter={chapter} />
    <div style={{ position: 'absolute', left: 120, top: 150, width: 1680, height: 820, display: 'flex', flexDirection: 'column' }}>{children}</div>
    <Footer source={source} />
  </Stage>
);

// ── Type ─────────────────────────────────────────────────────────────────────
const H = ({ children, size = 64, maxWidth = 1640, style }: { children: ReactNode; size?: number; maxWidth?: number; style?: CSSProperties }) => (
  <h2 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 720, fontSize: size, lineHeight: 1.06, letterSpacing: '-0.035em', color: INK, maxWidth, ...style }}>{children}</h2>
);

const Lead = ({ children, maxWidth = 1360, style }: { children: ReactNode; maxWidth?: number; style?: CSSProperties }) => (
  <p style={{ margin: '22px 0 0', fontSize: 30, lineHeight: 1.45, fontWeight: 420, color: C.muted, maxWidth, letterSpacing: '-0.01em', ...style }}>{children}</p>
);

const A = ({ children }: { children: ReactNode }) => <span style={{ color: ACC }}>{children}</span>;

const M = ({ children, color, size }: { children: ReactNode; color?: string; size?: number }) => (
  <span style={{ fontFamily: MONO, fontSize: size ? size : '0.86em', color, letterSpacing: 0, fontVariantLigatures: 'none', whiteSpace: 'nowrap' }}>{children}</span>
);

const Label = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <div style={{ fontFamily: MONO, fontSize: 20, color: C.muted, letterSpacing: '0.01em', ...style }}>{children}</div>
);

type ChipTone = 'plain' | 'accent' | 'solid' | 'warn' | 'ok' | 'ghost';
const CHIP: Record<ChipTone, CSSProperties> = {
  plain: { color: C.muted, border: `1px solid ${C.line2}`, background: '#FFFFFF' },
  ghost: { color: C.dim, border: `1px dashed ${C.line2}`, background: 'transparent' },
  accent: { color: BLUE, border: `1px solid ${C.blueLine}`, background: '#EEF1FA' },
  solid: { color: '#FFFFFF', border: `1px solid ${BLUE}`, background: BLUE },
  warn: { color: C.red, border: `1px solid ${C.redLine}`, background: '#FCF0F1' },
  ok: { color: C.green, border: `1px solid ${C.greenLine}`, background: '#EEF7F2' },
};
const Chip = ({ children, tone = 'plain', size = 18, style }: { children: ReactNode; tone?: ChipTone; size?: number; style?: CSSProperties }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: MONO, fontSize: size, lineHeight: 1, padding: '7px 13px', borderRadius: 999, whiteSpace: 'nowrap', fontVariantLigatures: 'none', ...CHIP[tone], ...style }}>
    {children}
  </span>
);


// ── Code blocks with a tiny highlighter ──────────────────────────────────────
type Lang = 'yaml' | 'bash' | 'json' | 'python' | 'kql' | 'toml' | 'rust' | 'text';
type Variant = 'paper' | 'navy';
type Tone = { fg: string; key: string; str: string; num: string; kw: string; com: string; punc: string; flag: string; cmd: string; out: string };
const TONE: Record<Variant, Tone> = {
  paper: { fg: '#0A0F24', key: '#001489', str: '#8A4B00', num: '#001489', kw: '#001489', com: '#8A93AA', punc: '#8A93AA', flag: '#1A3A9E', cmd: '#001489', out: '#4C5672' },
  navy: { fg: '#E8F0FF', key: '#7EC8E3', str: '#B9EBCB', num: '#B8CCE8', kw: '#7EC8E3', com: '#5B6F94', punc: '#8FA8D4', flag: '#7EC8E3', cmd: '#FFFFFF', out: '#B8CCE8' },
};
const SURF: Record<Variant, { bg: string; head: string; line: string; title: string; tag: string }> = {
  paper: { bg: C.paper, head: C.paper2, line: C.line, title: C.muted, tag: C.dim },
  navy: { bg: NV.bg, head: NV.head, line: NV.line, title: NV.muted, tag: NV.dim },
};

type CodeMark = { t: string; bg: string; fg: string; border?: string };

const RX: Record<Exclude<Lang, 'text'>, RegExp> = {
  rust: /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(\b(?:fn|let|mut|pub|while|if|else|return|match|enum|struct|use|true|false|requires|ensures|invariant|decreases|forall|exists|proof|spec|open|int|nat)\b)|(==>|&&&|\|\||&&|=>|@)|(\b\d+\b)/g,
  yaml: /(#.*$)|("(?:[^"\\]|\\.)*"|'[^']*')|(\b[a-z_]+::\d+\.\d+\b)|(\b(?:true|false|null)\b)|(\b\d+(?:\.\d+)*\b)|([[\]{},|>])/g,
  bash: /(#.*$)|("(?:[^"\\]|\\.)*"|'[^']*')|((?:^|\s)--?[A-Za-z][\w-]*(?:=\S+)?)|(\|\||&&|\||\\$)|(\b\d+\b)/g,
  json: /("(?:[^"\\]|\\.)*")(?=\s*:)|("(?:[^"\\]|\\.)*")|(\b(?:true|false|null)\b)|(-?\b\d+(?:\.\d+)?\b)|([{}[\],:])/g,
  python: /(#.*$)|("(?:[^"\\]|\\.)*"|'[^']*')|(\b(?:from|import|def|return|for|in|if|else|with|as|print|True|False|None)\b)|(\b[A-Za-z_]\w*(?=\())|(\b\d+\b)/g,
  toml: /(#.*$)|("(?:[^"\\]|\\.)*")|(\b(?:true|false)\b)|(\b\d+\b)|([[\]{},=])/g,
  kql: /(\/\/.*$)|("(?:[^"\\]|\\.)*"|`[^`]*`)|(\b(?:where|project|summarize|extend|let|dynamic|by|count|has|has_any|in~|and|or|not|search|stats|values|NOT|IN|as|take|join|min|max)\b)|(=~|==|!in~|!=)|(\|)|(\b\d+\b)/g,
};
const RX_COLORS: Record<Exclude<Lang, 'text'>, (keyof Tone)[]> = {
  rust: ['com', 'str', 'kw', 'punc', 'num'],
  yaml: ['com', 'str', 'kw', 'kw', 'num', 'punc'],
  bash: ['com', 'str', 'flag', 'punc', 'num'],
  json: ['key', 'str', 'kw', 'num', 'punc'],
  python: ['com', 'str', 'kw', 'key', 'num'],
  kql: ['com', 'str', 'kw', 'punc', 'punc', 'num'],
  toml: ['com', 'str', 'kw', 'num', 'punc'],
};

// Rust (and Verus): a restrained palette. Blues for keywords and types, muted ink for
// identifiers, dim comments, one warm accent for strings and numbers. No red or green.
const RUST_RX = new RegExp(
  [
    /(\/\/.*$)/.source, // 1 comment
    /("(?:[^"\\]|\\.)*")/.source, // 2 string
    /('[a-z_]\w*\b(?!'))/.source, // 3 lifetime
    /(\b[a-z_]\w*!(?=[([{]))/.source, // 4 macro
    /(\b(?:fn|let|mut|pub|if|else|match|while|for|loop|in|as|return|break|continue|struct|enum|impl|trait|type|use|mod|const|static|where|ref|move|dyn|unsafe|self|true|false|requires|ensures|invariant|decreases|forall|exists|spec|proof|open|closed|ghost|tracked|verus|by)\b)/.source, // 5 keyword
    /(\b(?:u8|u16|u32|u64|u128|usize|i8|i16|i32|i64|i128|isize|f32|f64|bool|char|str|int|nat|Self)\b|\b[A-Z][A-Za-z0-9_]*\b)/.source, // 6 type
    /(\b[a-z_]\w*(?=\s*(?:::<[^>]*>)?\())/.source, // 7 function or method call
    /(\b\d[\d_]*\b)/.source, // 8 number
    /(==>|&&&|\|\||&&|=>|->|==|!=|<=|>=|@|&)/.source, // 9 operator
  ].join('|'),
  'g',
);
const RUST_PAL: Record<Variant, string[]> = {
  // comment, string, lifetime, macro, keyword, type, function, number, operator
  paper: ['#8A93AA', '#9A5200', '#2F6FD6', '#2A3F9C', '#001489', '#1F6FB5', '#2A3F9C', '#B05A00', '#6B7592'],
  navy: ['#5B6F94', '#F0C987', '#8FB4F0', '#A9C4F5', '#7EC8E3', '#9CC3F2', '#C8D9F7', '#F0C987', '#8FA8D4'],
};
function tokenizeRust(text: string, tone: Tone, base: string, keyBase: string): ReactNode[] {
  const pal = RUST_PAL[tone === TONE.navy ? 'navy' : 'paper'];
  const rx = new RegExp(RUST_RX.source, 'g');
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = rx.exec(text)) !== null) {
    if (m[0] === '') {
      rx.lastIndex++;
      continue;
    }
    if (m.index > last) out.push(<span key={`${keyBase}-p${i++}`} style={{ color: base }}>{text.slice(last, m.index)}</span>);
    const g = m.slice(1).findIndex((v) => v !== undefined);
    out.push(<span key={`${keyBase}-t${i++}`} style={{ color: pal[g], fontWeight: g === 4 ? 600 : undefined }}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(<span key={`${keyBase}-e${i++}`} style={{ color: base }}>{text.slice(last)}</span>);
  return out;
}

function tokenize(text: string, lang: Lang, tone: Tone, base: string, keyBase: string): ReactNode[] {
  if (lang === 'text' || !text) return text ? [<span key={keyBase} style={{ color: base }}>{text}</span>] : [];
  if (lang === 'rust') return tokenizeRust(text, tone, base, keyBase);
  const rx = new RegExp(RX[lang].source, 'g');
  const colors = RX_COLORS[lang];
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = rx.exec(text)) !== null) {
    if (m[0] === '') {
      rx.lastIndex++;
      continue;
    }
    if (m.index > last) out.push(<span key={`${keyBase}-p${i++}`} style={{ color: base }}>{text.slice(last, m.index)}</span>);
    const g = m.slice(1).findIndex((v) => v !== undefined);
    out.push(<span key={`${keyBase}-t${i++}`} style={{ color: tone[colors[g] ?? 'fg'] }}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(<span key={`${keyBase}-e${i++}`} style={{ color: base }}>{text.slice(last)}</span>);
  return out;
}

function withMarks(text: string, lang: Lang, tone: Tone, base: string, marks: CodeMark[] | undefined, keyBase: string): ReactNode[] {
  if (!marks?.length) return tokenize(text, lang, tone, base, keyBase);
  const out: ReactNode[] = [];
  let rest = text;
  let n = 0;
  while (rest.length) {
    let hit: { i: number; mk: CodeMark } | null = null;
    for (const mk of marks) {
      const i = rest.indexOf(mk.t);
      if (i >= 0 && (!hit || i < hit.i)) hit = { i, mk };
    }
    if (!hit) {
      out.push(...tokenize(rest, lang, tone, base, `${keyBase}-r${n++}`));
      break;
    }
    if (hit.i > 0) out.push(...tokenize(rest.slice(0, hit.i), lang, tone, base, `${keyBase}-r${n++}`));
    out.push(
      <span key={`${keyBase}-m${n++}`} style={{ background: hit.mk.bg, color: hit.mk.fg, border: hit.mk.border, borderRadius: 5, padding: '1px 5px', margin: '0 -1px' }}>
        {hit.mk.t}
      </span>,
    );
    rest = rest.slice(hit.i + hit.mk.t.length);
  }
  return out;
}

function renderLine(line: string, lang: Lang, tone: Tone, marks: CodeMark[] | undefined, k: string): ReactNode[] {
  if (lang === 'yaml') {
    const m = line.match(/^(\s*(?:-\s+)?)([A-Za-z_&][\w&.-]*)(:)(\s.*|$)/);
    if (m) {
      return [
        <span key={`${k}-i`} style={{ color: tone.punc }}>{m[1]}</span>,
        <span key={`${k}-k`} style={{ color: tone.key }}>{m[2]}</span>,
        <span key={`${k}-c`} style={{ color: tone.punc }}>{m[3]}</span>,
        ...withMarks(m[4], lang, tone, tone.fg, marks, `${k}-v`),
      ];
    }
  }
  if (lang === 'toml') {
    const sec = line.match(/^(\s*\[\[?)([^\]]+)(\]\]?\s*)$/);
    if (sec) {
      return [
        <span key={`${k}-a`} style={{ color: tone.punc }}>{sec[1]}</span>,
        <span key={`${k}-n`} style={{ color: tone.key, fontWeight: 600 }}>{sec[2]}</span>,
        <span key={`${k}-b`} style={{ color: tone.punc }}>{sec[3]}</span>,
      ];
    }
    const kv = line.match(/^(\s*)([\w".-]+)(\s*=\s*)(.*)$/);
    if (kv) {
      return [
        <span key={`${k}-i`}>{kv[1]}</span>,
        <span key={`${k}-k`} style={{ color: tone.key }}>{kv[2]}</span>,
        <span key={`${k}-e`} style={{ color: tone.punc }}>{kv[3]}</span>,
        ...withMarks(kv[4], lang, tone, tone.fg, marks, `${k}-v`),
      ];
    }
  }
  if (lang === 'bash') {
    const p = line.match(/^(\$ )(\S+)(.*)$/);
    if (p) {
      return [
        <span key={`${k}-p`} style={{ color: tone.com }}>{p[1]}</span>,
        <span key={`${k}-c`} style={{ color: tone.cmd, fontWeight: 600 }}>{p[2]}</span>,
        ...withMarks(p[3], lang, tone, tone.fg, marks, `${k}-r`),
      ];
    }
    return withMarks(line, line.trimStart().startsWith('#') ? 'bash' : 'text', tone, tone.out, marks, k);
  }
  return withMarks(line, lang, tone, tone.fg, marks, k);
}

const Code = ({
  code,
  lang = 'text',
  title,
  tag,
  variant = 'paper',
  size = 22,
  lh = 1.55,
  marks,
  style,
  bodyStyle,
}: {
  code: string;
  lang?: Lang;
  title?: ReactNode;
  tag?: string;
  variant?: Variant;
  size?: number;
  lh?: number;
  marks?: CodeMark[];
  style?: CSSProperties;
  bodyStyle?: CSSProperties;
}) => {
  const tone = TONE[variant];
  const s = SURF[variant];
  const lines = code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
  return (
    <div style={{ background: s.bg, border: `1px solid ${s.line}`, borderRadius: 14, display: 'flex', flexDirection: 'column', ...style }}>
      {(title || tag) && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '11px 18px', background: s.head, borderBottom: `1px solid ${s.line}`, borderRadius: '14px 14px 0 0', fontFamily: MONO, fontSize: 16, color: s.tag }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 10, color: s.title }}>{title}</span>
          {tag && <span>{tag}</span>}
        </div>
      )}
      <div style={{ padding: '16px 20px', fontFamily: MONO, fontSize: size, lineHeight: lh, whiteSpace: 'pre', color: tone.fg, letterSpacing: 0, fontVariantLigatures: 'none', ...bodyStyle }}>
        {lines.map((l, i) => (
          <div key={i} style={{ minHeight: `${lh}em` }}>
            {renderLine(l, lang, tone, marks, `l${i}`)}
          </div>
        ))}
      </div>
    </div>
  );
};

// ── The ASCII tide: FLIP fluid (after Matthias Müller / Ten Minute Physics) ──
// Ported from opentide.org's hero. Glyphs are detection content; the fluid only
// decides which of them are lit. Live on the active page only; every other
// instance (thumbnails, overview, presenter preview, PDF) paints a still frame
// of the same water shape, so activation is continuous.
const CELL_FLUID = 0;
const CELL_AIR = 1;
const CELL_SOLID = 2;
const clampN = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

class FlipFluid {
  density = 1000;
  fNumX: number;
  fNumY: number;
  h: number;
  fInvSpacing: number;
  fNumCells: number;
  u: Float32Array;
  v: Float32Array;
  du: Float32Array;
  dv: Float32Array;
  prevU: Float32Array;
  prevV: Float32Array;
  p: Float32Array;
  s: Float32Array;
  cellType: Int32Array;
  particleDensity: Float32Array;
  particleRestDensity = 0;
  maxParticles: number;
  numParticles = 0;
  particlePos: Float32Array;
  particleVel: Float32Array;
  particleRadius: number;
  pInvSpacing: number;
  pNumX: number;
  pNumY: number;
  pNumCells: number;
  numCellParticles: Int32Array;
  firstCellParticle: Int32Array;
  cellParticleIds: Int32Array;

  constructor(
    public tankWidth: number,
    public tankHeight: number,
    spacing: number,
    maxParticles: number,
  ) {
    this.fNumX = Math.floor(tankWidth / spacing) + 1;
    this.fNumY = Math.floor(tankHeight / spacing) + 1;
    this.h = Math.max(tankWidth / this.fNumX, tankHeight / this.fNumY);
    this.fInvSpacing = 1 / this.h;
    this.fNumCells = this.fNumX * this.fNumY;
    this.u = new Float32Array(this.fNumCells);
    this.v = new Float32Array(this.fNumCells);
    this.du = new Float32Array(this.fNumCells);
    this.dv = new Float32Array(this.fNumCells);
    this.prevU = new Float32Array(this.fNumCells);
    this.prevV = new Float32Array(this.fNumCells);
    this.p = new Float32Array(this.fNumCells);
    this.s = new Float32Array(this.fNumCells);
    this.cellType = new Int32Array(this.fNumCells);
    this.particleDensity = new Float32Array(this.fNumCells);
    this.maxParticles = maxParticles;
    this.particlePos = new Float32Array(2 * maxParticles);
    this.particleVel = new Float32Array(2 * maxParticles);
    this.particleRadius = 0.3 * spacing;
    this.pInvSpacing = 1 / (2.2 * this.particleRadius);
    this.pNumX = Math.floor(tankWidth * this.pInvSpacing) + 1;
    this.pNumY = Math.floor(tankHeight * this.pInvSpacing) + 1;
    this.pNumCells = this.pNumX * this.pNumY;
    this.numCellParticles = new Int32Array(this.pNumCells);
    this.firstCellParticle = new Int32Array(this.pNumCells + 1);
    this.cellParticleIds = new Int32Array(maxParticles);
    const n = this.fNumY;
    for (let i = 0; i < this.fNumX; i++) {
      for (let j = 0; j < this.fNumY; j++) {
        this.s[i * n + j] = i === 0 || i === this.fNumX - 1 || j === 0 ? 0 : 1;
      }
    }
  }

  /** Hex-pack particles under a surface profile (normalised x → normalised height). */
  fillBelow(surf: (nx: number) => number) {
    const h = this.h;
    const r = this.particleRadius;
    const dx = 2 * r;
    const dy = (Math.sqrt(3) / 2) * dx;
    const numX = Math.max(1, Math.floor((this.tankWidth - 2 * h - 2 * r) / dx));
    let p = 0;
    let count = 0;
    for (let i = 0; i < numX && count < this.maxParticles; i++) {
      for (let j = 0; count < this.maxParticles; j++) {
        const x = h + r + dx * i + (j % 2 === 0 ? 0 : r);
        const y = h + r + dy * j;
        const top = Math.min(this.tankHeight - 2 * h, surf(x / this.tankWidth) * this.tankHeight);
        if (y > top) break;
        this.particlePos[p++] = x;
        this.particlePos[p++] = y;
        count++;
      }
    }
    this.numParticles = count;
    this.particleRestDensity = 0;
  }

  integrateParticles(dt: number, gravity: number) {
    for (let i = 0; i < this.numParticles; i++) {
      this.particleVel[2 * i + 1] += dt * gravity;
      this.particlePos[2 * i] += this.particleVel[2 * i] * dt;
      this.particlePos[2 * i + 1] += this.particleVel[2 * i + 1] * dt;
    }
  }

  pushParticlesApart(numIters: number) {
    this.numCellParticles.fill(0);
    for (let i = 0; i < this.numParticles; i++) {
      const xi = clampN(Math.floor(this.particlePos[2 * i] * this.pInvSpacing), 0, this.pNumX - 1);
      const yi = clampN(Math.floor(this.particlePos[2 * i + 1] * this.pInvSpacing), 0, this.pNumY - 1);
      this.numCellParticles[xi * this.pNumY + yi]++;
    }
    let first = 0;
    for (let i = 0; i < this.pNumCells; i++) {
      first += this.numCellParticles[i];
      this.firstCellParticle[i] = first;
    }
    this.firstCellParticle[this.pNumCells] = first;
    for (let i = 0; i < this.numParticles; i++) {
      const xi = clampN(Math.floor(this.particlePos[2 * i] * this.pInvSpacing), 0, this.pNumX - 1);
      const yi = clampN(Math.floor(this.particlePos[2 * i + 1] * this.pInvSpacing), 0, this.pNumY - 1);
      const cellNr = xi * this.pNumY + yi;
      this.firstCellParticle[cellNr]--;
      this.cellParticleIds[this.firstCellParticle[cellNr]] = i;
    }
    const minDist = 2 * this.particleRadius;
    const minDist2 = minDist * minDist;
    for (let iter = 0; iter < numIters; iter++) {
      for (let i = 0; i < this.numParticles; i++) {
        const px = this.particlePos[2 * i];
        const py = this.particlePos[2 * i + 1];
        const pxi = Math.floor(px * this.pInvSpacing);
        const pyi = Math.floor(py * this.pInvSpacing);
        const x0 = Math.max(pxi - 1, 0);
        const y0 = Math.max(pyi - 1, 0);
        const x1 = Math.min(pxi + 1, this.pNumX - 1);
        const y1 = Math.min(pyi + 1, this.pNumY - 1);
        for (let xi = x0; xi <= x1; xi++) {
          for (let yi = y0; yi <= y1; yi++) {
            const cellNr = xi * this.pNumY + yi;
            const firstId = this.firstCellParticle[cellNr];
            const lastId = this.firstCellParticle[cellNr + 1];
            for (let j = firstId; j < lastId; j++) {
              const id = this.cellParticleIds[j];
              if (id === i) continue;
              const dx = this.particlePos[2 * id] - px;
              const dy = this.particlePos[2 * id + 1] - py;
              const d2 = dx * dx + dy * dy;
              if (d2 > minDist2 || d2 === 0) continue;
              const d = Math.sqrt(d2);
              const s = (0.5 * (minDist - d)) / d;
              this.particlePos[2 * i] -= dx * s;
              this.particlePos[2 * i + 1] -= dy * s;
              this.particlePos[2 * id] += dx * s;
              this.particlePos[2 * id + 1] += dy * s;
            }
          }
        }
      }
    }
  }

  handleParticleCollisions(ox: number, oy: number, orad: number, ovx: number, ovy: number) {
    const h = this.h;
    const r = this.particleRadius;
    const minDist = orad + r;
    const minDist2 = minDist * minDist;
    const minX = h + r;
    const maxX = (this.fNumX - 1) * h - r;
    const minY = h + r;
    const maxY = (this.fNumY - 1) * h - r;
    for (let i = 0; i < this.numParticles; i++) {
      let x = this.particlePos[2 * i];
      let y = this.particlePos[2 * i + 1];
      const dx = x - ox;
      const dy = y - oy;
      if (orad > 0 && dx * dx + dy * dy < minDist2) {
        this.particleVel[2 * i] = ovx;
        this.particleVel[2 * i + 1] = ovy;
      }
      if (x < minX) {
        x = minX;
        this.particleVel[2 * i] = 0;
      }
      if (x > maxX) {
        x = maxX;
        this.particleVel[2 * i] = 0;
      }
      if (y < minY) {
        y = minY;
        this.particleVel[2 * i + 1] = 0;
      }
      if (y > maxY) {
        y = maxY;
        this.particleVel[2 * i + 1] = 0;
      }
      this.particlePos[2 * i] = x;
      this.particlePos[2 * i + 1] = y;
    }
  }

  updateParticleDensity() {
    const n = this.fNumY;
    const h = this.h;
    const h1 = this.fInvSpacing;
    const h2 = 0.5 * h;
    const d = this.particleDensity;
    d.fill(0);
    for (let i = 0; i < this.numParticles; i++) {
      const x = clampN(this.particlePos[2 * i], h, (this.fNumX - 1) * h);
      const y = clampN(this.particlePos[2 * i + 1], h, (this.fNumY - 1) * h);
      const x0 = Math.floor((x - h2) * h1);
      const tx = (x - h2 - x0 * h) * h1;
      const x1 = Math.min(x0 + 1, this.fNumX - 2);
      const y0 = Math.floor((y - h2) * h1);
      const ty = (y - h2 - y0 * h) * h1;
      const y1 = Math.min(y0 + 1, this.fNumY - 2);
      const sx = 1 - tx;
      const sy = 1 - ty;
      if (x0 < this.fNumX && y0 < this.fNumY) d[x0 * n + y0] += sx * sy;
      if (x1 < this.fNumX && y0 < this.fNumY) d[x1 * n + y0] += tx * sy;
      if (x1 < this.fNumX && y1 < this.fNumY) d[x1 * n + y1] += tx * ty;
      if (x0 < this.fNumX && y1 < this.fNumY) d[x0 * n + y1] += sx * ty;
    }
    if (this.particleRestDensity === 0) {
      let sum = 0;
      let cells = 0;
      for (let i = 0; i < this.fNumCells; i++) {
        if (this.cellType[i] === CELL_FLUID) {
          sum += d[i];
          cells++;
        }
      }
      if (cells > 0) this.particleRestDensity = sum / cells;
    }
  }

  transferVelocities(toGrid: boolean, flipRatio = 0.3) {
    const n = this.fNumY;
    const h = this.h;
    const h1 = this.fInvSpacing;
    const h2 = 0.5 * h;
    if (toGrid) {
      this.prevU.set(this.u);
      this.prevV.set(this.v);
      this.du.fill(0);
      this.dv.fill(0);
      this.u.fill(0);
      this.v.fill(0);
      for (let i = 0; i < this.fNumCells; i++) this.cellType[i] = this.s[i] === 0 ? CELL_SOLID : CELL_AIR;
      for (let i = 0; i < this.numParticles; i++) {
        const xi = clampN(Math.floor(this.particlePos[2 * i] * h1), 0, this.fNumX - 1);
        const yi = clampN(Math.floor(this.particlePos[2 * i + 1] * h1), 0, this.fNumY - 1);
        const cellNr = xi * n + yi;
        if (this.cellType[cellNr] === CELL_AIR) this.cellType[cellNr] = CELL_FLUID;
      }
    }
    for (let component = 0; component < 2; component++) {
      const dx = component === 0 ? 0 : h2;
      const dy = component === 0 ? h2 : 0;
      const f = component === 0 ? this.u : this.v;
      const prevF = component === 0 ? this.prevU : this.prevV;
      const d = component === 0 ? this.du : this.dv;
      for (let i = 0; i < this.numParticles; i++) {
        const x = clampN(this.particlePos[2 * i], h, (this.fNumX - 1) * h);
        const y = clampN(this.particlePos[2 * i + 1], h, (this.fNumY - 1) * h);
        const x0 = Math.min(Math.floor((x - dx) * h1), this.fNumX - 2);
        const tx = (x - dx - x0 * h) * h1;
        const x1 = Math.min(x0 + 1, this.fNumX - 2);
        const y0 = Math.min(Math.floor((y - dy) * h1), this.fNumY - 2);
        const ty = (y - dy - y0 * h) * h1;
        const y1 = Math.min(y0 + 1, this.fNumY - 2);
        const sx = 1 - tx;
        const sy = 1 - ty;
        const d0 = sx * sy;
        const d1 = tx * sy;
        const d2 = tx * ty;
        const d3 = sx * ty;
        const nr0 = x0 * n + y0;
        const nr1 = x1 * n + y0;
        const nr2 = x1 * n + y1;
        const nr3 = x0 * n + y1;
        if (toGrid) {
          const pv = this.particleVel[2 * i + component];
          f[nr0] += pv * d0;
          d[nr0] += d0;
          f[nr1] += pv * d1;
          d[nr1] += d1;
          f[nr2] += pv * d2;
          d[nr2] += d2;
          f[nr3] += pv * d3;
          d[nr3] += d3;
        } else {
          const offset = component === 0 ? n : 1;
          const valid0 = this.cellType[nr0] !== CELL_AIR || this.cellType[nr0 - offset] !== CELL_AIR ? 1 : 0;
          const valid1 = this.cellType[nr1] !== CELL_AIR || this.cellType[nr1 - offset] !== CELL_AIR ? 1 : 0;
          const valid2 = this.cellType[nr2] !== CELL_AIR || this.cellType[nr2 - offset] !== CELL_AIR ? 1 : 0;
          const valid3 = this.cellType[nr3] !== CELL_AIR || this.cellType[nr3 - offset] !== CELL_AIR ? 1 : 0;
          const wsum = valid0 * d0 + valid1 * d1 + valid2 * d2 + valid3 * d3;
          if (wsum > 0) {
            const v = this.particleVel[2 * i + component];
            const picV = (valid0 * d0 * f[nr0] + valid1 * d1 * f[nr1] + valid2 * d2 * f[nr2] + valid3 * d3 * f[nr3]) / wsum;
            const corr =
              (valid0 * d0 * (f[nr0] - prevF[nr0]) +
                valid1 * d1 * (f[nr1] - prevF[nr1]) +
                valid2 * d2 * (f[nr2] - prevF[nr2]) +
                valid3 * d3 * (f[nr3] - prevF[nr3])) /
              wsum;
            this.particleVel[2 * i + component] = (1 - flipRatio) * picV + flipRatio * (v + corr);
          }
        }
      }
      if (toGrid) {
        for (let i = 0; i < f.length; i++) if (d[i] > 0) f[i] /= d[i];
        for (let i = 0; i < this.fNumX; i++) {
          for (let j = 0; j < this.fNumY; j++) {
            const solid = this.cellType[i * n + j] === CELL_SOLID;
            if (solid || (i > 0 && this.cellType[(i - 1) * n + j] === CELL_SOLID)) this.u[i * n + j] = this.prevU[i * n + j];
            if (solid || (j > 0 && this.cellType[i * n + j - 1] === CELL_SOLID)) this.v[i * n + j] = this.prevV[i * n + j];
          }
        }
      }
    }
  }

  solveIncompressibility(numIters: number, dt: number, overRelaxation: number) {
    this.p.fill(0);
    this.prevU.set(this.u);
    this.prevV.set(this.v);
    const n = this.fNumY;
    const cp = (this.density * this.h) / dt;
    for (let iter = 0; iter < numIters; iter++) {
      for (let i = 1; i < this.fNumX - 1; i++) {
        for (let j = 1; j < this.fNumY - 1; j++) {
          if (this.cellType[i * n + j] !== CELL_FLUID) continue;
          const center = i * n + j;
          const left = (i - 1) * n + j;
          const right = (i + 1) * n + j;
          const bottom = i * n + j - 1;
          const top = i * n + j + 1;
          const sx0 = this.s[left];
          const sx1 = this.s[right];
          const sy0 = this.s[bottom];
          const sy1 = this.s[top];
          const s = sx0 + sx1 + sy0 + sy1;
          if (s === 0) continue;
          let div = this.u[right] - this.u[center] + this.v[top] - this.v[center];
          if (this.particleRestDensity > 0) {
            const compression = this.particleDensity[center] - this.particleRestDensity;
            if (compression > 0) div -= compression;
          }
          const p = (-div / s) * overRelaxation;
          this.p[center] += cp * p;
          this.u[center] -= sx0 * p;
          this.u[right] += sx1 * p;
          this.v[center] -= sy0 * p;
          this.v[top] += sy1 * p;
        }
      }
    }
  }

  simulate(dt: number, gravity: number, flipRatio: number, pIters: number, sepIters: number, overRelax: number, ox: number, oy: number, orad: number, ovx: number, ovy: number) {
    this.integrateParticles(dt, gravity);
    this.pushParticlesApart(sepIters);
    this.handleParticleCollisions(ox, oy, orad, ovx, ovy);
    this.transferVelocities(true);
    this.updateParticleDensity();
    this.solveIncompressibility(pIters, dt, overRelax);
    this.transferVelocities(false, flipRatio);
  }

  /** Relative density at normalised coords (0..1, y up), 0..1. */
  sampleDensity01(nx: number, ny: number): number {
    const h1 = this.fInvSpacing;
    const xi = clampN(Math.floor(clampN(nx, 0, 1) * this.tankWidth * h1), 0, this.fNumX - 1);
    const yi = clampN(Math.floor(clampN(ny, 0, 1) * this.tankHeight * h1), 0, this.fNumY - 1);
    const dens = this.particleDensity[xi * this.fNumY + yi];
    if (this.particleRestDensity <= 0) return dens > 0 ? 1 : 0;
    return clampN(dens / this.particleRestDensity, 0, 2) / 2;
  }
}

const fract = (x: number) => x - Math.floor(x);
const hash2 = (x: number, y: number, s: number) => fract(Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453);

/** Deterministic tide profile shared by the still frame and the live start. */
const tideSurface = (fill: number, seed: number) => {
  const a = seed * Math.PI * 2;
  return (x: number) =>
    fill +
    0.034 * Math.sin(Math.PI * 2 * x * 1.15 + a) +
    0.019 * Math.sin(Math.PI * 2 * x * 2.6 + a * 1.9 + 1.3) +
    0.009 * Math.sin(Math.PI * 2 * x * 6.2 + a * 0.7 + 2.1);
};

const stillDensity = (fill: number, seed: number) => {
  const surf = tideSurface(fill, seed);
  return (nx: number, ny: number) => {
    const s = surf(nx);
    if (ny > s) {
      const d = ny - s;
      if (d < 0.05) {
        const crest = clampN((s - fill) / 0.045, 0, 1);
        const r = hash2(Math.floor(nx * 160), Math.floor(ny * 90), seed);
        if (r < 0.22 * crest * (1 - d / 0.05)) return 0.1 + 0.25 * r;
      }
      return 0;
    }
    const depth = s - ny;
    const edge = clampN(depth / 0.03, 0, 1);
    const n = hash2(Math.floor(nx * 213), Math.floor(ny * 57), seed + 3);
    return 0.22 + 0.26 * edge + 0.1 * n;
  };
};

type Rgb = { r: number; g: number; b: number };
const hexRgb = (hex: string): Rgb => ({ r: parseInt(hex.slice(1, 3), 16), g: parseInt(hex.slice(3, 5), 16), b: parseInt(hex.slice(5, 7), 16) });

const BUCKETS = 16;
// Glyph grid uses true monospace cells (advance 0.6em, line 1.28em) so the
// water reads as lines of real query text rather than spaced-out letters.
function paintTide(
  ctx: CanvasRenderingContext2D,
  W: number,
  Hh: number,
  font: number,
  text: string,
  density: (nx: number, ny: number) => number,
  ink: Rgb,
  bg: string,
  maskTop: number | undefined,
) {
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, Hh);
  const cw = font * 0.6;
  const ch = font * 1.28;
  const cols = Math.ceil(W / cw);
  const rows = Math.ceil(Hh / ch);
  const len = text.length;
  const buckets: number[][] = Array.from({ length: BUCKETS }, () => []);
  for (let row = 0; row < rows; row++) {
    const ny = 1 - (row + 0.5) / rows;
    const fade = maskTop === undefined ? 1 : clampN(1 - (ny - maskTop) / 0.05, 0, 1);
    if (fade <= 0) continue;
    const rowStart = row * (cols + 7);
    for (let col = 0; col < cols; col++) {
      const dens = density((col + 0.5) / cols, ny);
      if (dens < 0.05) continue;
      const k = (rowStart + col) % len;
      if (text.charCodeAt(k) === 32) continue;
      const v = Math.min(1, dens * 1.5);
      const a = (0.2 + v * 0.8) * fade;
      if (a < 0.05) continue;
      buckets[Math.min(BUCKETS - 1, Math.floor(a * BUCKETS))].push(col, row, k);
    }
  }
  ctx.font = `500 ${font}px 'JetBrains Mono', ui-monospace, Menlo, monospace`;
  ctx.textBaseline = 'top';
  const dy = (ch - font) / 2;
  for (let b = 0; b < BUCKETS; b++) {
    const list = buckets[b];
    if (!list.length) continue;
    ctx.fillStyle = `rgba(${ink.r},${ink.g},${ink.b},${((b + 0.5) / BUCKETS).toFixed(3)})`;
    for (let i = 0; i < list.length; i += 3) ctx.fillText(text[list[i + 2]], list[i] * cw, list[i + 1] * ch + dy);
  }
}

const GRID_RES = 52;

const TideCanvas = ({
  text,
  fill,
  seed = 0.2,
  maskTop,
  font = 15,
  width = 1920,
  height = 1080,
  ink = BLUE,
  bg = '#FFFFFF',
}: {
  text: string;
  fill: number;
  seed?: number;
  maskTop?: number;
  font?: number;
  width?: number;
  height?: number;
  ink?: string;
  bg?: string;
}) => {
  const cell = font;
  const ref = useRef<HTMLCanvasElement>(null);
  const active = useIsActivePage();
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    const rgb = hexRgb(ink);
    const reduced = typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let disposed = false;
    let raf = 0;

    const fit = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const ratio = r.width > 0 ? clampN((r.width * dpr) / width, 0.3, 2) : 1;
      const bw = Math.round(width * ratio);
      const bh = Math.round(height * ratio);
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const fontReady: Promise<unknown> =
      typeof document !== 'undefined' && document.fonts?.load
        ? document.fonts.load(`500 ${cell}px 'JetBrains Mono'`).catch(() => undefined)
        : Promise.resolve();

    if (!active || reduced) {
      const still = stillDensity(fill, seed);
      const draw = () => {
        if (disposed) return;
        fit();
        paintTide(ctx, width, height, cell, text, still, rgb, bg, maskTop);
        canvas.setAttribute('data-drawn', '1');
      };
      draw();
      fontReady.then(draw);
      window.addEventListener('resize', draw);
      return () => {
        disposed = true;
        window.removeEventListener('resize', draw);
      };
    }

    // Live: start from the exact still profile, then let gravity and a slow
    // autonomous swell move it. The pointer can stir the water.
    const tankH = 1;
    const tankW = width / height;
    const spacing = tankH / GRID_RES;
    const r = 0.3 * spacing;
    const cap = Math.ceil((tankW / (2 * r)) * ((fill + 0.08) / ((Math.sqrt(3) / 2) * 2 * r))) + 64;
    const fluid = new FlipFluid(tankW, tankH, spacing, Math.min(14000, cap));
    fluid.fillBelow(tideSurface(fill, seed));
    const density = (nx: number, ny: number) => fluid.sampleDensity01(nx, ny);
    const mouse = { x: 0, y: 0, vx: 0, vy: 0, on: false, last: 0, lx: 0, ly: 0 };
    let t = seed * 10;
    const step = () => {
      const dt = (1 / 60) * 0.9;
      t += dt;
      let ox = 0;
      let oy = 0;
      let ovx = 0;
      let ovy = 0;
      let orad = 0;
      if (mouse.on) {
        ox = mouse.x;
        oy = mouse.y;
        orad = 0.16;
        ovx = clampN(mouse.vx, -40, 40) * 0.9;
        ovy = clampN(mouse.vy, -40, 40) * 0.9;
      } else if (performance.now() - mouse.last > 1200) {
        ox = tankW * (0.5 + 0.34 * Math.sin(t * 0.55));
        oy = tankH * (fill + 0.05 + 0.03 * Math.sin(t * 1.3));
        orad = 0.12;
        ovx = Math.cos(t * 0.55) * 11;
        ovy = Math.sin(t * 1.6) * 4;
      }
      fluid.simulate(dt, -25, 0.3, 30, 3, 1.5, ox, oy, orad, ovx, ovy);
    };
    const frame = () => {
      if (disposed) return;
      step();
      paintTide(ctx, width, height, cell, text, density, rgb, bg, maskTop);
      raf = requestAnimationFrame(frame);
    };
    fit();
    step();
    paintTide(ctx, width, height, cell, text, density, rgb, bg, maskTop);
    canvas.setAttribute('data-drawn', '1');
    raf = requestAnimationFrame(frame);

    const host = canvas.parentElement ?? canvas;
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0) return;
      const x = clampN((e.clientX - rect.left) / rect.width, 0, 1) * tankW;
      const y = (1 - clampN((e.clientY - rect.top) / rect.height, 0, 1)) * tankH;
      const now = performance.now();
      const dt = Math.max(0.008, (now - mouse.last) / 1000);
      mouse.vx = (x - mouse.lx) / dt;
      mouse.vy = (y - mouse.ly) / dt;
      mouse.lx = x;
      mouse.ly = y;
      mouse.x = x;
      mouse.y = y;
      mouse.last = now;
      mouse.on = true;
    };
    const onLeave = () => {
      mouse.on = false;
      mouse.vx = 0;
      mouse.vy = 0;
    };
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', fit);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', fit);
    };
  }, [active, text, fill, seed, maskTop, cell, width, height, ink, bg]);

  return (
    <div data-waitfor="canvas[data-drawn]" style={{ position: 'absolute', inset: 0 }}>
      <canvas ref={ref} aria-hidden style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} />
    </div>
  );
};

// Arrowhead chevron at (x, y) pointing r/l/u/d.
const DHead = ({ x, y, dir, color }: { x: number; y: number; dir: 'l' | 'r' | 'u' | 'd'; color: string }) => {
  const d =
    dir === 'r'
      ? `M${x - 9} ${y - 7} L${x} ${y} L${x - 9} ${y + 7}`
      : dir === 'l'
        ? `M${x + 9} ${y - 7} L${x} ${y} L${x + 9} ${y + 7}`
        : dir === 'u'
          ? `M${x - 7} ${y + 9} L${x} ${y} L${x + 7} ${y + 9}`
          : `M${x - 7} ${y - 9} L${x} ${y} L${x + 7} ${y - 9}`;
  return <path d={d} fill="none" stroke={color} strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" />;
};


// ── Glyph sources for the tide: real Rust, proofs, mutants and fuzz output ───
const Q_COVER = [
  '#![forbid(unsafe_code)]  cargo nextest run --workspace --profile ci  cargo xtask verify',
  'fn span(&self) -> Range<usize> ensures result.start <= result.end <= self.len()',
  'cargo mutants --in-diff  1709 mutants  1039 caught  6 timeout  162 missed',
  'cargo fuzz run kql  #4096 NEW cov: 10942 ft: 38211 corp: 1874 exec/s: 1099',
  'verus! { proof fn read_bound(len: usize) ensures reads(len) <= 89 * len }',
].join('   ') + '   ';
const Q_CLOSE = [
  'cargo clippy --workspace --all-targets -- -D warnings  cargo xtask check-layers',
  'requires id.is_single_segment()  ensures !log.contains(secret)  exit != 0 when failed',
  'mutants: 146 survivors  10 issues  10 closed by 09:15  verified 26 crates  97 areas',
  Q_COVER,
].join('   ');

// Entrance helper: className + delay.
const rise = (delay: number): { className: string; style: CSSProperties } => ({ className: 'ot ot-rise', style: { animationDelay: `${delay}ms` } });
const fade = (delay: number): { className: string; style: CSSProperties } => ({ className: 'ot ot-fade', style: { animationDelay: `${delay}ms` } });

// Deterministic pseudo-random (stable across renders, thumbnails and PDF).
const rnd = (i: number, s = 1) => fract(Math.sin(i * 12.9898 + s * 78.233) * 43758.5453);

// Kicker above a layer page's title: what this layer catches. The position
// (layer n of 7) is shown once, by the top-right depth gauge; `name` is kept
// for older call sites.
const NetTag = ({ n, name: _name }: { n: number; name?: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22, height: 40, fontFamily: MONO, fontSize: 21 }}>
    <span style={{ width: 28, height: 3, borderRadius: 2, background: BLUE }} />
    <span style={{ color: C.muted }}>catches</span>
    <span style={{ color: ACC, fontWeight: 600 }}>{LAYERS[n - 1].catches}</span>
  </div>
);

// A big number with a label under it, top-ruled in blue.
const Big = ({ value, label, sub, delay, size = 112, tone }: { value: ReactNode; label: string; sub?: string; delay: number; size?: number; tone?: 'bad' | 'ok' }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, flex: 1, display: 'flex', flexDirection: 'column', gap: 6, paddingTop: 18, borderTop: `2.5px solid ${tone === 'bad' ? C.red : tone === 'ok' ? C.green : BLUE}` }}>
    <span style={{ fontSize: size, fontWeight: 760, lineHeight: 1, letterSpacing: '-0.05em', color: tone === 'bad' ? C.red : tone === 'ok' ? C.green : ACC, whiteSpace: 'nowrap' }}>{value}</span>
    <span style={{ marginTop: 8, fontSize: 28, fontWeight: 650, letterSpacing: '-0.02em', color: INK, lineHeight: 1.25 }}>{label}</span>
    {sub && <span style={{ fontFamily: MONO, fontSize: 18, color: C.muted, lineHeight: 1.4 }}>{sub}</span>}
  </div>
);

// A right-column fact row: label left, value right.
const Fact = ({ label, value, sub, tone, first }: { label: string; value: string; sub?: string; tone?: 'bad' | 'ok'; first?: boolean }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 20, padding: '15px 0', borderTop: first ? `2.5px solid ${BLUE}` : `1px solid ${C.line}` }}>
    <span style={{ fontSize: 24, color: C.muted, letterSpacing: '-0.01em' }}>{label}</span>
    <span style={{ display: 'flex', alignItems: 'baseline', gap: 10, whiteSpace: 'nowrap' }}>
      <span style={{ fontSize: 36, fontWeight: 740, letterSpacing: '-0.03em', color: tone === 'bad' ? C.red : tone === 'ok' ? C.green : INK }}>{value}</span>
      {sub && <span style={{ fontFamily: MONO, fontSize: 17, color: C.dim }}>{sub}</span>}
    </span>
  </div>
);

// A short "true story" card: a real incident the layer caught.
const Story = ({ tag, children, style }: { tag: string; children: ReactNode; style?: CSSProperties }) => (
  <div style={{ padding: '22px 26px', background: C.paper, borderRadius: 16, borderLeft: `4px solid ${BLUE}`, display: 'flex', flexDirection: 'column', gap: 10, ...style }}>
    <span style={{ fontFamily: MONO, fontSize: 18, color: ACC }}>{tag}</span>
    <span style={{ fontSize: 27, lineHeight: 1.42, color: INK, letterSpacing: '-0.01em' }}>{children}</span>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// COVER
// ─────────────────────────────────────────────────────────────────────────────
const Cover: Page = () => (
  <Stage>
    <TideCanvas text={Q_COVER} fill={0.22} seed={0.31} maskTop={0.29} ink={BLUE} bg="#FFFFFF" />
    <img src={logoNormal} alt="opentide" style={{ position: 'absolute', left: 120, top: 92, height: 62, display: 'block' }} />
    <div style={{ position: 'absolute', right: 120, top: 92, height: 62, display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontSize: 20, color: C.muted }}>
      <span>engineering</span>
      <span style={{ color: C.dim }}>·</span>
      <span>december 2026</span>
      <span style={{ color: C.dim }}>·</span>
      <span>opentide 1.2.0</span>
    </div>
    <h1 style={{ position: 'absolute', left: 120, top: 220, margin: 0, fontFamily: DISPLAY, fontWeight: 800, fontSize: 'var(--osd-size-hero)', lineHeight: 0.98, letterSpacing: '-0.05em', color: INK }}>
      Fast by agents.
      <br />
      <span style={{ color: ACC }}>Bulletproof by construction.</span>
    </h1>
    <p style={{ position: 'absolute', left: 120, top: 520, width: 1320, margin: 0, fontSize: 32, lineHeight: 1.45, color: C.muted, letterSpacing: '-0.01em' }}>
      How we grow opentide at agent speed while bugs go down. Correct by construction: the build and the development system will not let a wrong change through.
    </p>
  </Stage>
);

// A number that counts up when its page becomes active; settled everywhere else.
const Count = ({ to, dur = 1400, delay = 0, decimals = 0, prefix = '', suffix = '' }: { to: number; dur?: number; delay?: number; decimals?: number; prefix?: string; suffix?: string }) => {
  const active = useIsActivePage();
  const ref = useRef<HTMLSpanElement>(null);
  const fmt = (v: number) => prefix + v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!active || reduced) {
      el.textContent = fmt(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now() + delay;
    el.textContent = fmt(0);
    const tick = (now: number) => {
      const p = clampN((now - t0) / dur, 0, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(to * e);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, to, dur, delay, decimals, prefix, suffix]);
  return <span ref={ref}>{fmt(to)}</span>;
};

// ─────────────────────────────────────────────────────────────────────────────
// SEVEN LAYERS — bugs fall through stacked sieves; each layer stops some of them
// ─────────────────────────────────────────────────────────────────────────────
const LY_Y = [58, 136, 214, 292, 370, 448, 526]; // centre of each slab
const LY_CAUGHT = [12, 9, 7, 5, 4, 3, 2]; // illustrative
const LY_REL = 604;
const LY_W = 1010;
const LY_HOLE_DX = 112; // spacing of the sieve's holes

const holeX = (k: number, j: number) => 46 + j * LY_HOLE_DX + (k % 2) * 56;

const LayerSlab = ({ k }: { k: number }) => (
  <div className="ot ot-fade" style={{ animationDelay: `${100 + k * 70}ms`, position: 'absolute', left: 0, width: LY_W, top: LY_Y[k] - 20, height: 40 }}>
    <div style={{ position: 'absolute', inset: 0, borderRadius: 10, background: `rgba(0, 20, 137, ${0.05 + k * 0.022})`, border: `1.5px solid rgba(0, 20, 137, ${0.4 + k * 0.08})`, boxShadow: '0 10px 18px -12px rgba(0, 20, 137, 0.35)' }} />
    {Array.from({ length: 8 }, (_, j) => (
      <span key={j} style={{ position: 'absolute', left: holeX(k, j) - (34 - k * 4) / 2, top: 20 - (16 - k * 2) / 2, width: 34 - k * 4, height: 16 - k * 2, borderRadius: 999, background: '#FFFFFF', border: '1.5px solid rgba(0, 20, 137, 0.35)', boxSizing: 'border-box' }} />
    ))}
  </div>
);

const LayerRow = ({ k, delay }: { k: number; delay: number }) => (
  <div {...fade(delay)} style={{ ...fade(delay).style, position: 'absolute', left: 1050, top: LY_Y[k] - 28, width: 630, height: 56, display: 'flex', alignItems: 'center', gap: 18 }}>
    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, flex: '0 0 auto', borderRadius: 999, background: BLUE, color: '#FFFFFF', fontFamily: MONO, fontWeight: 650, fontSize: 17 }}>{k + 1}</span>
    <span style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em', color: INK, whiteSpace: 'nowrap', lineHeight: 1.15 }}>{LAYERS[k].name}</span>
      <span style={{ fontFamily: MONO, fontSize: 18, color: C.muted, whiteSpace: 'nowrap' }}>{LAYERS[k].catches}</span>
    </span>
  </div>
);

// Each bug rests on the layer that stopped it, between two holes.
const Bugs = () => {
  const dots: ReactNode[] = [];
  let i = 0;
  LY_CAUGHT.forEach((count, k) => {
    for (let j = 0; j < count; j++, i++) {
      const hole = (j * 3 + k * 2) % 8;
      const x = holeX(k, hole) + LY_HOLE_DX / 2 + (rnd(i, 1) - 0.5) * 36 - 6;
      const y = LY_Y[k] - 20 - 14;
      const delay = 400 + k * 260 + rnd(i, 3) * 900;
      const dur = 0.5 + (y / LY_REL) * 0.9;
      dots.push(
        <div
          key={i}
          className="ot ot-drop"
          style={
            {
              '--from': `${-(y + 10)}px`,
              animationDelay: `${delay}ms`,
              animationDuration: `${dur}s`,
              position: 'absolute',
              left: Math.min(LY_W - 22, Math.max(8, x)),
              top: y,
              width: 13,
              height: 13,
              borderRadius: 999,
              background: C.red,
            } as CSSProperties
          }
        />,
      );
    }
  });
  return <>{dots}</>;
};

const Layers: Page = () => (
  <Frame chapter={['00', 'the idea']} source="opentide/AGENTS.md (Checks, Code quality bar) · tests/bench/ · .github/workflows/nightly.yml">
    <H>Seven layers. Each catches what the last one missed.</H>
    <Lead maxWidth={1600}>Every change, written by an agent or a person, falls through all seven before it can reach a release.</Lead>
    <div style={{ position: 'relative', marginTop: 40, height: 640 }}>
      <div style={{ position: 'absolute', left: 0, top: -6, display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontSize: 18, color: C.muted }}>
        <span style={{ width: 13, height: 13, borderRadius: 999, background: C.red, display: 'inline-block' }} />
        <span>a bug in a change</span>
        <span style={{ color: C.dim }}>· illustrative</span>
      </div>
      <Bugs />
      {LY_Y.map((_, k) => (
        <LayerSlab key={k} k={k} />
      ))}
      <div className="ot ot-grow" style={{ animationDelay: '800ms', position: 'absolute', left: 0, width: LY_W, top: LY_REL, borderTop: `4px solid ${C.green}` }} />
      {LY_Y.map((_, k) => (
        <LayerRow key={k} k={k} delay={200 + k * 90} />
      ))}
      <div {...fade(950)} style={{ ...fade(950).style, position: 'absolute', left: 1050, top: LY_REL - 22, height: 44, display: 'flex', alignItems: 'center', gap: 18 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: 999, background: C.green }}>
          <Icon name="check" size={22} color="#FFFFFF" stroke={2.6} />
        </span>
        <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em', color: C.green }}>Release</span>
        <span style={{ fontFamily: MONO, fontSize: 18, color: C.muted }}>what reaches your SOC</span>
      </div>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// LAYER 1 (supporting point) — 100% safe Rust + data-oriented design
// ─────────────────────────────────────────────────────────────────────────────
const Struck = ({ text, plain, delay }: { text: string; plain: string; delay: number }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 22, padding: '17px 0', borderTop: `1px solid ${C.line}` }}>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
      <span style={{ position: 'relative', alignSelf: 'flex-start', fontSize: 30, fontWeight: 620, letterSpacing: '-0.02em', color: C.subtle }}>
        {text}
        <span className="ot ot-grow" style={{ animationDelay: `${delay}ms`, position: 'absolute', left: -4, right: -4, top: '54%', height: 3, background: C.red }} />
      </span>
      <span style={{ fontFamily: MONO, fontSize: 18, color: C.dim }}>{plain}</span>
    </div>
    <span {...fade(delay + 300)} style={{ ...fade(delay + 300).style }}>
      <Chip tone="ok" size={18}>
        <Icon name="lock" size={17} color={C.green} /> won't compile
      </Chip>
    </span>
  </div>
);

const SafeRust: Page = () => (
  <Frame chapter={['01', 'safe rust']} source="opentide/Cargo.toml unsafe_code = forbid · MSRC 2019 · Chromium 2020 · NSA Software Memory Safety 2022 · CISA 2023">
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22, height: 40, fontFamily: MONO, fontSize: 21 }}>
      <span style={{ width: 28, height: 3, borderRadius: 2, background: BLUE }} />
      <span style={{ color: C.muted }}>same language choice</span>
      <span style={{ color: ACC, fontWeight: 600 }}>a second benefit</span>
    </div>
    <H>As a bonus, memory bugs can't be written.</H>
    <div style={{ display: 'flex', gap: 80, marginTop: 46, flex: 1 }}>
      <div style={{ width: 640, display: 'flex', flexDirection: 'column' }}>
        <div {...rise(100)} style={{ ...rise(100).style, display: 'flex', flexDirection: 'column', paddingTop: 18, borderTop: `2.5px solid ${BLUE}` }}>
          <span style={{ fontSize: 168, fontWeight: 780, lineHeight: 0.95, letterSpacing: '-0.06em', color: ACC }}>~70%</span>
          <span style={{ marginTop: 14, fontSize: 30, lineHeight: 1.35, fontWeight: 560, letterSpacing: '-0.02em', color: INK }}>of serious security bugs at Microsoft and in Chrome are memory errors.</span>
          <span style={{ marginTop: 10, fontFamily: MONO, fontSize: 18, color: C.muted }}>In safe Rust, the compiler rejects them.</span>
        </div>
        <div {...rise(400)} style={{ ...rise(400).style, marginTop: 'auto', display: 'flex', alignItems: 'baseline', gap: 22, paddingTop: 18, borderTop: `2.5px solid ${BLUE}` }}>
          <span style={{ fontSize: 120, fontWeight: 780, lineHeight: 1, letterSpacing: '-0.06em', color: ACC }}>0</span>
          <span style={{ fontSize: 28, lineHeight: 1.35, fontWeight: 560, color: INK, letterSpacing: '-0.02em' }}>
            lines of <M>unsafe</M> code.
            <br />
            <span style={{ color: C.muted, fontWeight: 450 }}>Forbidden in every crate.</span>
          </span>
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Label style={{ marginBottom: 8 }}>bug classes that cannot reach opentide</Label>
        <Struck text="Use after free" plain="reading memory that was already given back" delay={500} />
        <Struck text="Buffer overflow" plain="writing past the end of a box" delay={700} />
        <Struck text="Data race" plain="two threads changing one value at once" delay={900} />
        <Struck text="Null pointer crash" plain="the 'billion-dollar mistake'" delay={1100} />
        <div {...rise(1300)} style={{ ...rise(1300).style, marginTop: 'auto', padding: '20px 24px', background: C.paper, borderRadius: 16, display: 'flex', gap: 18, alignItems: 'flex-start' }}>
          <Icon name="globe" size={34} color={BLUE} style={{ marginTop: 4 }} />
          <span style={{ fontSize: 25, lineHeight: 1.45, color: INK, letterSpacing: '-0.01em' }}>
            <b style={{ fontWeight: 700 }}>Not just us.</b> The NSA and CISA urge memory-safe languages. Android, Windows, Linux and AWS ship Rust.
          </span>
        </div>
      </div>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// LAYER 3 — mutation testing: the idea, then last night's run
// ─────────────────────────────────────────────────────────────────────────────
const MStep = ({ n, icon, title, text, tone, delay }: { n: string; icon: IconName; title: string; text: string; tone?: 'ok' | 'bad'; delay: number }) => {
  const col = tone === 'ok' ? C.green : tone === 'bad' ? C.red : BLUE;
  return (
    <div {...rise(delay)} style={{ ...rise(delay).style, flex: 1, display: 'flex', flexDirection: 'column', gap: 10, padding: '22px 26px', border: `1.5px solid ${tone ? (tone === 'ok' ? C.greenLine : C.redLine) : C.line2}`, background: tone === 'ok' ? C.greenSoft : tone === 'bad' ? C.redSoft : '#FFFFFF', borderRadius: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <Icon name={icon} size={40} color={col} />
        <span style={{ fontFamily: MONO, fontSize: 18, color: C.dim }}>{n}</span>
      </div>
      <span style={{ fontSize: 34, fontWeight: 720, letterSpacing: '-0.03em', color: tone ? col : INK }}>{title}</span>
      <span style={{ fontSize: 24, lineHeight: 1.42, color: C.muted }}>{text}</span>
    </div>
  );
};

const MArrow = () => (
  <div style={{ display: 'flex', alignItems: 'center' }}>
    <Icon name="arrow" size={34} color={C.dim} />
  </div>
);

const MutationIdea: Page = () => (
  <Frame chapter={['03', 'mutation testing']} source="opentide/.cargo/mutants.toml · issues #844, #1614 · artifact: Mutation testing in opentide">
    <NetTag n={3} name="mutation testing" />
    <H>We test the tests.</H>
    <Lead maxWidth={1680}>Coverage proves a line ran, not that anything checked it. So we plant bugs on purpose.</Lead>
    <div style={{ display: 'flex', gap: 22, marginTop: 40 }}>
      <MStep n="1" icon="flask" title="Plant a bug" text="Flip a > into >=, or delete a line." delay={150} />
      <MArrow />
      <MStep n="2" icon="loop" title="Run every test" text="Every test runs on the sabotaged code." delay={350} />
      <MArrow />
      <MStep n="3a" icon="check" title="A test fails" text="Good: the bug was caught." tone="ok" delay={550} />
      <MStep n="3b" icon="warn" title="All tests pass" text="Blind spot: an agent adds the test." tone="bad" delay={750} />
    </div>
    <div style={{ display: 'flex', gap: 48, marginTop: 'auto', alignItems: 'stretch' }}>
      <Story tag="true story · the first run, november 2026" style={{ flex: 1.25 }}>
        One planted bug deleted the <b>entire function that hides secrets</b> in shared output. Every command-line test still passed. Today a test guards it.
      </Story>
      <div {...rise(900)} style={{ ...rise(900).style, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
        <Fact label="bugs planted, first run" value="6,651" first />
        <Fact label="blind spots → new tests" value="901 → 712" />
        <Fact label="score, core crates" value="81% → 94–100%" tone="ok" />
      </div>
    </div>
  </Frame>
);

// Last night's 1,709 mutants as a waffle: one cell per planted bug.
const W_COLS = 62;
const W_CELL = 14;
const W_GAP = 3;
const W_KINDS: { n: number; bg: string; border?: string }[] = [
  { n: 1045, bg: BLUE },
  { n: 162, bg: C.red },
  { n: 216, bg: C.tint },
  { n: 286, bg: '#FFFFFF', border: `1px solid ${C.line2}` },
];
const Waffle = () => {
  const cells: ReactNode[] = [];
  let i = 0;
  for (const k of W_KINDS) {
    for (let j = 0; j < k.n; j++, i++) {
      const col = i % W_COLS;
      const row = Math.floor(i / W_COLS);
      cells.push(
        <div
          key={i}
          className="ot ot-cell"
          style={{
            animationDelay: `${150 + row * 55 + col * 4}ms`,
            position: 'absolute',
            left: col * (W_CELL + W_GAP),
            top: row * (W_CELL + W_GAP),
            width: W_CELL,
            height: W_CELL,
            borderRadius: 3,
            background: k.bg,
            border: k.border,
            boxSizing: 'border-box',
          }}
        />,
      );
    }
  }
  return <>{cells}</>;
};

const Key = ({ bg, border, label, value }: { bg: string; border?: string; label: string; value: string }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: MONO, fontSize: 18, color: C.muted, whiteSpace: 'nowrap' }}>
    <span style={{ width: 16, height: 16, borderRadius: 4, background: bg, border, boxSizing: 'border-box' }} />
    <span style={{ color: INK, fontWeight: 600 }}>{value}</span> {label}
  </span>
);

const MutationNight: Page = () => (
  <Frame chapter={['03', 'mutation testing']} source="nightly run 47460346599 · 2026-12-05 · cargo-mutants 27.1.0 · issues #2700–#2709">
    <H>Last night: 1,709 planted bugs.</H>
    <Lead maxWidth={1600}>Generated from the previous 24 hours of changes. By 09:15 the next morning, every blind spot had its new test.</Lead>
    <div style={{ display: 'flex', gap: 72, marginTop: 44 }}>
      <div style={{ width: W_COLS * (W_CELL + W_GAP), display: 'flex', flexDirection: 'column', gap: 26 }}>
        <div style={{ position: 'relative', height: Math.ceil(1709 / W_COLS) * (W_CELL + W_GAP) }}>
          <Waffle />
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 30px' }}>
          <Key bg={BLUE} value="1,045" label="caught by a test" />
          <Key bg={C.red} value="162" label="missed" />
          <Key bg={C.tint} value="216" label="rejected by the compiler" />
          <Key bg="#FFFFFF" border={`1px solid ${C.line2}`} value="286" label="not reached in time" />
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div {...rise(300)} style={{ ...rise(300).style, display: 'flex', flexDirection: 'column', paddingTop: 18, borderTop: `2.5px solid ${BLUE}` }}>
          <span style={{ fontSize: 150, fontWeight: 780, lineHeight: 1, letterSpacing: '-0.06em', color: ACC }}>
            <Count to={86.6} decimals={1} suffix="%" delay={300} />
          </span>
          <span style={{ marginTop: 10, fontSize: 28, fontWeight: 600, color: INK, letterSpacing: '-0.02em' }}>of the bugs that ran were caught</span>
        </div>
        <div {...rise(700)} style={{ ...rise(700).style, marginTop: 'auto', display: 'flex', flexDirection: 'column' }}>
          <Label style={{ marginBottom: 6 }}>the morning after</Label>
          <Fact label="new blind spots, filed as issues" value="146" sub="in 10" tone="bad" />
          <Fact label="agents fixing them in parallel" value="8" />
          <Fact label="issues closed by 09:15" value="10 / 10" tone="ok" />
        </div>
      </div>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// LAYER 4 — fuzzing
// ─────────────────────────────────────────────────────────────────────────────
// Smart inputs: each query keeps a valid shape (plain text) so it gets deep into the
// parser, and the fuzzer manipulates the outlined parts. Illustrative.
type FSeg = string | { f: string; why: string };
const FUZZ_Q: { lang: string; segs: FSeg[] }[] = [
  { lang: 'kql', segs: ['DeviceProcessEvents | where ', { f: '((((((((((((((((((((((((', why: 'nesting depth' }, ' Pid > 0'] },
  { lang: 'spl', segs: ['index=* | stats count by ', { f: '"%00%00%00"', why: 'null bytes' }, ' | eval x=', { f: '1/0', why: 'divide by zero' }] },
  { lang: 'kql', segs: ['SecurityEvent | where Account == ', { f: '"\u0410dm\u0456n"', why: 'fake letters' }, ' ', { f: 'and and or', why: 'broken grammar' }] },
  { lang: 'es|ql', segs: ['FROM logs | WHERE bytes > ', { f: '99999999999999999999999999999', why: 'number overflow' }] },
  { lang: 'yaml', segs: ['rule: { name: ', { f: '[[[[[[[[[[[[', why: 'unclosed brackets' }, ', uuid: ', { f: '../../../etc/passwd', why: 'path traversal' }, ' }'] },
  { lang: 'eql', segs: ['process where true ', { f: '[ until [ until [ until [ until', why: 'recursion' }] },
];

const FuzzQuery = () => (
  <div style={{ background: NV.bg, borderRadius: 16, border: `1px solid ${NV.line}`, overflow: 'hidden' }}>
    <div style={{ padding: '10px 20px', background: NV.head, borderBottom: `1px solid ${NV.line}`, display: 'flex', alignItems: 'center', gap: 10, fontFamily: MONO, fontSize: 16, color: NV.muted }}>
      <Icon name="terminal" size={18} color={NV.foam} />
      <span>smart inputs</span>
      <span style={{ marginLeft: 28, display: 'inline-flex', alignItems: 'center', gap: 8, color: NV.subtle }}>
        <span style={{ width: 18, height: 12, border: `2px solid ${NV.foam}`, borderRadius: 3 }} />
        the parts the fuzzer manipulates
      </span>
      <span style={{ marginLeft: 'auto', color: NV.dim }}>illustrative</span>
    </div>
    <div style={{ padding: '28px 26px 12px', display: 'flex', flexDirection: 'column', gap: 24, fontFamily: MONO, fontSize: 23, whiteSpace: 'pre', fontVariantLigatures: 'none' }}>
      {FUZZ_Q.map((q, i) => (
        <div key={i} {...fade(150 + i * 160)} style={{ ...fade(150 + i * 160).style, display: 'flex', alignItems: 'center' }}>
          <span style={{ width: 92, flex: '0 0 auto', fontSize: 15, color: NV.dim }}>{q.lang}</span>
          {q.segs.map((g, j) =>
            typeof g === 'string' ? (
              <span key={j} style={{ color: NV.ink }}>{g}</span>
            ) : (
              <span key={j} style={{ position: 'relative', color: NV.foam, fontWeight: 600, border: `2px solid ${NV.foam}`, borderRadius: 6, padding: '0 5px', margin: '0 2px', background: 'rgba(126,200,227,0.10)' }}>
                {g.f}
                <span className="ot ot-pop" style={{ animationDelay: `${400 + i * 160}ms`, position: 'absolute', left: -2, bottom: '100%', marginBottom: 3, fontSize: 14, fontWeight: 500, color: NV.foam, whiteSpace: 'nowrap' }}>{g.why}</span>
              </span>
            ),
          )}
        </div>
      ))}
    </div>
  </div>
);

const RaceBar = ({ label, sub, w, value, tone, delay }: { label: string; sub: string; w: number; value: string; tone: 'ok' | 'bad'; delay: number }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
    <div style={{ width: 300, flex: '0 0 auto', display: 'flex', flexDirection: 'column' }}>
      <span style={{ fontSize: 23, fontWeight: 650, letterSpacing: '-0.02em', color: INK }}>{label}</span>
      <span style={{ fontFamily: MONO, fontSize: 14, color: C.muted }}>{sub}</span>
    </div>
    <div className="ot ot-grow" style={{ animationDelay: `${delay}ms`, animationDuration: tone === 'bad' ? '2.2s' : '0.5s', width: w, height: 22, borderRadius: 6, background: tone === 'bad' ? C.red : C.green, opacity: tone === 'bad' ? 0.85 : 1 }} />
    <span style={{ fontSize: 28, fontWeight: 740, letterSpacing: '-0.03em', color: tone === 'bad' ? C.red : C.green, whiteSpace: 'nowrap' }}>{value}</span>
  </div>
);

const Fuzzing: Page = () => (
  <Frame chapter={['04', 'fuzzing']} source="opentide/fuzz/ (20 targets, saved crashes) · .github/workflows/engine-fuzz.yml · epic #2759 (the race, measured Dec 2026; the plan) · issue #2272">
    <NetTag n={4} name="fuzzing" />
    <H>Every night, the parsers face hostile input.</H>
    <Lead maxWidth={1680}>Smart input keeps each query's shape valid, so it gets deep into the parser, then bends the parts that stress it.</Lead>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 28 }}>
      <FuzzQuery />
      <div style={{ display: 'flex', gap: 40, alignItems: 'flex-end' }}>
        <div style={{ width: 830, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <RaceBar label="Blind random input" sub="1.9 million tries, 40 minutes" w={360} value="missed it" tone="bad" delay={500} />
          <RaceBar label="Smart query generator" sub="a 60-line prototype" w={6} value="4 seconds" tone="ok" delay={2900} />
        </div>
        <div style={{ flex: 1, display: 'flex', gap: 28 }}>
          <Big value="20" label="fuzz targets" delay={200} size={56} />
          <Big value="10 min" label="each, nightly" delay={350} size={56} />
          <div {...rise(500)} style={{ ...rise(500).style, flex: 1.4, display: 'flex', flexDirection: 'column', gap: 6, paddingTop: 14, borderTop: `2.5px solid ${C.line2}` }}>
            <span style={{ fontFamily: MONO, fontSize: 16, color: ACC }}>next · epic #2759</span>
            <span style={{ fontSize: 21, lineHeight: 1.35, color: INK }}>Smart generators for every language, 42 targets, and the changed code fuzzed before merge.</span>
          </div>
        </div>
      </div>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// LAYER 7 — formal verification with Verus
// ─────────────────────────────────────────────────────────────────────────────
const SPACE_W = 780;
const SPACE_H = 360;
const BUG = { x: 548, y: 236 };
const TEST_PTS: [number, number][] = [
  [90, 70], [210, 120], [330, 60], [470, 100], [640, 70], [700, 170], [120, 210], [260, 260], [400, 200], [560, 150], [680, 300], [150, 310], [330, 320], [470, 290],
];

const TestDot = ({ x, y, delay }: { x: number; y: number; delay: number }) => (
  <div className="ot ot-pop" style={{ animationDelay: `${delay}ms`, position: 'absolute', left: x - 14, top: y - 14, width: 28, height: 28, borderRadius: 999, background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Icon name="check" size={18} color="#FFFFFF" stroke={2.8} />
  </div>
);

const BugMark = ({ found, delay }: { found?: boolean; delay: number }) => (
  <div className="ot ot-pop" style={{ animationDelay: `${delay}ms`, position: 'absolute', left: BUG.x - 22, top: BUG.y - 22, width: 44, height: 44, borderRadius: 999, background: found ? '#FFFFFF' : 'transparent', border: `3px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Icon name="x" size={24} color={C.red} stroke={3} />
  </div>
);

const Space = ({ proof, children }: { proof?: boolean; children: ReactNode }) => (
  <div
    style={{
      position: 'relative',
      width: SPACE_W,
      height: SPACE_H,
      borderRadius: 18,
      border: `1.5px solid ${proof ? BLUE : C.line2}`,
      background: proof ? 'rgba(0,20,137,0.09)' : `radial-gradient(${C.line2} 1.2px, transparent 1.4px) 0 0 / 26px 26px`,
      overflow: 'hidden',
    }}
  >
    {children}
  </div>
);

const VerusIdea: Page = () => (
  <Frame chapter={['07', 'formal proof']} source="opentide/docs/internal/proofs.md · cargo xtask verify · .agents/skills/verus">
    <NetTag n={7} name="formal verification with Verus" />
    <H>Tests check examples. Proofs check every input.</H>
    <Lead maxWidth={1560}>For the core logic we write a mathematical proof next to the code. A checker called Verus re-proves it on every change, for every possible input.</Lead>
    <div style={{ display: 'flex', gap: 120, marginTop: 44 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
          <span style={{ fontSize: 32, fontWeight: 720, letterSpacing: '-0.03em', color: INK }}>A test suite</span>
          <span style={{ fontFamily: MONO, fontSize: 18, color: C.muted }}>thousands of chosen points</span>
        </div>
        <Space>
          {TEST_PTS.map(([x, y], i) => (
            <TestDot key={i} x={x} y={y} delay={150 + i * 70} />
          ))}
          <BugMark delay={1300} />
          <span className="ot ot-fade" style={{ animationDelay: '1500ms', position: 'absolute', left: BUG.x + 32, top: BUG.y - 14, fontFamily: MONO, fontSize: 18, color: C.red, whiteSpace: 'nowrap' }}>
            the bug sits
            <br />
            between them
          </span>
        </Space>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
          <span style={{ fontSize: 32, fontWeight: 720, letterSpacing: '-0.03em', color: ACC }}>A proof</span>
          <span style={{ fontFamily: MONO, fontSize: 18, color: C.muted }}>the whole space, at once</span>
        </div>
        <Space proof>
          <div className="ot ot-grow" style={{ animationDelay: '1700ms', animationDuration: '1.2s', position: 'absolute', inset: 0, background: 'rgba(0,20,137,0.10)' }} />
          <BugMark found delay={2700} />
          <span className="ot ot-fade" style={{ animationDelay: '2900ms', position: 'absolute', left: BUG.x - 250, top: BUG.y - 14, width: 220, textAlign: 'right', fontFamily: MONO, fontSize: 18, color: C.red }}>
            the proof
            <br />
            won't go through
          </span>
          <span className="ot ot-fade" style={{ animationDelay: '2000ms', position: 'absolute', left: 34, top: 30, fontFamily: MONO, fontSize: 19, color: BLUE }}>
            for every input: result ≤ length
          </span>
        </Space>
      </div>
    </div>
    <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 18, fontSize: 25, color: C.muted }}>
      <Chip tone="accent" size={18}>
        0 runtime cost
      </Chip>
      <span>Proofs are checked at build time and erased from the program: users get the guarantee, not the overhead.</span>
    </div>
  </Frame>
);

const VSeg = ({ n, label, delay, shade }: { n: number; label: string; delay: number; shade: string }) => (
  <div className="ot ot-grow" style={{ animationDelay: `${delay}ms`, width: (1680 * n) / 57 - 6, display: 'flex', flexDirection: 'column', gap: 12 }}>
    <div style={{ height: 190, borderRadius: 12, background: shade, display: 'flex', alignItems: 'center', paddingLeft: n < 5 ? 18 : 26 }}>
      <span style={{ fontSize: 84, fontWeight: 780, letterSpacing: '-0.04em', color: '#FFFFFF' }}>{n}</span>
    </div>
    <span style={{ fontSize: 26, lineHeight: 1.3, color: INK, fontWeight: 560, letterSpacing: '-0.015em' }}>{label}</span>
  </div>
);

const VerusResults: Page = () => (
  <Frame chapter={['07', 'formal proof']} source="Verus sprint, epics #2587 and #2710 (4–5 Dec 2026) · docs/internal/proofs.md">
    <H>57 real bugs, found by proving the code.</H>
    <Lead maxWidth={1640}>
      Two days, 26 crates, 97 proved areas. <A>42 of the 57</A> surfaced only because a proof refused to go through. Every one is fixed, with a test.
    </Lead>
    <div style={{ display: 'flex', gap: 6, marginTop: 50 }}>
      <VSeg n={35} label="silent wrong answers: a wrong result, and no error" delay={150} shade={BLUE} />
      <VSeg n={13} label="hangs and slowdowns" delay={450} shade={C.blueMid} />
      <VSeg n={6} label="secrets and tenants" delay={650} shade="#4A63B8" />
      <VSeg n={3} label="crashes" delay={800} shade="#7A8DCC" />
    </div>
    <div style={{ display: 'flex', gap: 28, marginTop: 'auto' }}>
      <Story tag="now proved impossible" style={{ flex: 1 }}>
        A failed run could report success to your pipeline.
      </Story>
      <Story tag="now proved impossible" style={{ flex: 1 }}>
        A rule named <M>..</M> could aim an API call at another tenant's path.
      </Story>
      <Story tag="now proved impossible" style={{ flex: 1 }}>
        Overlapping secrets could leave part of a password in a log.
      </Story>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// AGENTS — the agent writes, the layers decide
// ─────────────────────────────────────────────────────────────────────────────
const PNode = ({ icon, title, sub, solid, delay, w = 300 }: { icon: IconName; title: string; sub: string; solid?: boolean; delay: number; w?: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, width: w, padding: '24px 26px', borderRadius: 18, border: `1.5px solid ${solid ? BLUE : C.line2}`, background: solid ? BLUE : '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 10 }}>
    <Icon name={icon} size={38} color={solid ? '#FFFFFF' : BLUE} />
    <span style={{ fontSize: 30, fontWeight: 720, letterSpacing: '-0.03em', color: solid ? '#FFFFFF' : INK }}>{title}</span>
    <span style={{ fontSize: 21, lineHeight: 1.4, color: solid ? '#D5DCF2' : C.muted }}>{sub}</span>
  </div>
);

const GateChip = ({ n, name }: { n: number; name: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '9px 14px', borderTop: `1px solid ${C.line}` }}>
    <span style={{ fontFamily: MONO, fontSize: 16, color: ACC, fontWeight: 650 }}>{String(n).padStart(2, '0')}</span>
    <span style={{ fontSize: 21, color: INK, fontWeight: 560 }}>{name}</span>
    <Icon name="check" size={20} color={C.green} stroke={2.6} style={{ marginLeft: 'auto' }} />
  </div>
);

const PArrow = ({ delay }: { delay: number }) => (
  <div {...fade(delay)} style={{ ...fade(delay).style, display: 'flex', alignItems: 'center' }}>
    <Icon name="arrow" size={36} color={C.dim} />
  </div>
);

const Agents: Page = () => (
  <Frame chapter={['08', 'agentic development']} source="opentide/.agents/skills/orchestration · steward · review-checklist · epic #790 (Unified Core)">
    <H>The agent writes. The layers decide.</H>
    <Lead maxWidth={1620}>Agents open most of our changes. No agent can merge past a red check, and no agent may weaken one.</Lead>
    <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 20 }}>
      <PNode icon="agent" title="Builder agent" sub="writes the change and its tests" delay={100} w={280} />
      <PArrow delay={250} />
      <PNode icon="eye" title="Skeptic agent" sub="a second agent that did not write it tries to break it" delay={350} w={330} />
      <PArrow delay={500} />
      <div {...rise(600)} style={{ ...rise(600).style, width: 450, padding: '16px 14px', borderRadius: 18, border: `1.5px solid ${C.line2}`, display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontFamily: MONO, fontSize: 17, color: C.muted, padding: '0 14px 8px' }}>gates on every pull request</span>
        <GateChip n={1} name="Safe Rust, strict lints" />
        <GateChip n={2} name="Tests, coverage, saved crashes" />
        <GateChip n={5} name="Speed and memory budgets" />
        <GateChip n={7} name="Proofs re-checked" />
        <span style={{ fontFamily: MONO, fontSize: 15, lineHeight: 1.45, color: C.dim, padding: '10px 14px 0', borderTop: `1px solid ${C.line}` }}>mutation testing and fuzzing run at night; what they find comes back as an issue</span>
      </div>
      <PArrow delay={750} />
      <PNode icon="merge" title="Merge" sub="a person owns every release" solid delay={850} w={240} />
    </div>
    <div style={{ display: 'flex', gap: 48, marginTop: 'auto' }}>
      <Big value="197" label="changes merged in 6 days" sub="the move to one Rust core" delay={1000} size={96} />
      <Big value="136" label="problems raised by skeptic agents" sub="126 fixed before merge" delay={1100} size={96} />
      <div {...rise(1200)} style={{ ...rise(1200).style, flex: 1.3, padding: '22px 28px', background: C.paper, borderRadius: 16, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10 }}>
        <span style={{ fontFamily: MONO, fontSize: 18, color: ACC }}>house rule R-5</span>
        <span style={{ fontSize: 32, lineHeight: 1.3, fontWeight: 650, letterSpacing: '-0.02em', color: INK }}>"Never weaken, skip or xfail a test, or loosen a gate."</span>
      </div>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// CLOSE
// ─────────────────────────────────────────────────────────────────────────────
const CloseLink = ({ icon, children }: { icon: IconName; children: ReactNode }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontSize: 22, color: INK }}>
    <Icon name={icon} size={24} color={BLUE} />
    {children}
  </span>
);

const Close: Page = () => (
  <Stage>
    <TideCanvas text={Q_CLOSE} fill={0.36} seed={0.73} maskTop={0.425} ink={BLUE} bg="#FFFFFF" />
    <TopBar />
    <div style={{ position: 'absolute', left: 120, top: 200, width: 1600, zIndex: 2 }}>
      <h2 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 800, fontSize: 120, lineHeight: 1, letterSpacing: '-0.05em', color: INK }}>
        Agents write the code.
        <br />
        <span style={{ color: ACC }}>The build keeps it right.</span>
      </h2>
      <div style={{ display: 'flex', gap: 48, marginTop: 56 }}>
        <CloseLink icon="globe">opentide.org</CloseLink>
        <CloseLink icon="branch">github.com/opentidehq/opentide</CloseLink>
        <CloseLink icon="package">pip install opentide</CloseLink>
      </div>
    </div>
    <Footer onTide />
  </Stage>
);

// ─────────────────────────────────────────────────────────────────────────────
// SPEED — changes merged per month
// ─────────────────────────────────────────────────────────────────────────────
const VBar = ({ month, value, max, h, delay, hot, note }: { month: string; value: number; max: number; h: number; delay: number; hot?: boolean; note?: string }) => {
  const bh = Math.max(4, (value / max) * h);
  return (
    <div style={{ width: 118, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: h + 90 }}>
      <span {...fade(delay + 500)} style={{ ...fade(delay + 500).style, fontSize: hot ? 44 : 28, fontWeight: 740, letterSpacing: '-0.03em', color: hot ? ACC : INK, marginBottom: 10 }}>{value.toLocaleString('en-US')}</span>
      <div className="ot ot-bar" style={{ animationDelay: `${delay}ms`, width: 92, height: bh, borderRadius: '8px 8px 0 0', background: hot ? BLUE : note ? `repeating-linear-gradient(135deg, ${BLUE} 0 8px, rgba(0,20,137,0.45) 8px 14px)` : 'rgba(0,20,137,0.45)' }} />
      <span style={{ marginTop: 14, fontFamily: MONO, fontSize: 19, color: C.muted, whiteSpace: 'nowrap' }}>{month}</span>
    </div>
  );
};

const Speed: Page = () => (
  <Frame chapter={['00', 'the pace']} source="github.com/opentidehq/opentide · merged pull requests per month · releases on PyPI">
    <H>1,269 changes merged in November. 42 a day.</H>
    <Lead maxWidth={1600}>Agents changed how fast we build. Speed is the easy part. Staying right at this pace is the real work.</Lead>
    <div style={{ display: 'flex', gap: 90, marginTop: 'auto', alignItems: 'flex-end' }}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: 22, alignItems: 'flex-end', borderBottom: `2px solid ${C.line2}` }}>
          <VBar month="Jun" value={57} max={1269} h={470} delay={100} />
          <VBar month="Jul" value={10} max={1269} h={470} delay={160} />
          <VBar month="Aug" value={9} max={1269} h={470} delay={220} />
          <VBar month="Sep" value={121} max={1269} h={470} delay={280} />
          <VBar month="Oct" value={152} max={1269} h={470} delay={340} />
          <VBar month="Nov" value={1269} max={1269} h={470} delay={420} hot />
          <VBar month="Dec 1–5" value={226} max={1269} h={470} delay={500} note="5 days" />
        </div>
        <Label style={{ marginTop: 14 }}>changes (pull requests) merged per month, 2026</Label>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 40, paddingBottom: 46 }}>
        <Big value="55" label="releases since 9 September" sub="1.0.0 on 25 Nov · 1.2.0 on 3 Dec" delay={700} size={104} />
        <Big value="8×" label="more code than in September" sub="92k → 731k lines" delay={850} size={104} />
      </div>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// THE HERO CHART — code grew 8×, bugs per line fell 9×
// ─────────────────────────────────────────────────────────────────────────────
const G_W = 1120;
const G_H = 540;
const G_X = [90, 420, 750, 1030];
const G_CODE = [92, 216, 583, 731]; // thousand lines at month end (Dec: 5 Dec)
const G_BUG = [8.7, 1.4, 1.0]; // bugs filed per 10k lines in the month
const G_DEC = 0.23; // December so far: 17 bug reports in 5 days, against 731k lines
const gyCode = (k: number) => G_H - (k / 800) * (G_H - 40);
const gyBug = (b: number) => G_H - (b / 9.4) * (G_H - 40);
const codePath = G_X.map((x, i) => `${i ? 'L' : 'M'}${x} ${gyCode(G_CODE[i])}`).join(' ');
const codeArea = `${codePath} L${G_X[3]} ${G_H} L${G_X[0]} ${G_H} Z`;
const bugPath = G_BUG.map((b, i) => `${i ? 'L' : 'M'}${G_X[i]} ${gyBug(b)}`).join(' ');

const GLabel = ({ x, y, children, color, align = 'center', delay, size = 26 }: { x: number; y: number; children: ReactNode; color: string; align?: 'center' | 'left' | 'right'; delay: number; size?: number }) => (
  <div
    className="ot ot-fade"
    style={{
      animationDelay: `${delay}ms`,
      position: 'absolute',
      left: align === 'center' ? x - 150 : align === 'right' ? x - 300 : x,
      width: 300,
      top: y,
      textAlign: align,
      fontSize: size,
      fontWeight: 740,
      letterSpacing: '-0.03em',
      color,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);

const Growth: Page = () => (
  <Frame chapter={['00', 'the result']} source="git history of opentide + language-server (no vendored or generated code) · issues labelled bug, per month; December: the 1st to the 5th">
    <H>The code grew 8×. Bugs per line fell 9×.</H>
    <Lead maxWidth={1640}>From September to November we added half a million lines, and the rate of new bug reports fell month after month.</Lead>
    <div style={{ display: 'flex', gap: 70, marginTop: 30 }}>
      <div style={{ position: 'relative', width: G_W, height: G_H + 60 }}>
        <svg width={G_W} height={G_H} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
          <line x1={0} x2={G_W} y1={G_H} y2={G_H} stroke={C.line2} strokeWidth={2} />
          <path className="ot ot-fade" d={codeArea} fill="rgba(0,20,137,0.08)" style={{ animationDelay: '600ms' }} />
          <path className="ot ot-draw" d={codePath} pathLength={1} fill="none" stroke={BLUE} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" style={{ animationDelay: '200ms' }} />
          <path className="ot ot-draw" d={bugPath} pathLength={1} fill="none" stroke={C.red} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" style={{ animationDelay: '1200ms' }} />
          {G_X.map((x, i) => (
            <circle key={`c${i}`} className="ot ot-pop" cx={x} cy={gyCode(G_CODE[i])} r={11} fill="#FFFFFF" stroke={BLUE} strokeWidth={5} style={{ animationDelay: `${300 + i * 300}ms`, transformOrigin: `${x}px ${gyCode(G_CODE[i])}px` }} />
          ))}
          <path className="ot ot-fade" d={`M${G_X[2]} ${gyBug(1.0)} L${G_X[3]} ${gyBug(G_DEC)}`} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="12 11" strokeLinecap="round" style={{ animationDelay: '2500ms' }} />
          <line className="ot ot-fade" x1={G_X[3]} x2={G_X[3]} y1={gyBug(G_DEC) - 84} y2={gyBug(G_DEC) - 16} stroke={C.red} strokeWidth={2} strokeDasharray="3 4" style={{ animationDelay: '3000ms' }} />
          <circle className="ot ot-pop" cx={G_X[3]} cy={gyBug(G_DEC)} r={10} fill="#FFFFFF" stroke={C.red} strokeWidth={4} strokeDasharray="5 4" style={{ animationDelay: '2900ms', transformOrigin: `${G_X[3]}px ${gyBug(G_DEC)}px` }} />
          {G_BUG.map((b, i) => (
            <circle key={`b${i}`} className="ot ot-pop" cx={G_X[i]} cy={gyBug(b)} r={11} fill="#FFFFFF" stroke={C.red} strokeWidth={5} style={{ animationDelay: `${1300 + i * 350}ms`, transformOrigin: `${G_X[i]}px ${gyBug(b)}px` }} />
          ))}
        </svg>
        <GLabel x={G_X[0]} y={gyCode(92) - 52} color={ACC} delay={400}>92k</GLabel>
        <GLabel x={G_X[1]} y={gyCode(216) - 52} color={ACC} delay={700}>216k</GLabel>
        <GLabel x={G_X[2] - 20} y={gyCode(583) - 22} color={ACC} delay={1000} align="right">583k</GLabel>
        <GLabel x={G_X[3]} y={gyCode(731) - 54} color={ACC} delay={1300} size={34}>731k</GLabel>
        <GLabel x={G_X[0] + 24} y={gyBug(8.7) - 18} color={C.red} delay={1400} align="left">8.7</GLabel>
        <GLabel x={G_X[1] + 22} y={gyBug(1.4) + 4} color={C.red} delay={1750} align="left">1.4</GLabel>
        <GLabel x={G_X[2] - 24} y={gyBug(1.0) - 50} color={C.red} delay={2100} size={34} align="right">1.0</GLabel>
        <div className="ot ot-fade" style={{ animationDelay: '900ms', position: 'absolute', left: G_X[3] - 300, top: gyCode(731) + 150, width: 280, textAlign: 'right', fontFamily: MONO, fontSize: 19, color: ACC, lineHeight: 1.35 }}>
          lines of code
        </div>
        <div className="ot ot-fade" style={{ animationDelay: '1500ms', position: 'absolute', left: 190, top: gyBug(8.7) - 10, fontFamily: MONO, fontSize: 19, color: C.red, whiteSpace: 'nowrap' }}>
          bugs filed per 10,000 lines, each month
        </div>
        <div className="ot ot-fade" style={{ animationDelay: '3000ms', position: 'absolute', left: G_X[3] - 300, top: gyBug(G_DEC) - 168, width: 320, textAlign: 'right', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{ fontSize: 30, fontWeight: 740, letterSpacing: '-0.03em', color: C.red }}>0.23</span>
          <span style={{ fontFamily: MONO, fontSize: 16, color: C.red, lineHeight: 1.3 }}>Dec, 5 days so far<br />17 reports, most from our proofs</span>
        </div>
        <div style={{ position: 'absolute', left: 0, top: G_H + 16, width: G_W, height: 30 }}>
          <span style={{ position: 'absolute', left: G_X[0] - 60, width: 120, textAlign: 'center', fontFamily: MONO, fontSize: 19, color: C.muted }}>Sep</span>
          <span style={{ position: 'absolute', left: G_X[1] - 60, width: 120, textAlign: 'center', fontFamily: MONO, fontSize: 19, color: C.muted }}>Oct</span>
          <span style={{ position: 'absolute', left: G_X[2] - 60, width: 120, textAlign: 'center', fontFamily: MONO, fontSize: 19, color: C.muted }}>Nov</span>
          <span style={{ position: 'absolute', left: G_X[3] - 60, width: 120, textAlign: 'center', fontFamily: MONO, fontSize: 19, color: C.muted }}>5 Dec</span>
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 34 }}>
        <Big value={<Count to={8} suffix="×" delay={300} />} label="more code" sub="92k → 731k lines, Sep → Dec" delay={200} size={120} />
        <Big value={<Count to={9} suffix="×" delay={1300} />} label="fewer bugs per line" sub="8.7 → 1.0 per 10k lines, Sep → Nov" delay={1200} size={120} tone="ok" />
        <div {...rise(1600)} style={{ ...rise(1600).style, display: 'flex', alignItems: 'baseline', gap: 14, paddingTop: 16, borderTop: `1px solid ${C.line}` }}>
          <span style={{ fontSize: 44, fontWeight: 760, letterSpacing: '-0.04em', color: INK, whiteSpace: 'nowrap' }}>8 h</span>
          <span style={{ fontSize: 23, color: C.muted, lineHeight: 1.35 }}>median time to fix a reported bug</span>
        </div>
      </div>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// LAYER 1 (cont.) — the move from Python to one Rust core
// ─────────────────────────────────────────────────────────────────────────────
// Rounded to thousands from metrics/code_size.csv (rust_loc, python_loc, total_loc); `tot` is total_loc / 1000.
const MIG: { d: string; rust: number; py: number; tot: number }[] = [
  { d: '30 Sep', rust: 13, py: 79, tot: 92 },
  { d: '15 Oct', rust: 13, py: 85, tot: 99 },
  { d: '31 Oct', rust: 45, py: 171, tot: 216 },
  { d: '7 Nov', rust: 66, py: 192, tot: 258 },
  { d: '15 Nov', rust: 405, py: 17, tot: 422 },
  { d: '22 Nov', rust: 478, py: 19, tot: 497 },
  { d: '30 Nov', rust: 561, py: 21, tot: 583 },
  { d: '5 Dec', rust: 708, py: 23, tot: 731 },
];
const MIG_H = 420;
const MIG_MAX = 740;
const MIG_MIN_LABEL = 34;

const MigBar = ({ i }: { i: number }) => {
  const m = MIG[i];
  const hr = (m.rust / MIG_MAX) * MIG_H;
  const hp = (m.py / MIG_MAX) * MIG_H;
  const delay = `${150 + i * 110 + 350}ms`;
  const inner = { position: 'absolute' as const, left: 0, right: 0, textAlign: 'center' as const, fontFamily: MONO, fontSize: 19, fontWeight: 650, lineHeight: 1 };
  return (
    <div style={{ width: 92, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: MIG_H + 90 }}>
      <div style={{ position: 'relative', width: 72, display: 'flex', flexDirection: 'column' }}>
        <div className="ot ot-bar" style={{ animationDelay: `${150 + i * 110}ms`, width: 72, display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: hp, background: `repeating-linear-gradient(135deg, ${C.subtle} 0 6px, #FFFFFF 6px 11px)`, border: `1px solid ${C.subtle}`, boxSizing: 'border-box', borderRadius: '6px 6px 0 0' }} />
          <div style={{ height: hr, background: BLUE }} />
        </div>
        <div className="ot ot-fade" style={{ animationDelay: delay, position: 'absolute', inset: 0 }}>
          <span style={{ position: 'absolute', left: -14, right: -14, bottom: hp + hr + 10, textAlign: 'center', fontSize: 30, fontWeight: 740, letterSpacing: '-0.03em', color: INK, whiteSpace: 'nowrap' }}>{m.tot}k</span>
          {hp >= MIG_MIN_LABEL && (
            <span style={{ ...inner, top: (hp - 19) / 2 }}>
              <span style={{ background: '#FFFFFF', color: C.muted, padding: '2px 6px', borderRadius: 4 }}>{m.py}k</span>
            </span>
          )}
          {hr >= MIG_MIN_LABEL && (
            <span style={{ ...inner, top: hp + (hr - 19) / 2, color: '#FFFFFF' }}>{m.rust}k</span>
          )}
        </div>
      </div>
      <span style={{ marginTop: 12, fontFamily: MONO, fontSize: 17, color: C.muted, whiteSpace: 'nowrap' }}>{m.d}</span>
    </div>
  );
};

const Migration: Page = () => (
  <Frame chapter={['01', 'safe rust']} source="opentide CHANGELOG.md + crates/CHANGELOG.md, 1.0.0 · Fixed · epic #790 · PR #1020 · golden suite, tests/golden/">
    <H>The move to Rust found and fixed 255 bugs.</H>
    <Lead maxWidth={1620}>In 17 days, agents rebuilt opentide on one Rust core. Old and new ran side by side on every command until every difference was explained.</Lead>
    <div style={{ display: 'flex', gap: 80, marginTop: 'auto' }}>
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-end', borderBottom: `2px solid ${C.line2}` }}>
          <MigBar i={0} />
          <MigBar i={1} />
          <MigBar i={2} />
          <MigBar i={3} />
          <MigBar i={4} />
          <MigBar i={5} />
          <MigBar i={6} />
          <MigBar i={7} />
        </div>
        <div className="ot ot-fade" style={{ animationDelay: '900ms', position: 'absolute', left: 40, top: 40, width: 460, fontFamily: MONO, fontSize: 19, lineHeight: 1.45, color: C.muted }}>
          13 Nov: the Python engine is removed
          <br />
          <span style={{ color: INK, fontWeight: 650, fontSize: 30, fontFamily: SANS, letterSpacing: '-0.03em' }}>−202,560 lines</span>
        </div>
        <div style={{ display: 'flex', gap: 30, marginTop: 16 }}>
          <Key bg={BLUE} value="Rust" label="lines" />
          <Key bg={`repeating-linear-gradient(135deg, ${C.subtle} 0 4px, #FFFFFF 4px 7px)`} border={`1px solid ${C.subtle}`} value="Python" label="lines" />
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div {...rise(400)} style={{ ...rise(400).style, display: 'flex', flexDirection: 'column', paddingTop: 18, borderTop: `2.5px solid ${BLUE}` }}>
          <span style={{ fontSize: 150, fontWeight: 780, lineHeight: 1, letterSpacing: '-0.06em', color: ACC }}>
            <Count to={255} delay={400} />
          </span>
          <span style={{ marginTop: 10, fontSize: 28, fontWeight: 600, color: INK, letterSpacing: '-0.02em' }}>bug fixes shipped in 1.0.0</span>
        </div>
        <div {...rise(800)} style={{ ...rise(800).style, marginTop: 'auto', display: 'flex', flexDirection: 'column' }}>
          <Fact label="behaviour cases, old vs new" value="1,660" />
          <Fact label="tests, before → after" value="778 → 3,937" />
          <Fact label="lint a workspace, 5.7 s → 0.74 s" value="7.7× faster" tone="ok" />
        </div>
      </div>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// LAYER 2 — tests and coverage
// ─────────────────────────────────────────────────────────────────────────────
const CV_COLS = 44;
const CV_ROWS = 18;
const CovMap = () => {
  const cells: ReactNode[] = [];
  for (let r = 0; r < CV_ROWS; r++) {
    for (let c = 0; c < CV_COLS; c++) {
      const i = r * CV_COLS + c;
      const miss = rnd(i, 7) < 0.045;
      cells.push(
        <div
          key={i}
          className="ot ot-cell"
          style={{
            animationDelay: `${120 + c * 26 + r * 8}ms`,
            position: 'absolute',
            left: c * 20,
            top: r * 20,
            width: 16,
            height: 16,
            borderRadius: 3,
            background: miss ? C.tint : BLUE,
            opacity: miss ? 1 : 0.55 + 0.45 * rnd(i, 9),
          }}
        />,
      );
    }
  }
  return <>{cells}</>;
};

const Coverage: Page = () => (
  <Frame chapter={['02', 'tests and coverage']} source="opentide/xtask/coverage.toml · .github/workflows/coverage.yml · pyproject.toml fail_under · crates/**/tests">
    <NetTag n={2} name="tests and coverage" />
    <H>Every line runs under a test.</H>
    <Lead maxWidth={1560}>Thousands of automated tests run on every change. If a part of the code slips below its coverage floor, the change cannot merge.</Lead>
    <div style={{ display: 'flex', gap: 80, marginTop: 'auto' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ position: 'relative', width: CV_COLS * 20 - 4, height: CV_ROWS * 20 - 4 }}>
          <CovMap />
        </div>
        <div style={{ display: 'flex', gap: 30 }}>
          <Key bg={BLUE} value="" label="line run by a test" />
          <Key bg={C.tint} value="" label="line no test reaches" />
          <span style={{ fontFamily: MONO, fontSize: 18, color: C.dim }}>· illustrative</span>
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div {...rise(300)} style={{ ...rise(300).style, display: 'flex', flexDirection: 'column', paddingTop: 18, borderTop: `2.5px solid ${BLUE}` }}>
          <span style={{ fontSize: 150, fontWeight: 780, lineHeight: 1, letterSpacing: '-0.06em', color: ACC }}>
            <Count to={95} suffix="%+" delay={300} />
          </span>
          <span style={{ marginTop: 10, fontSize: 28, fontWeight: 600, color: INK, letterSpacing: '-0.02em' }}>of lines covered by tests</span>
        </div>
        <div {...rise(700)} style={{ ...rise(700).style, marginTop: 'auto', display: 'flex', flexDirection: 'column' }}>
          <Fact label="automated tests" value="7,808" />
          <Fact label="output snapshots, compared exactly" value="1,967" />
          <Fact label="floors, gated on every change" value="80–90%" sub="never loosened" />
        </div>
      </div>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// LAYER 6 — the nightly: heavy checks while the team sleeps
// ─────────────────────────────────────────────────────────────────────────────
const NX0 = 430; // px where 01:00 sits
const NPX = 132; // px per hour
const nx = (h: number) => NX0 + (h - 1) * NPX;

const NJob = ({ row, name, from, to, delay, tone, net }: { row: number; name: string; from: number; to: number; delay: number; tone?: 'ok'; net?: string }) => (
  <>
    {net && <span className="ot ot-fade" style={{ animationDelay: `${delay + 600}ms`, position: 'absolute', left: nx(to) + 16, top: row * 50 + 8, fontFamily: MONO, fontSize: 17, color: ACC, whiteSpace: 'nowrap' }}>{net}</span>}
    <span style={{ position: 'absolute', left: 0, top: row * 50 + 4, width: NX0 - 30, fontSize: 23, color: tone ? C.green : INK, fontWeight: 560, letterSpacing: '-0.015em', whiteSpace: 'nowrap' }}>{name}</span>
    <div className="ot ot-grow" style={{ animationDelay: `${delay}ms`, position: 'absolute', left: nx(from), top: row * 50 + 6, width: (to - from) * NPX, height: 28, borderRadius: 6, background: tone ? C.green : BLUE, opacity: tone ? 1 : 0.88 }} />
  </>
);

const Nightly: Page = () => (
  <Frame chapter={['06', 'nightly checks']} source="opentide/.github/workflows/nightly.yml (from ci.yml, 01:11 UTC) · engine-fuzz.yml · coverage.yml · bench.yml · oracle.yml">
    <NetTag n={6} name="nightly heavy checks" />
    <H>While the team sleeps, 99 jobs go hunting.</H>
    <Lead maxWidth={1560}>The checks too slow for every change run every night, on every operating system. By morning their findings are issues, and agents are fixing them.</Lead>
    <div style={{ position: 'relative', marginTop: 'auto', height: 500 }}>
      <div style={{ position: 'absolute', left: NX0, right: 0, top: 0, height: 30 }}>
        <span style={{ position: 'absolute', left: nx(1) - NX0, fontFamily: MONO, fontSize: 18, color: C.muted }}>01:00</span>
        <span style={{ position: 'absolute', left: nx(3) - NX0, fontFamily: MONO, fontSize: 18, color: C.muted }}>03:00</span>
        <span style={{ position: 'absolute', left: nx(5) - NX0, fontFamily: MONO, fontSize: 18, color: C.muted }}>05:00</span>
        <span style={{ position: 'absolute', left: nx(7) - NX0, fontFamily: MONO, fontSize: 18, color: C.muted }}>07:00</span>
        <span style={{ position: 'absolute', left: nx(9) - NX0, fontFamily: MONO, fontSize: 18, color: C.muted }}>09:00</span>
      </div>
      <div style={{ position: 'absolute', left: nx(1), top: 34, bottom: 0, borderLeft: `1px solid ${C.line}` }} />
      <div style={{ position: 'absolute', left: nx(3), top: 34, bottom: 0, borderLeft: `1px solid ${C.line}` }} />
      <div style={{ position: 'absolute', left: nx(5), top: 34, bottom: 0, borderLeft: `1px solid ${C.line}` }} />
      <div style={{ position: 'absolute', left: nx(7), top: 34, bottom: 0, borderLeft: `1px solid ${C.line}` }} />
      <div style={{ position: 'absolute', left: nx(9), top: 34, bottom: 0, borderLeft: `1px solid ${C.line}` }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 52 }}>
        <NJob row={0} name="All tests on macOS and Windows" from={1.2} to={1.9} delay={150} net="layer: tests" />
        <NJob row={1} name="Coverage floor of every crate" from={1.2} to={2.0} delay={230} net="layer: tests and coverage" />
        <NJob row={2} name="Budgets: time, memory, drift" from={1.2} to={1.8} delay={310} net="layer: budgets" />
        <NJob row={3} name="Against the vendors' own parsers" from={1.2} to={2.1} delay={390} net="same answer as the vendor" />
        <NJob row={4} name="10,000 editor sessions replayed" from={1.3} to={2.0} delay={470} net="language server" />
        <NJob row={5} name="Fuzzing: 20 targets" from={1.3} to={2.6} delay={550} net="layer: fuzzing · 10 min a target" />
        <NJob row={6} name="Mutation testing, 12 machines" from={1.4} to={3.9} delay={630} net="layer: mutation testing" />
        <NJob row={7} name="Findings fixed by agents" from={7} to={9.25} delay={1100} tone="ok" />
      </div>
      <span className="ot ot-fade" style={{ animationDelay: '1500ms', position: 'absolute', right: 0, top: 52 + 7 * 50 - 40, fontFamily: MONO, fontSize: 18, color: C.green }}>
        all closed by 09:15
      </span>
      <span style={{ position: 'absolute', left: 0, bottom: 0, fontFamily: MONO, fontSize: 17, color: C.dim }}>times UTC, approximate · last night's run, 5 Dec 2026</span>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// BY THE NUMBERS
// ─────────────────────────────────────────────────────────────────────────────
const Tile = ({ value, label, net, delay }: { value: ReactNode; label: string; net: string; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 18, borderTop: `2.5px solid ${BLUE}` }}>
    <span style={{ fontFamily: MONO, fontSize: 17, color: C.dim }}>{net}</span>
    <span style={{ fontSize: 112, fontWeight: 780, lineHeight: 1, letterSpacing: '-0.05em', color: ACC, whiteSpace: 'nowrap' }}>{value}</span>
    <span style={{ fontSize: 24, lineHeight: 1.35, color: INK, fontWeight: 540, letterSpacing: '-0.015em' }}>{label}</span>
  </div>
);

const Numbers: Page = () => (
  <Frame chapter={['08', 'by the numbers']} source="opentide repository, 5 Dec 2026 · CHANGELOG.md · nightly run 47460346599 · Verus epics #2587, #2710">
    <H>Seven layers, by the numbers.</H>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', columnGap: 56, rowGap: 96, marginTop: 84 }}>
      <Tile net="safe rust" value="0" label="lines of unsafe code" delay={100} />
      <Tile net="tests" value="7,808" label="automated tests on every change" delay={180} />
      <Tile net="mutation testing" value="1,047" label="test blind spots found and closed" delay={260} />
      <Tile net="fuzzing" value="20" label="fuzz targets, every night" delay={340} />
      <Tile net="budgets" value="± 3%" label="CPU instructions allowed per change" delay={420} />
      <Tile net="nightly checks" value="99" label="heavy jobs, every night" delay={500} />
      <Tile net="formal proof" value="2,047" label="proved guarantees in the code" delay={580} />
      <Tile net="formal proof" value="57" label="real bugs found by proving" delay={660} />
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// LAYER 1 (deeper) — why safe Rust is sound: seven design decisions, one illustration each
// ─────────────────────────────────────────────────────────────────────────────
const IW = 356; // illustration width
const IH = 120; // illustration height

type ITone = 'line' | 'soft' | 'bad' | 'ghost';
const IB = ({ x, y, w, h = 36, tone = 'line', delay, cls = 'ot-pop', from, children }: { x: number; y: number; w: number; h?: number; tone?: ITone; delay: number; cls?: string; from?: number; children: ReactNode }) => (
  <div
    className={`ot ${cls}`}
    style={{
      animationDelay: `${delay}ms`,
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      borderRadius: 8,
      fontFamily: MONO,
      fontSize: 16,
      whiteSpace: 'nowrap',
      color: tone === 'bad' ? C.red : tone === 'ghost' ? C.dim : ACC,
      background: tone === 'soft' ? C.tint : tone === 'bad' ? C.redSoft : '#FFFFFF',
      border: `1.5px ${tone === 'bad' || tone === 'ghost' ? 'dashed' : 'solid'} ${tone === 'bad' ? C.redLine : tone === 'ghost' ? C.line2 : C.blueLine}`,
      ...(from !== undefined ? ({ '--from': `${from}px` } as CSSProperties) : {}),
    }}
  >
    {children}
  </div>
);

const Wires = ({ paths }: { paths: { d: string; delay: number; bad?: boolean }[] }) => (
  <svg width={IW} height={IH} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
    {paths.map((p, i) => (
      <path key={i} className="ot ot-draw" pathLength={1} d={p.d} fill="none" stroke={p.bad ? C.red : BLUE} strokeWidth={2} strokeOpacity={p.bad ? 0.8 : 0.55} style={{ animationDelay: `${p.delay}ms`, animationDuration: '0.8s' }} />
    ))}
  </svg>
);

// 1. Ownership: the value moves from a to b; a can no longer touch it.
const IllOwn = ({ d }: { d: number }) => (
  <>
    <Wires paths={[{ d: 'M64 60 L128 60', delay: d + 200 }, { d: 'M228 60 L292 60', delay: d + 1100 }]} />
    <IB x={0} y={42} w={64} delay={d}>a</IB>
    <div className="ot ot-grow" style={{ animationDelay: `${d + 1300}ms`, position: 'absolute', left: 8, top: 59, width: 48, borderTop: `2.5px solid ${C.red}` }} />
    <IB x={128} y={36} w={100} h={48} tone="soft" delay={d + 100}>rule</IB>
    <IB x={292} y={42} w={64} delay={d + 1000}>b</IB>
    <span className="ot ot-fade" style={{ animationDelay: `${d + 1400}ms`, position: 'absolute', left: 0, top: 94, fontFamily: MONO, fontSize: 14, color: C.dim }}>moved: a can't use it</span>
    <span className="ot ot-fade" style={{ animationDelay: `${d + 1400}ms`, position: 'absolute', right: 0, top: 94, fontFamily: MONO, fontSize: 14, color: C.dim }}>one owner</span>
  </>
);

// 2. Borrowing: many readers, or one writer, never both.
const IllBorrow = ({ d }: { d: number }) => (
  <>
    <Wires
      paths={[
        { d: 'M76 17 L140 56', delay: d + 200 },
        { d: 'M76 60 L140 60', delay: d + 300 },
        { d: 'M76 103 L140 64', delay: d + 400 },
        { d: 'M216 60 L280 60', delay: d + 900, bad: true },
      ]}
    />
    <IB x={0} y={0} w={76} h={34} delay={d}>read</IB>
    <IB x={0} y={43} w={76} h={34} delay={d + 100}>read</IB>
    <IB x={0} y={86} w={76} h={34} delay={d + 200}>read</IB>
    <IB x={140} y={36} w={76} h={48} tone="soft" delay={d}>list</IB>
    <IB x={280} y={43} w={76} h={34} tone="bad" delay={d + 800}>write</IB>
    <div className="ot ot-pop" style={{ animationDelay: `${d + 1300}ms`, position: 'absolute', left: 236, top: 48, width: 24, height: 24, borderRadius: 999, background: '#FFFFFF', border: `1.5px solid ${C.redLine}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon name="x" size={14} color={C.red} stroke={2.6} />
    </div>
  </>
);

// 3. No null: Option has two cases, and the code must handle both.
const IllOption = ({ d }: { d: number }) => (
  <>
    <Wires paths={[{ d: 'M136 60 C166 60 166 21 196 21', delay: d + 300 }, { d: 'M136 60 C166 60 166 99 196 99', delay: d + 500 }]} />
    <IB x={0} y={38} w={136} h={44} tone="soft" delay={d}>Option&lt;Rule&gt;</IB>
    <IB x={196} y={4} w={160} h={34} delay={d + 600}>Some → use it</IB>
    <IB x={196} y={82} w={160} h={34} delay={d + 800}>None → say so</IB>
  </>
);

// 4. Errors are values: a failure comes back as data the caller must open.
const IllResult = ({ d }: { d: number }) => (
  <>
    <Wires paths={[{ d: 'M84 60 L118 60', delay: d + 300 }, { d: 'M246 60 L280 60', delay: d + 900 }]} />
    <IB x={0} y={42} w={84} delay={d}>load()</IB>
    <div className="ot ot-pop" style={{ animationDelay: `${d + 500}ms`, position: 'absolute', left: 118, top: 30, width: 128, height: 60, display: 'flex', flexDirection: 'column', borderRadius: 8, border: `1.5px solid ${C.blueLine}`, overflow: 'hidden', fontFamily: MONO, fontSize: 15 }}>
      <span style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: ACC, background: C.tint }}>Ok(file)</span>
      <span style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.red, background: C.redSoft, borderTop: `1px solid ${C.line2}` }}>Err(why)</span>
    </div>
    <IB x={280} y={36} w={76} h={48} tone="soft" delay={d + 1000}>caller</IB>
    <span className="ot ot-fade" style={{ animationDelay: `${d + 1200}ms`, position: 'absolute', left: 118, top: 98, width: 238, textAlign: 'center', fontFamily: MONO, fontSize: 14, color: C.dim }}>must handle both</span>
  </>
);

// 5. Exhaustive match: a forgotten case stops the build.
const IllMatch = ({ d }: { d: number }) => (
  <>
    <Wires
      paths={[
        { d: 'M130 60 C163 60 163 17 196 17', delay: d + 200 },
        { d: 'M130 60 L196 60', delay: d + 400 },
        { d: 'M130 60 C163 60 163 103 196 103', delay: d + 900, bad: true },
      ]}
    />
    <IB x={0} y={38} w={130} h={44} tone="soft" delay={d}>match status</IB>
    <IB x={196} y={0} w={160} h={34} delay={d + 300}>Active</IB>
    <IB x={196} y={43} w={160} h={34} delay={d + 500}>Draft</IB>
    <IB x={196} y={86} w={160} h={34} tone="bad" delay={d + 1000}>
      Deprecated?
    </IB>
  </>
);

// 6. Immutable by default: data is locked unless the code says mut.
const IllMut = ({ d }: { d: number }) => (
  <>
    <IB x={0} y={30} w={108} h={60} delay={d}>
      <Icon name="lock" size={18} color={ACC} />
      rule
    </IB>
    <IB x={124} y={30} w={108} h={60} delay={d + 200}>
      <Icon name="lock" size={18} color={ACC} />
      limits
    </IB>
    <IB x={248} y={30} w={108} h={60} tone="soft" delay={d + 500}>
      <Icon name="editor" size={18} color={ACC} />
      mut n
    </IB>
    <span className="ot ot-fade" style={{ animationDelay: `${d + 800}ms`, position: 'absolute', right: 0, top: 98, fontFamily: MONO, fontSize: 14, color: C.dim }}>only this one can change</span>
  </>
);

// 7. Traits, not inheritance: behaviour snaps on as small pieces.
const IllTraits = ({ d }: { d: number }) => (
  <>
    <IB x={0} y={20} w={108} h={40} cls="ot-drop" from={-60} delay={d + 200}>Parse</IB>
    <IB x={124} y={20} w={108} h={40} cls="ot-drop" from={-60} delay={d + 450}>Validate</IB>
    <IB x={248} y={20} w={108} h={40} cls="ot-drop" from={-60} delay={d + 700}>Deploy</IB>
    <IB x={0} y={70} w={356} h={40} tone="soft" cls="ot-fade" delay={d}>struct Rule</IB>
  </>
);

const Concept = ({ title, text, stops, delay, children }: { title: string; text: ReactNode; stops: string; delay: number; children: ReactNode }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, display: 'flex', flexDirection: 'column', gap: 10, padding: '20px 22px 18px', border: `1.5px solid ${C.line2}`, borderRadius: 18, background: '#FFFFFF', minWidth: 0 }}>
    <div style={{ position: 'relative', width: IW, height: IH, marginBottom: 6 }}>{children}</div>
    <span style={{ fontSize: 27, fontWeight: 720, letterSpacing: '-0.025em', color: INK }}>{title}</span>
    <span style={{ fontSize: 19.5, lineHeight: 1.38, color: C.muted, letterSpacing: '-0.005em', flex: 1 }}>{text}</span>
    <span style={{ display: 'flex', alignItems: 'center', gap: 9, fontFamily: MONO, fontSize: 16, color: C.green }}>
      <Icon name="x" size={16} color={C.green} stroke={2.6} />
      {stops}
    </span>
  </div>
);

const RustDesign: Page = () => (
  <Frame chapter={['01', 'safe rust']} source="The Rust Reference · doc.rust-lang.org/book (ownership, borrowing, Option, Result, match, mut, traits, Send/Sync)">
    <H>Rust was designed so that mistakes don't compile.</H>
    <Lead maxWidth={1640}>Seven rules in the language do a reviewer's work, on every line, every time.</Lead>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22, marginTop: 'auto' }}>
      <Concept title="Ownership" text="One owner per value. Hand it on and the old name can't touch it." stops="use-after-free, double free" delay={100}>
        <IllOwn d={300} />
      </Concept>
      <Concept title="Borrowing" text="Many readers, or one writer. Never both, even across threads." stops="data races" delay={180}>
        <IllBorrow d={500} />
      </Concept>
      <Concept title="No null" text={<>A value that may be missing is an <M>Option</M>. Both cases must be handled.</>} stops="null-pointer crashes" delay={260}>
        <IllOption d={700} />
      </Concept>
      <Concept title="Errors are values" text={<>A failure comes back as a <M>Result</M>. Nothing is thrown past the caller.</>} stops="silent failures" delay={340}>
        <IllResult d={900} />
      </Concept>
      <Concept title="Exhaustive match" text="Every case must be handled. Add one and the compiler lists each place to update." stops="forgotten cases" delay={420}>
        <IllMatch d={1100} />
      </Concept>
      <Concept title="Immutable by default" text={<>Data is locked. It changes only where the code says <M>mut</M>.</>} stops="surprise side effects" delay={500}>
        <IllMut d={1300} />
      </Concept>
      <Concept title="Traits, not inheritance" text="Behaviour snaps on as small pieces, not down a class tree." stops="fragile hierarchies" delay={580}>
        <IllTraits d={1500} />
      </Concept>
      <div {...rise(660)} style={{ ...rise(660).style, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '26px 26px 22px', borderRadius: 18, background: BLUE, color: '#FFFFFF' }}>
        <span style={{ fontFamily: MONO, fontSize: 17, opacity: 0.75 }}>all seven</span>
        <span style={{ fontSize: 34, fontWeight: 740, letterSpacing: '-0.03em', lineHeight: 1.18 }}>Checked when the code is built, not when it runs.</span>
        <span style={{ fontSize: 20, lineHeight: 1.4, opacity: 0.85 }}>No cost in production, and a mistake surfaces in seconds, while the agent is still at work.</span>
      </div>
    </div>
  </Frame>
);

// The compiler as a reviewer: three real compiler errors (rustc 1.99.1).
type ELine = { t: string; k?: 'err' | 'note' | 'dim' };
const ErrTerm = ({ lines }: { lines: ELine[] }) => (
  <div style={{ background: NV.bg, border: `1px solid ${NV.line}`, borderRadius: 14, display: 'flex', flexDirection: 'column' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', background: NV.head, borderBottom: `1px solid ${NV.line}`, borderRadius: '14px 14px 0 0', fontFamily: MONO, fontSize: 15, color: NV.muted }}>
      <Icon name="terminal" size={16} color={NV.foam} />
      <span>cargo build</span>
      <span style={{ marginLeft: 'auto', color: NV.dim }}>rustc 1.99.1</span>
    </div>
    <div style={{ padding: '12px 16px', fontFamily: MONO, fontSize: 17, lineHeight: 1.55, whiteSpace: 'pre', fontVariantLigatures: 'none' }}>
      {lines.map((l, i) => (
        <div key={i} style={{ color: l.k === 'err' ? NV.bad : l.k === 'note' ? NV.foam : l.k === 'dim' ? NV.dim : NV.ink, fontWeight: l.k === 'err' ? 600 : 400 }}>
          {l.t}
        </div>
      ))}
    </div>
  </div>
);

const Caught = ({ title, kind, code, lines, delay }: { title: string; kind: string; code: string; lines: ELine[]; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, flex: 1, display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <span style={{ fontFamily: MONO, fontSize: 18, color: ACC }}>{kind}</span>
      <span style={{ fontSize: 30, fontWeight: 720, letterSpacing: '-0.025em', color: INK }}>{title}</span>
    </div>
    <Code lang="rust" code={code} size={17} lh={1.5} style={{ height: 196 }} />
    <ErrTerm lines={lines} />
  </div>
);

const Compiler: Page = () => (
  <Frame chapter={['01', 'safe rust']} source="real compiler output: rustc 1.99.1 (the workspace's pinned toolchain), --edition 2024 · errors E0599, E0499, E0004">
    <H>The compiler is the first reviewer.</H>
    <Lead maxWidth={1640}>Three classic bugs. In many languages each one ships and fails in production. In Rust, none of them builds.</Lead>
    <div style={{ display: 'flex', gap: 36, marginTop: 36 }}>
      <Caught
        kind="no null"
        title="A host with no owner"
        delay={100}
        code={`let owner = owner_of("srv-01");
// owner may be missing
println!("{}", owner.to_uppercase());`}
        lines={[
          { t: 'error[E0599]: no method named', k: 'err' },
          { t: '  `to_uppercase` found for enum', k: 'err' },
          { t: '  `Option<T>` in the current scope', k: 'err' },
          { t: 'note: the method `to_uppercase`', k: 'note' },
          { t: '  exists on the type `String`', k: 'note' },
        ]}
      />
      <Caught
        kind="thread safety"
        title="Two threads, one list"
        delay={250}
        code={`let mut alerts = Vec::new();
let worker = thread::spawn(
    || alerts.push("lsass access"));
alerts.push("procdump");`}
        lines={[
          { t: 'error[E0499]: cannot borrow `alerts`', k: 'err' },
          { t: '  as mutable more than once at a time', k: 'err' },
          { t: '5 |     alerts.push("procdump");', k: 'dim' },
          { t: '  |     ^^^^^^ second mutable borrow', k: 'note' },
          { t: '  |            occurs here', k: 'note' },
        ]}
      />
      <Caught
        kind="exhaustive match"
        title="A status nobody handled"
        delay={400}
        code={`enum Status { Experimental, Staging,
              Production, Deprecated }
match s {
    Status::Experimental => false,
    Status::Staging => true,
    Status::Production => true,
}`}
        lines={[
          { t: 'error[E0004]: non-exhaustive patterns:', k: 'err' },
          { t: '  `Status::Deprecated` not covered', k: 'err' },
          { t: '3 |     match s {', k: 'dim' },
          { t: '  |           ^ pattern', k: 'note' },
          { t: '  |  `Status::Deprecated` not covered', k: 'note' },
        ]}
      />
    </div>
    <div {...rise(700)} style={{ ...rise(700).style, marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 18, fontSize: 26, color: C.muted, letterSpacing: '-0.01em' }}>
      <Icon name="agent" size={30} color={BLUE} />
      <span>
        For an agent this is the perfect loop: an exact message, a line number and often the fix, <A>seconds after writing the bug</A>.
      </span>
    </div>
  </Frame>
);

// Data-Oriented Programming, shown on opentide's own tree (ADR 0019): the same seven-node
// document as objects linked by pointers, then as one arena of flat records.
// The document both panels hold: name: Brute force / tags: [t1, t2].
const HEAP: { id: number; x: number; y: number; w: number; v: string }[] = [
  { id: 0, x: 300, y: 6, w: 120, v: 'map' },
  { id: 1, x: 24, y: 104, w: 120, v: '"name"' },
  { id: 2, x: 540, y: 52, w: 170, v: '"Brute force"' },
  { id: 3, x: 120, y: 226, w: 120, v: '"tags"' },
  { id: 4, x: 420, y: 150, w: 120, v: 'seq' },
  { id: 5, x: 590, y: 232, w: 120, v: '"t1"' },
  { id: 6, x: 300, y: 252, w: 120, v: '"t2"' },
];
const HEAP_EDGES: [number, number][] = [[0, 1], [0, 2], [0, 3], [0, 4], [4, 5], [4, 6]];
const HB_H = 50;

const HeapPicture = () => {
  const c = (i: number) => ({ x: HEAP[i].x + HEAP[i].w / 2, y: HEAP[i].y + HB_H / 2 });
  return (
    <div style={{ position: 'relative', width: 730, height: 304, borderRadius: 12, background: `radial-gradient(${C.line2} 1.1px, transparent 1.3px) 0 0 / 22px 22px` }}>
      <svg width={730} height={304} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <defs>
          <marker id="ptr" viewBox="0 0 10 10" refX={9} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={C.muted} />
          </marker>
        </defs>
        {HEAP_EDGES.map(([f, t], i) => {
          const A = c(f);
          const B = c(t);
          const mx = (A.x + B.x) / 2 + (i % 2 ? 40 : -40);
          const my = (A.y + B.y) / 2 - 20;
          return <path key={i} className="ot ot-draw" style={{ animationDelay: `${600 + i * 120}ms` }} d={`M${A.x} ${A.y} Q${mx} ${my} ${B.x} ${B.y}`} stroke={C.muted} strokeWidth={1.6} fill="none" strokeDasharray="5 4" markerEnd="url(#ptr)" />;
        })}
      </svg>
      {HEAP.map((n) => (
        <div key={n.id} className="ot ot-pop" style={{ animationDelay: `${150 + n.id * 70}ms`, position: 'absolute', left: n.x, top: n.y, width: n.w, height: HB_H, borderRadius: 9, border: `1.5px solid ${C.muted}`, background: '#FFFFFF', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box' }}>
          <span style={{ fontFamily: MONO, fontSize: 16, fontWeight: 600, color: INK }}>{n.v}</span>
          <span style={{ fontFamily: MONO, fontSize: 12, color: C.dim }}>Arc&lt;Node&gt; #{n.id}</span>
        </div>
      ))}
    </div>
  );
};

const RECS: [string, string][] = [
  ['map', 'kids 0–3'],
  ['str', '"name"'],
  ['str', '"Brute force"'],
  ['str', '"tags"'],
  ['seq', 'kids 4–5'],
  ['str', '"t1"'],
  ['str', '"t2"'],
];
const KIDS = [1, 2, 3, 4, 5, 6];
const TEXT = ['name', 'Brute force', 'tags', 't1', 't2'];
const AX = 76; // where the buffers start, after their labels
const RW = 92; // a record's width

const ArenaPicture = () => (
  <div style={{ position: 'relative', width: 730, height: 304 }}>
    <svg width={730} height={304} style={{ position: 'absolute', inset: 0 }}>
      <path className="ot ot-draw" style={{ animationDelay: '1300ms' }} d={`M${AX + RW / 2 - 4} 96 C${AX + 40} 132 ${AX + 140} 124 ${AX + 140} 152`} stroke={BLUE} strokeWidth={2} fill="none" />
      <path className="ot ot-draw" style={{ animationDelay: '1450ms' }} d={`M${AX + 4 * RW + RW / 2 - 4} 96 C${AX + 4 * RW + 40} 128 ${AX + 4 * 66 + 66} 124 ${AX + 4 * 66 + 66} 152`} stroke={BLUE} strokeWidth={2} fill="none" />
    </svg>
    <span style={{ position: 'absolute', left: 0, top: 26, fontFamily: MONO, fontSize: 15, color: ACC }}>recs</span>
    <span style={{ position: 'absolute', left: 0, top: 166, fontFamily: MONO, fontSize: 15, color: ACC }}>kids</span>
    <span style={{ position: 'absolute', left: 0, top: 248, fontFamily: MONO, fontSize: 15, color: ACC }}>text</span>
    <div style={{ position: 'absolute', left: AX, top: 0, display: 'flex' }}>
      {RECS.map(([k, p], i) => (
        <div key={i} className="ot ot-fade" style={{ animationDelay: `${700 + i * 80}ms`, width: RW, height: 92, boxSizing: 'border-box', border: `1.5px solid ${BLUE}`, marginLeft: i ? -1.5 : 0, background: i === 0 || i === 4 ? C.blueSoft : '#FFFFFF', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 2, borderRadius: i === 0 ? '8px 0 0 8px' : i === RECS.length - 1 ? '0 8px 8px 0' : 0 }}>
          <span style={{ fontFamily: MONO, fontSize: 12, color: C.dim }}>{i}</span>
          <span style={{ fontFamily: MONO, fontSize: 16, fontWeight: 650, color: ACC }}>{k}</span>
          <span style={{ fontFamily: MONO, fontSize: 12, color: INK, whiteSpace: 'nowrap' }}>{p.length > 10 ? `${p.slice(0, 8)}…"` : p}</span>
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: AX, top: 152, display: 'flex' }}>
      {KIDS.map((k, j) => (
        <div key={j} className="ot ot-fade" style={{ animationDelay: `${1300 + j * 60}ms`, width: 66, height: 46, boxSizing: 'border-box', border: `1.5px solid ${BLUE}`, marginLeft: j === 0 ? 0 : j === 4 ? 14 : -1.5, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 18, color: INK, borderRadius: j === 0 || j === 4 ? '8px 0 0 8px' : j === 3 || j === 5 ? '0 8px 8px 0' : 0 }}>
          {k}
        </div>
      ))}
      <span style={{ marginLeft: 16, alignSelf: 'center', fontFamily: MONO, fontSize: 13, color: C.dim, lineHeight: 1.35 }}>
        ids,
        <br />
        not pointers
      </span>
    </div>
    <div className="ot ot-fade" style={{ animationDelay: '1600ms', position: 'absolute', left: AX, top: 236, display: 'flex', border: `1.5px solid ${BLUE}`, borderRadius: 8, overflow: 'hidden' }}>
      {TEXT.map((t, i) => (
        <span key={i} style={{ padding: '10px 9px', fontFamily: MONO, fontSize: 18, color: INK, borderLeft: i ? `1px dashed ${C.blueLine}` : 'none', whiteSpace: 'pre' }}>{t}</span>
      ))}
    </div>
  </div>
);

const MemPanel = ({ title, tag, accent, picture, chips, delay }: { title: string; tag: string; accent?: boolean; picture: ReactNode; chips: string[]; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, flex: 1, minWidth: 0, padding: '18px 24px 18px', borderRadius: 18, border: `1.5px solid ${accent ? BLUE : C.line2}`, background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 14 }}>
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
      <span style={{ fontSize: 29, fontWeight: 740, letterSpacing: '-0.025em', color: accent ? ACC : INK }}>{title}</span>
      <span style={{ fontFamily: MONO, fontSize: 15, color: C.dim }}>{tag}</span>
    </div>
    {picture}
    <div style={{ display: 'flex', gap: 10 }}>
      {chips.map((c) => (
        <span key={c} style={{ padding: '6px 12px', borderRadius: 8, fontFamily: MONO, fontSize: 16, color: accent ? ACC : C.muted, background: accent ? C.blueSoft : C.paper, border: `1px solid ${accent ? C.blueLine : C.line}` }}>{c}</span>
      ))}
    </div>
  </div>
);

const DataNotObjects: Page = () => (
  <Frame chapter={['01', 'safe rust']} source="opentide/docs/internal/adr/0019-node-arena.md (bench: 1,100 rule files, measured) · crates/opentide-core/src/tree/arena.rs (Nodes; proved #2605)">
    <H>Data-Oriented Programming: design the data first.</H>
    <Lead maxWidth={1700}>Every rule file becomes a tree in memory. The same tree, held two ways: as objects, and as data.</Lead>
    <div style={{ display: 'flex', gap: 40, marginTop: 26 }}>
      <MemPanel
        title="Objects linked by pointers"
        tag="the OOP way · opentide's tree until ADR 0019"
        delay={100}
        picture={<HeapPicture />}
        chips={['1 allocation per node', 'follow pointers', 'changed in place']}
      />
      <MemPanel
        title="One arena of plain records"
        tag="data-oriented · opentide today"
        accent
        delay={250}
        picture={<ArenaPicture />}
        chips={['3 buffers per file', 'side by side', 'built once, never changed']}
      />
    </div>
    <div style={{ display: 'flex', gap: 44, marginTop: 'auto', alignItems: 'stretch' }}>
      <Big value="155,747 → 3,300" label="allocations, 1,100 rule files" delay={1700} size={48} />
      <Big value="18.1 → 11.1 MB" label="memory to hold them" delay={1800} size={48} />
      <Big value="0.7 → 0.45 s" label="to load an 8 MB file" delay={1900} size={48} />
      <div {...rise(2000)} style={{ ...rise(2000).style, flex: 1, display: 'flex', flexDirection: 'column', gap: 6, paddingTop: 14, borderTop: `2.5px solid ${BLUE}` }}>
        <span style={{ fontFamily: MONO, fontSize: 16, color: ACC }}>proved with Verus</span>
        <span style={{ fontSize: 21, lineHeight: 1.35, color: INK }}>Every child id is lower than its parent's, so no cycle; every range is in bounds.</span>
      </div>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// LAYER 7 (deeper) — what a proof says, and how Verus checks it
// ─────────────────────────────────────────────────────────────────────────────
const Callout = ({ top, tag, children, delay }: { top: number; tag: string; children: ReactNode; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, position: 'absolute', left: 0, top, width: 560, display: 'flex', gap: 18 }}>
    <div style={{ width: 4, borderRadius: 2, background: BLUE, flex: '0 0 auto' }} />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <span style={{ fontFamily: MONO, fontSize: 18, color: ACC }}>{tag}</span>
      <span style={{ fontSize: 27, lineHeight: 1.38, color: INK, letterSpacing: '-0.015em' }}>{children}</span>
    </div>
  </div>
);

const VerusPromise: Page = () => (
  <Frame chapter={['07', 'formal proof']} source="opentide/crates/opentide-core/src/mask.rs (scrub, #2632) · used by the redactor, opentide share, connectors and recordings">
    <H>A promise, written next to the code.</H>
    <Lead maxWidth={1640}>
      Every log, report and recording opentide writes passes through one function that hides secrets. Its contract says what it must do <A>for every possible input</A>.
    </Lead>
    <div style={{ display: 'flex', gap: 64, marginTop: 40 }}>
      <div {...fade(100)} style={{ ...fade(100).style, width: 1056 }}>
        <Code
          lang="rust"
          size={21}
          lh={1.62}
          title={
            <>
              <Icon name="lock" size={18} color={C.muted} /> crates/opentide-core/src/mask.rs
            </>
          }
          tag="excerpt · comments added"
          marks={[
            { t: 'ensures', bg: BLUE, fg: '#FFFFFF' },
          ]}
          code={`pub fn scrub(text: &[u8], secrets: &[&[u8]], mask: &[u8])
    -> (out: Vec<u8>)
    ensures
        // text that holds no secret comes back unchanged
        !has_occurrence(text@, sv(secrets))
            ==> out@ == text@,
        // no secret is left in what opentide writes
        !made_of_mask(sv(secrets), mask@)
            ==> !has_occurrence(out@, sv(secrets)),
{ … }`}
        />
      </div>
      <div style={{ position: 'relative', flex: 1 }}>
        <Callout top={0} tag="ensures" delay={400}>
          What the function guarantees back. Verus must prove it holds for <b>every</b> text and list of secrets.
        </Callout>
        <Callout top={190} tag="the old code" delay={650}>
          Replaced secrets one by one. Two overlapping secrets could leave part of a password in clear.
        </Callout>
        <Callout top={360} tag="now" delay={900}>
          A leak like that would make the proof fail, and the build with it.
        </Callout>
      </div>
    </div>
  </Frame>
);

const VStage = ({ n, icon, title, sub, delay, tone }: { n: string; icon: IconName; title: string; sub: string; delay: number; tone?: 'ok' | 'bad' }) => {
  const col = tone === 'ok' ? C.green : tone === 'bad' ? C.red : BLUE;
  return (
    <div {...rise(delay)} style={{ ...rise(delay).style, flex: 1, display: 'flex', flexDirection: 'column', gap: 8, padding: '18px 20px', borderRadius: 16, border: `1.5px solid ${tone ? (tone === 'ok' ? C.greenLine : C.redLine) : C.line2}`, background: tone === 'ok' ? C.greenSoft : tone === 'bad' ? C.redSoft : '#FFFFFF' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Icon name={icon} size={30} color={col} />
        <span style={{ fontFamily: MONO, fontSize: 16, color: C.dim }}>{n}</span>
      </div>
      <span style={{ fontSize: 25, fontWeight: 700, letterSpacing: '-0.02em', color: tone ? col : INK }}>{title}</span>
      <span style={{ fontSize: 20, lineHeight: 1.35, color: C.muted }}>{sub}</span>
    </div>
  );
};

const Legend = ({ word, children, delay }: { word: string; children: ReactNode; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, display: 'flex', flexDirection: 'column', gap: 4, padding: '13px 0', borderTop: `1px solid ${C.line}` }}>
    <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 600, color: ACC }}>{word}</span>
    <span style={{ fontSize: 23, lineHeight: 1.35, color: C.muted }}>{children}</span>
  </div>
);

const VerusHow: Page = () => (
  <Frame chapter={['07', 'formal proof']} source="opentide/crates/opentide-core/src/mask.rs (matches_here) · .agents/skills/verus · docs/internal/proofs.md · cargo xtask verify">
    <H>How Verus checks a proof.</H>
    <div style={{ display: 'flex', alignItems: 'stretch', gap: 14, marginTop: 34 }}>
      <VStage n="1" icon="doc" title="Code + contract" sub="Rust, with what it promises" delay={100} />
      <Icon name="arrow" size={26} color={C.dim} style={{ alignSelf: 'center' }} />
      <VStage n="2" icon="engine" title="Verus" sub="turns each promise into logic" delay={220} />
      <Icon name="arrow" size={26} color={C.dim} style={{ alignSelf: 'center' }} />
      <VStage n="3" icon="cpu" title="Z3 solver" sub="checks it for every input" delay={340} />
      <Icon name="arrow" size={26} color={C.dim} style={{ alignSelf: 'center' }} />
      <VStage n="4a" icon="check" title="Proved" sub="proof erased, normal build" tone="ok" delay={460} />
      <VStage n="4b" icon="x" title="Not proved" sub="build fails on the clause" tone="bad" delay={580} />
    </div>
    <div style={{ display: 'flex', gap: 56, marginTop: 34 }}>
      <div {...fade(500)} style={{ ...fade(500).style, width: 1080 }}>
        <Code
          lang="rust"
          size={19}
          lh={1.5}
          title={
            <>
              <Icon name="doc" size={18} color={C.muted} /> crates/opentide-core/src/mask.rs
            </>
          }
          tag="excerpt"
          marks={[
            { t: 'requires', bg: BLUE, fg: '#FFFFFF' },
            { t: 'ensures', bg: BLUE, fg: '#FFFFFF' },
            { t: 'invariant', bg: BLUE, fg: '#FFFFFF' },
            { t: 'decreases', bg: BLUE, fg: '#FFFFFF' },
          ]}
          code={`/// Whether \`pat\` occurs in \`s\` at \`i\`.
fn matches_here(s: &[u8], pat: &[u8], i: usize) -> (r: bool)
    requires
        i <= s.len(),
    ensures
        r == (pat@.len() <= s@.len() - i
              && s@.subrange(i as int, (i + pat.len()) as int) == pat@),
{
    …
    while k < pat.len()
        invariant
            forall|j: int| 0 <= j < k ==> s@[i as int + j] == pat@[j],
        decreases pat.len() - k,
    { … }
}`}
        />
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Legend word="requires" delay={700}>what the caller must promise</Legend>
        <Legend word="ensures" delay={800}>what the function promises back</Legend>
        <Legend word="invariant" delay={900}>true on every turn of the loop</Legend>
        <Legend word="decreases" delay={1000}>the loop always ends: no hang</Legend>
      </div>
    </div>
  </Frame>
);


// ─────────────────────────────────────────────────────────────────────────────
// LAYER 7 (inside) — the query Verus sends Z3, and how Z3 searches it
// ─────────────────────────────────────────────────────────────────────────────
const SMT_LINES = [
  '(declare-const seconds Int)',
  '(declare-const x Int)',
  '(declare-const r Result)',
  '',
  '; a u128 holds 0 to 2^128 - 1',
  '(assert (<= 0 seconds U128_MAX))',
  '',
  '; the code: one if, two paths',
  '(assert (= r (ite (> seconds MAX)',
  '                  (Err TooLong)',
  '                  (Ok seconds))))',
  '',
  '; the promise, negated',
  '(assert (= r (Ok x)))',
  '(assert (> x MAX))',
  '(check-sat)',
];

const smtLine = (l: string, i: number) => {
  if (l.startsWith(';')) return <span style={{ color: NV.foam }}>{l}</span>;
  const parts = l.split(/(declare-const|assert|check-sat|ite|[()])/);
  return parts.map((t, j) => (
    <span key={`${i}-${j}`} style={{ color: t === '(' || t === ')' ? NV.dim : /^(declare-const|assert|check-sat|ite)$/.test(t) ? NV.foam : NV.ink, fontWeight: /^(assert|check-sat)$/.test(t) ? 600 : 400 }}>{t}</span>
  ));
};

const SmtQuery = () => (
  <div style={{ width: 600, flex: '0 0 auto', background: NV.bg, borderRadius: 16, border: `1px solid ${NV.line}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
    <div style={{ padding: '10px 18px', background: NV.head, borderBottom: `1px solid ${NV.line}`, display: 'flex', alignItems: 'center', gap: 10, fontFamily: MONO, fontSize: 15, color: NV.muted }}>
      <Icon name="terminal" size={17} color={NV.foam} />
      <span>what Verus asks Z3</span>
      <span style={{ marginLeft: 'auto', color: NV.dim }}>simplified</span>
    </div>
    <div style={{ padding: '14px 20px', fontFamily: MONO, fontSize: 17, lineHeight: 1.5, whiteSpace: 'pre', fontVariantLigatures: 'none' }}>
      {SMT_LINES.map((l, i) => (
        <div key={i} {...fade(100 + i * 40)} style={{ ...fade(100 + i * 40).style, minHeight: '1.5em' }}>{smtLine(l, i)}</div>
      ))}
    </div>
  </div>
);

// A fact in Z3's search, and where it came from.
const ZFact = ({ from, children, delay }: { from: string; children: ReactNode; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, display: 'flex', alignItems: 'center', gap: 12, height: 40, padding: '0 14px', borderRadius: 10, border: `1.5px solid ${C.line2}`, background: '#FFFFFF' }}>
    <span style={{ width: 104, flex: '0 0 auto', fontFamily: MONO, fontSize: 13, color: C.dim, whiteSpace: 'nowrap' }}>{from}</span>
    <span style={{ fontFamily: MONO, fontSize: 19, color: INK, whiteSpace: 'nowrap' }}>{children}</span>
  </div>
);

const Closed = ({ why, theory, delay }: { why: string; theory: string; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, display: 'flex', alignItems: 'center', gap: 10 }}>
    <span style={{ width: 26, height: 26, borderRadius: 13, background: BLUE, color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon name="x" size={16} color="#FFFFFF" stroke={3} />
    </span>
    <span style={{ fontSize: 20, fontWeight: 700, color: ACC }}>{why}</span>
    <span style={{ fontFamily: MONO, fontSize: 13, color: C.dim }}>{theory}</span>
  </div>
);

// A number line: the ranges each condition allows, and whether they overlap.
const NumLine = ({ w, bars, ticks, hit, delay }: { w: number; bars: { from: number; to: number; y: number; label: string; tone: 'a' | 'b' }[]; ticks: { x: number; label: string }[]; hit?: { from: number; to: number; dot: number; label: string }; delay: number }) => (
  <svg width={w} height={104} style={{ overflow: 'visible' }} className="ot ot-fade">
    <line x1={0} y1={84} x2={w} y2={84} stroke={C.muted} strokeWidth={1.5} />
    {ticks.map((t) => (
      <g key={t.label}>
        <line x1={t.x} y1={78} x2={t.x} y2={90} stroke={INK} strokeWidth={2} />
        <text x={t.x} y={104} textAnchor="middle" fontFamily={MONO} fontSize={13} fill={INK}>{t.label}</text>
      </g>
    ))}
    {hit && <rect x={hit.from} y={4} width={hit.to - hit.from} height={74} fill={C.redSoft} stroke={C.redLine} strokeDasharray="4 3" />}
    {bars.map((b, i) => (
      <g key={i} className="ot ot-grow" style={{ animationDelay: `${delay + i * 250}ms` }}>
        <rect x={b.from} y={b.y} width={b.to - b.from} height={9} rx={4} fill={b.tone === 'a' ? BLUE : C.blueMid} opacity={b.tone === 'a' ? 1 : 0.45} />
        <text x={b.tone === 'a' ? b.from + 4 : b.to - 4} y={b.y - 5} textAnchor={b.tone === 'a' ? 'start' : 'end'} fontFamily={MONO} fontSize={14} fill={INK}>{b.label}</text>
      </g>
    ))}
    {hit && (
      <g>
        <circle cx={hit.dot} cy={84} r={6} fill={C.red} />
        <text x={hit.dot + 10} y={70} fontFamily={MONO} fontSize={14} fontWeight={650} fill={C.red}>{hit.label}</text>
      </g>
    )}
  </svg>
);

const VerusZ3: Page = () => (
  <Frame chapter={['07', 'formal proof']} source="opentide-core/src/duration.rs (elastic_seconds, #2607) · Verus: integers as Int plus range facts · query simplified">
    <H>Inside Z3: cases, then arithmetic.</H>
    <Lead maxWidth={1700}>Verus writes the code and the broken promise as equations. Z3 splits them into cases and tries to close each one.</Lead>
    <div style={{ display: 'flex', gap: 40, marginTop: 24 }}>
      <SmtQuery />
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div {...fade(400)} style={{ ...fade(400).style, alignSelf: 'center', padding: '8px 18px', borderRadius: 10, background: C.paper2, fontFamily: MONO, fontSize: 17, color: INK }}>
          check-sat: can every assert hold at once?
        </div>
        <svg width={1040} height={26}>
          <path d="M520 0 L520 8 L235 8 L235 26 M520 8 L769 8 L769 26" stroke={C.line2} strokeWidth={2} fill="none" />
        </svg>
        <div style={{ display: 'flex', gap: 28 }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 22, fontWeight: 720, color: INK }}>Case 1: seconds &gt; MAX</span>
            <ZFact from="the code" delay={700}>r = Err(TooLong)</ZFact>
            <ZFact from="the promise" delay={850}>r = Ok(x)</ZFact>
            <div {...fade(1000)} style={{ ...fade(1000).style, height: 104, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, color: INK, gap: 18 }}>
              <span>Err</span>
              <span style={{ color: ACC, fontSize: 38 }}>≠</span>
              <span>Ok</span>
            </div>
            <Closed why="Case closed" theory="data types: Err is never Ok" delay={1200} />
          </div>
          <div style={{ flex: 1.15, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 22, fontWeight: 720, color: INK }}>Case 2: seconds ≤ MAX</span>
            <ZFact from="the code" delay={1400}>r = Ok(seconds), so x = seconds</ZFact>
            <ZFact from="the promise" delay={1550}>x &gt; MAX</ZFact>
            <NumLine
              w={500}
              delay={1700}
              ticks={[{ x: 250, label: 'MAX' }]}
              bars={[
                { from: 0, to: 246, y: 50, label: 'x ≤ MAX', tone: 'a' },
                { from: 254, to: 500, y: 26, label: 'x > MAX', tone: 'b' },
              ]}
            />
            <Closed why="Case closed" theory="arithmetic: no x is in both" delay={2200} />
          </div>
        </div>
        <div {...rise(2500)} style={{ ...rise(2500).style, marginTop: 6, display: 'flex', alignItems: 'center', gap: 14, padding: '10px 18px', borderRadius: 12, border: `1.5px solid ${C.greenLine}`, background: C.greenSoft }}>
          <Icon name="check" size={28} color={C.green} stroke={2.6} />
          <span style={{ fontSize: 23, fontWeight: 720, color: C.green }}>Every case closed: "unsat". No input breaks the promise.</span>
        </div>
      </div>
    </div>
    <div {...rise(2800)} style={{ ...rise(2800).style, marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 30, padding: '12px 26px', borderRadius: 16, border: `1.5px solid ${C.redLine}`, background: C.redSoft }}>
      <div style={{ width: 330, flex: '0 0 auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span style={{ fontFamily: MONO, fontSize: 14, color: C.red }}>illustrative</span>
        <span style={{ fontSize: 24, fontWeight: 720, color: INK, lineHeight: 1.2 }}>Drop the if: one case, and the ranges overlap</span>
      </div>
      <NumLine
        w={560}
        delay={3000}
        ticks={[{ x: 120, label: 'MAX' }, { x: 520, label: 'U128_MAX' }]}
        bars={[
          { from: 124, to: 560, y: 26, label: 'seconds > MAX', tone: 'b' },
          { from: 0, to: 520, y: 50, label: 'seconds ≤ U128_MAX', tone: 'a' },
        ]}
        hit={{ from: 124, to: 520, dot: 124, label: 'MAX + 1' }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontFamily: MONO, fontSize: 15, color: C.muted }}>Z3: "sat", with values: seconds = MAX + 1</span>
        <span style={{ fontSize: 22, fontWeight: 720, color: C.red }}>Counter-example "9223372036854775808s"</span>
        <span style={{ fontFamily: MONO, fontSize: 15, color: C.muted }}>Verus: postcondition not satisfied · build fails</span>
      </div>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// LAYER 3 (deeper) — what a planted bug looks like: three real mutants
// ─────────────────────────────────────────────────────────────────────────────
type DLine = { t: string; k?: 'was' | 'mut' | 'ctx' };
const DiffBox = ({ lines }: { lines: DLine[] }) => (
  <div style={{ background: C.paper, border: `1px solid ${C.line}`, borderRadius: 12, padding: '12px 0', fontFamily: MONO, fontSize: 20, lineHeight: 1.6, whiteSpace: 'pre', fontVariantLigatures: 'none', overflow: 'hidden' }}>
    {lines.map((l, i) => (
      <div key={i} style={{ display: 'flex', background: l.k === 'mut' ? C.redSoft : 'transparent' }}>
        <span style={{ width: 92, flex: '0 0 auto', paddingLeft: 18, fontSize: 15, lineHeight: '32px', color: l.k === 'mut' ? C.red : C.dim }}>{l.k === 'mut' ? 'mutant' : l.k === 'was' ? 'code' : ''}</span>
        <span style={{ color: INK, opacity: l.k === 'ctx' ? 0.72 : 1 }}>
          {l.t.match(/^ */)?.[0]}
          <span style={{ textDecoration: l.k === 'was' ? `line-through ${C.redLine}` : 'none' }}>{tokenize(l.t.trimStart(), 'rust', TONE.paper, INK, `d${i}`)}</span>
        </span>
      </div>
    ))}
  </div>
);

const Verdict = ({ tone, children }: { tone: 'ok' | 'bad'; children: ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 14px', borderRadius: 10, border: `1.5px solid ${tone === 'ok' ? C.greenLine : C.redLine}`, background: tone === 'ok' ? C.greenSoft : C.redSoft }}>
    <Icon name={tone === 'ok' ? 'check' : 'x'} size={22} color={tone === 'ok' ? C.green : C.red} />
    <span style={{ fontSize: 21, fontWeight: 600, color: tone === 'ok' ? C.green : C.red, letterSpacing: '-0.01em' }}>{children}</span>
  </div>
);

const Mutant = ({ tag, title, text, lines, delay }: { tag: string; title: string; text: string; lines: DLine[]; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, display: 'flex', gap: 36, alignItems: 'center', padding: '20px 0', borderTop: `1px solid ${C.line}` }}>
    <div style={{ width: 470, flex: '0 0 auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
      <span style={{ fontFamily: MONO, fontSize: 17, color: ACC }}>{tag}</span>
      <span style={{ fontSize: 30, fontWeight: 720, letterSpacing: '-0.025em', color: INK, lineHeight: 1.2 }}>{title}</span>
      <span style={{ fontSize: 22, lineHeight: 1.4, color: C.muted }}>{text}</span>
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <DiffBox lines={lines} />
    </div>
    <div style={{ width: 290, flex: '0 0 auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <Verdict tone="bad">every test passed</Verdict>
      <Verdict tone="ok">new test catches it</Verdict>
    </div>
  </div>
);

const MutationDiffs: Page = () => (
  <Frame chapter={['03', 'mutation testing']} source="opentide issue #2707 (nightly mutation run 47460346599, cargo-mutants 27.1.0) · killed by tests in PR #2722 · excerpts, shortened">
    <NetTag n={3} name="mutation testing" />
    <H>What a planted bug looks like.</H>
    <Lead maxWidth={1680}>Three real mutants from last night. Each passed every test, until new tests caught them at 08:51.</Lead>
    <div style={{ display: 'flex', flexDirection: 'column', marginTop: 'auto' }}>
      <Mutant
        tag="ES|QL parser · one word swapped"
        title="'or' becomes 'and'."
        text="A command ends at a pipe or at the end of the query. The mutant needs both."
        lines={[
          { t: 'fn at_end(p: &mut Parser) -> bool {', k: 'ctx' },
          { t: '    p.at_set(PIPE_OR_PAREN) || p.at_eof()', k: 'was' },
          { t: '    p.at_set(PIPE_OR_PAREN) && p.at_eof()', k: 'mut' },
          { t: '}', k: 'ctx' },
        ]}
        delay={200}
      />
      <Mutant
        tag="proof gate · one character deleted"
        title="A check turned inside out."
        text="Without the !, the gate lets a broken setup through and stops a good one."
        lines={[
          { t: 'let problems = check(&pin, &manifest, &lock)?;', k: 'ctx' },
          { t: 'if !problems.is_empty() {', k: 'was' },
          { t: 'if problems.is_empty() {', k: 'mut' },
          { t: '    return Ok(false);', k: 'ctx' },
        ]}
        delay={450}
      />
      <Mutant
        tag="proof gate · whole function replaced"
        title="'Everything is proved.'"
        text="70 lines that run Verus, replaced by one answer: yes. Nothing noticed."
        lines={[
          { t: 'fn verify(args: &VerifyArgs) -> Result<bool> {', k: 'ctx' },
          { t: '    … 70 lines: read the pin, run Verus, report …', k: 'was' },
          { t: '    Ok(true)', k: 'mut' },
          { t: '}', k: 'ctx' },
        ]}
        delay={700}
      />
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// LAYER 5 — budgets: slow or bloated code fails like wrong code
// ─────────────────────────────────────────────────────────────────────────────
const B_W = 600; // px for 100% of the budget
const BudgetBar = ({ label, pct, tone, chip, delay }: { label: string; pct: number; tone: 'base' | 'ok' | 'bad'; chip?: string; delay: number }) => (
  <div style={{ position: 'relative', height: 92 }}>
    <span style={{ position: 'absolute', left: 0, top: 0, fontSize: 22, color: C.muted, letterSpacing: '-0.01em' }}>{label}</span>
    <div className="ot ot-grow" style={{ animationDelay: `${delay}ms`, position: 'absolute', left: 0, top: 38, height: 38, width: (B_W * pct) / 100, borderRadius: 6, background: tone === 'bad' ? C.red : BLUE, opacity: tone === 'base' ? 0.35 : 0.9 }} />
    {chip && (
      <span className="ot ot-pop" style={{ animationDelay: `${delay + 700}ms`, position: 'absolute', left: (B_W * pct) / 100 + 60, top: 42, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '3px 12px', borderRadius: 999, fontFamily: MONO, fontSize: 18, whiteSpace: 'nowrap', color: tone === 'bad' ? C.red : C.green, background: tone === 'bad' ? C.redSoft : C.greenSoft, border: `1px solid ${tone === 'bad' ? C.redLine : C.greenLine}` }}>
        <Icon name={tone === 'bad' ? 'x' : 'check'} size={16} color={tone === 'bad' ? C.red : C.green} />
        {chip}
      </span>
    )}
  </div>
);

const BRow = ({ what, limit, when, first }: { what: string; limit: string; when: string; first?: boolean }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 160px 140px', alignItems: 'baseline', gap: 16, padding: '12px 0', borderTop: first ? `2.5px solid ${BLUE}` : `1px solid ${C.line}` }}>
    <span style={{ fontSize: 23, color: INK, letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>{what}</span>
    <span style={{ fontSize: 28, fontWeight: 720, letterSpacing: '-0.025em', color: ACC, whiteSpace: 'nowrap' }}>{limit}</span>
    <span style={{ fontFamily: MONO, fontSize: 17, color: C.muted, whiteSpace: 'nowrap' }}>{when}</span>
  </div>
);

const Budgets: Page = () => (
  <Frame chapter={['05', 'budgets']} source="opentide/tests/bench/ (instructions.toml, budgets.toml, sizes.toml, verus.toml, lsp-cold-start.toml) · ADR 0014 · PR #1805 · xtask throughput">
    <NetTag n={5} name="budgets: a ceiling on every cost" />
    <H>Slow code fails the build, like wrong code.</H>
    <Lead maxWidth={1680}>Every hot path has a ceiling on the work it may do. Go over it, and the change does not merge.</Lead>
    <div style={{ display: 'flex', gap: 80, marginTop: 'auto', alignItems: 'flex-end' }}>
      <div style={{ width: 820, flex: '0 0 auto', display: 'flex', flexDirection: 'column', gap: 26 }}>
        <span style={{ fontFamily: MONO, fontSize: 18, color: C.dim }}>KQL, full analysis of its test queries · illustrative changes</span>
        <div style={{ position: 'relative' }}>
          <BudgetBar label="budget: 12,749,756 CPU instructions" pct={100} tone="base" delay={200} />
          <BudgetBar label="a change that costs 1% more" pct={101} tone="ok" chip="merges" delay={500} />
          <BudgetBar label="a change that costs 6% more" pct={106} tone="bad" chip="blocked" delay={800} />
          {/* the budget line and its 3% tolerance */}
          <div style={{ position: 'absolute', left: B_W, width: B_W * 0.03, top: 30, bottom: 0, background: C.tint }} />
          <div className="ot ot-fade" style={{ animationDelay: '300ms', position: 'absolute', left: B_W, top: 30, bottom: 0, borderLeft: `2.5px dashed ${BLUE}` }} />
          <span className="ot ot-fade" style={{ animationDelay: '300ms', position: 'absolute', left: B_W + 26, top: 0, fontFamily: MONO, fontSize: 16, color: ACC, whiteSpace: 'nowrap' }}>+3%</span>
        </div>
        <Story tag="why count instructions, not seconds">
          Two runs of the same code never take the same time. They do the same instructions, so a <b>3% slowdown can't hide</b>.
        </Story>
      </div>
      <div {...rise(400)} style={{ ...rise(400).style, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <BRow what="CPU instructions, 13 languages" limit="± 3%" when="every change" first />
        <BRow what="Memory requests, same passes" limit="± 2 calls" when="every change" />
        <BRow what="Proof time, 26 crates" limit="× 2 max" when="every change" />
        <BRow what="Time and peak memory, 20 commands" limit="+10%" when="nightly" />
        <BRow what="Download size, 12 release files" limit="max bytes" when="each release" />
        <div style={{ marginTop: 22 }}>
          <Story tag="true story · pr #1805, november 2026">
            Crafted names made one query <b>24× slower</b> to read: a way to freeze an editor. Now 1.02×, and a test that counts the work keeps it there.
          </Story>
        </div>
      </div>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// SPEED OVER TIME — Python to Rust, and every release since (from the changelog)
// ─────────────────────────────────────────────────────────────────────────────
const SP_W = 250; // px for the Python value
const SpeedPair = ({ what, py, rs, pyV, rsV, x, delay }: { what: string; py: string; rs: string; pyV: number; rsV: number; x: string; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, flex: 1, display: 'flex', flexDirection: 'column', gap: 8, padding: '16px 0 0', borderTop: `2px solid ${BLUE}` }}>
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
      <span style={{ fontSize: 24, fontWeight: 650, color: INK, letterSpacing: '-0.015em' }}>{what}</span>
      <span style={{ fontSize: 44, fontWeight: 760, color: ACC, letterSpacing: '-0.03em', lineHeight: 1 }}>{x}</span>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ width: 58, fontFamily: MONO, fontSize: 15, color: C.dim }}>python</span>
      <div className="ot ot-grow" style={{ animationDelay: `${delay + 150}ms`, width: SP_W, height: 14, borderRadius: 4, background: C.tint, border: `1px solid ${C.line2}` }} />
      <span style={{ fontFamily: MONO, fontSize: 17, color: C.muted, whiteSpace: 'nowrap' }}>{py}</span>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ width: 58, fontFamily: MONO, fontSize: 15, color: ACC }}>rust</span>
      <div className="ot ot-grow" style={{ animationDelay: `${delay + 450}ms`, width: Math.max(6, (SP_W * rsV) / pyV), height: 14, borderRadius: 4, background: BLUE }} />
      <span style={{ fontFamily: MONO, fontSize: 17, color: ACC, fontWeight: 600, whiteSpace: 'nowrap' }}>{rs}</span>
    </div>
  </div>
);

// One measured gain: big multiplier, what it was, before → after.
const Release = ({ x, what, ba, delay, ver }: { x: string; what: string; ba: string; delay: number; ver?: string }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, display: 'flex', alignItems: 'center', gap: 16, padding: '9px 0', borderTop: `1px solid ${C.line}` }}>
    <span style={{ width: 128, flex: '0 0 auto', fontSize: 40, fontWeight: 760, color: ACC, letterSpacing: '-0.03em', lineHeight: 1, textAlign: 'right' }}>{x}</span>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
      <span style={{ fontSize: 21, fontWeight: 600, color: INK, letterSpacing: '-0.01em', lineHeight: 1.2 }}>{what}</span>
      <span style={{ fontFamily: MONO, fontSize: 16, color: C.muted, whiteSpace: 'nowrap' }}>{ba}{ver ? ` · ${ver}` : ''}</span>
    </div>
  </div>
);

// A release marker on the axis, with its gains stacked below.
const TimeMark = ({ date, ver, era, delay, children }: { date: string; ver: string; era: 'python' | 'rust'; delay: number; children: ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column' }}>
    <div {...rise(delay)} style={{ ...rise(delay).style, position: 'relative', height: 62, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingBottom: 14 }}>
      <span style={{ fontFamily: MONO, fontSize: 19, color: era === 'rust' ? ACC : C.muted, fontWeight: 600 }}>{date} · {ver}</span>
      <div style={{ position: 'absolute', left: 0, bottom: -8, width: 16, height: 16, borderRadius: 999, background: era === 'rust' ? BLUE : '#FFFFFF', border: `3px solid ${BLUE}`, zIndex: 2 }} />
    </div>
    <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column' }}>{children}</div>
  </div>
);

const SpeedOverTime: Page = () => (
  <Frame chapter={['05', 'speed over time']} source="opentide/CHANGELOG.md (0.14.0, 0.14.1, 0.18.0, 0.21.0, 1.0.0, 1.2.0) · Python figures: tests/bench/budgets.toml, the 0.23.0 baseline on CI's runner">
    <div style={{ fontFamily: MONO, fontSize: 21, color: ACC, fontWeight: 600, marginBottom: 22 }}>the result of the budgets</div>
    <H>Faster every release, not just once.</H>
    <Lead maxWidth={1680}>Rust was one step change. Before and since, nearly every release took time off somewhere.</Lead>
    <div style={{ display: 'flex', flexDirection: 'column', marginTop: 'auto' }}>
      <span style={{ fontFamily: MONO, fontSize: 17, color: C.dim, marginBottom: 10 }}>python → rust, 1.0 · the same 1,100-object workspace</span>
      <div style={{ display: 'flex', gap: 56 }}>
        <SpeedPair what="Check it all" py="2.7 s" rs="0.43 s" pyV={2.73} rsV={0.43} x="6×" delay={150} />
        <SpeedPair what="Memory for that" py="190 MiB" rs="50 MiB" pyV={190} rsV={50} x="3.8×" delay={250} />
        <SpeedPair what="Write its docs" py="11.6 s" rs="0.5 s" pyV={11.6} rsV={0.5} x="23×" delay={350} />
      </div>
      <div style={{ position: 'relative', marginTop: 28 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1.1fr) minmax(0,0.98fr) minmax(0,1.4fr) minmax(0,1.4fr)', columnGap: 28 }}>
          <div {...rise(450)} style={{ ...rise(450).style, gridColumn: '1 / 4', height: 30, borderRadius: 6, background: C.tint, border: `1px solid ${C.line2}`, display: 'flex', alignItems: 'center', paddingLeft: 14, fontFamily: MONO, fontSize: 16, color: C.muted, marginRight: -28 }}>python era · 9 Sep → 25 Nov</div>
          <div {...rise(450)} style={{ ...rise(450).style, gridColumn: '4 / 6', height: 30, borderRadius: 6, background: BLUE, display: 'flex', alignItems: 'center', paddingLeft: 14, fontFamily: MONO, fontSize: 16, color: '#FFFFFF', fontWeight: 600}}>rust era · 25 Nov → 5 Dec</div>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 30 + 62 - 1, borderTop: `2px solid ${C.blueLine}` }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1.1fr) minmax(0,0.98fr) minmax(0,1.4fr) minmax(0,1.4fr)', columnGap: 28 }}>
          <TimeMark date="14 Oct" ver="0.14" era="python" delay={500}>
            <Release x="68×" what="Docs, exports" ba="1,497 objects" delay={560} />
            <Release x="700×+" what="265-object docs" ba="722 s → under 1 s" delay={620} />
          </TimeMark>
          <TimeMark date="27 Oct" ver="0.18" era="python" delay={680}>
            <Release x="33×" what="Start-up" ba="1 s → 30 ms" delay={740} />
            <Release x="3–4×" what="Big check" ba="8–12 → 2–3 s" delay={800} />
          </TimeMark>
          <TimeMark date="3 Nov" ver="0.21" era="python" delay={860}>
            <Release x="69×" what="SPL query" ba="9.6 → 0.14 ms" delay={920} />
          </TimeMark>
          <TimeMark date="25 Nov" ver="1.0" era="rust" delay={980}>
            <Release x="90×" what="A huge YARA rule" ba="2.7 s → 0.03 s" delay={1040} />
            <Release x="90×" what="Hover, 30 joins" ba="72 → 0.8 s · debug" delay={1100} />
            <Release x="41×" what="Crafted names" ba="2.06 → 0.05 s" delay={1160} />
            <Release x="32×" what="Short KQL query" ba="292 → 9 µs" delay={1220} />
          </TimeMark>
          <TimeMark date="3 Dec" ver="1.2" era="rust" delay={1280}>
            <Release x="90×" what="SPL, 8k stages" ba="9 → 0.1 s" delay={1340} />
            <Release x="84×" what="ES|QL escapes" ba="674 → 8 ms" delay={1400} />
            <Release x="1.7×" what="Typing, 5k rules" ba="48 → 29 ms" delay={1460} />
          </TimeMark>
        </div>
      </div>
    </div>
  </Frame>
);

Cover.transition = tideReveal;
Close.transition = tideReveal;

export const meta: SlideMeta = {
  title: 'opentide — fast by agents, bulletproof by construction',
  createdAt: '2026-12-05T15:49:12.679Z',
  theme: 'opentide-coastal',
};

export const notes: (string | undefined)[] = [
  // Cover
  `Agents now write most of our code. People ask the obvious question: if a machine writes it that fast, how do you know it's right?
This talk is the answer, and the answer is in the title: bulletproof by construction. Not because we are careful, and not because anyone reviews every line, but because the build and the development system will not let a wrong change through. Seven layers, stacked so that each catches what the one before it missed, and the numbers that show it works.`,
  // Speed
  `Start with the pace. In November we merged 1,269 changes, about 42 a day. In the summer it was ten a month.
That's 55 releases since 9 September, and 1.0 shipped on 25 November.
Speed is the easy part. Anyone can merge fast. The work is staying right at this pace.`,
  // Growth
  `This is the chart that matters. The blue line is the size of the codebase: 92 thousand lines in September, 731 thousand today, eight times more.
The red line is bugs reported per ten thousand lines each month: 8.7 in September, 1.4 in October, 1.0 in November. Nine times lower.
More code usually means more bugs. Here the rate falls while the code grows. And when a bug is reported, the median time to a fix is about eight hours.
The dashed end is December so far: 17 bug reports in five days, 0.23 per ten thousand lines. It is only five days, so read it as a direction, not a result; most of those 17 were found by our own proof work on the 4th, not by users.
(Method, if asked: lines of Rust and Python in git, excluding vendored and generated code; issues labelled bug opened each month, December counted the same way from the 1st to the 5th.)`,
  // Layers
  `How we do it. Picture every change falling through seven layers, like water through stacked sieves. Each layer is designed to catch a different kind of mistake, and each catches what the one above it missed.
Safe Rust stops whole families of bugs at compile time. Tests run every line. Mutation testing checks that the tests actually test. Fuzzing throws garbage at the code. Budgets stop code that got slower or heavier. The nightly runs the slow, heavy checks. And formal proof covers every possible input of the core logic.
One layer at a time.`,
  // RustDesign
  `Layer one is the language. Why is Rust so much sturdier? Because its designers made a series of decisions that turn whole families of mistakes into compile errors.
Ownership: every value has exactly one owner and is freed exactly once, without a garbage collector. Borrowing: many readers or one writer, never both, and that rule is checked across threads, so data races don't compile.
There is no null: a value that might be missing is an Option, and the code must say what happens when it's empty. Errors are values, not exceptions flying past you. A match must handle every case. Data is immutable unless the code says otherwise. And behaviour is composed from traits instead of inherited down a class tree.
Each of these is a review comment the compiler makes on every line, every time. And all seven are checked when the code is built, so they cost nothing when it runs.`,
  // Compiler
  `Here's what that looks like. These are real errors from the Rust compiler we pin, on three classic bugs.
Left: we ask for the owner of a host, which might not exist, and use it anyway. In many languages that's a crash at three in the morning. Here it doesn't build.
Middle: two threads add to the same list at once. That's a data race, the hardest kind of bug to reproduce. Rust refuses it.
Right: a new rule status, Deprecated, that one function forgot. The compiler names the missing case.
And for agents this is gold: an exact message, a line number, often the fix, seconds after the mistake.`,
  // DataNotObjects
  `The second half of soundness is how we structure the code. We call it Data-Oriented Programming: design the data first, keep it plain and separate from the code, never change it in place, and lay it out the way it is read.
Here's a real example. Every rule file opentide reads becomes a tree. This one has seven nodes: a name, and two tags.
On the left, the object way, which is how opentide held trees until a design decision last week. Every node is its own object somewhere in memory, and each one points to its children. To read the tree, you follow pointers around. To change it, you change the objects in place.
On the right, the data way, today. The same seven nodes are seven plain records, side by side in one buffer. A record doesn't point anywhere: the map says "my children are entries zero to three" in a second buffer of ids, and all the text sits back to back in a third. Three buffers per file, built once, never changed: a changed tree is a new tree.
It pays off in numbers, measured on 1,100 rule files: from 155,747 memory allocations to about 3,300, from 18 to 11 megabytes, and a large file loads in under half a second instead of 0.7.
And because it is plain data, Verus can prove things about it: every child's id is lower than its parent's, so a tree can never loop, and every range stays in bounds.`,
  // Safe Rust
  `And a bonus from the same choice of language. Microsoft and Google both found that about seventy percent of their serious security bugs are memory errors.
Rust's compiler refuses to build code with those errors, as long as you stay in its safe subset. We forbid the escape hatch, the unsafe keyword, in every crate, and the build enforces it.
We're in good company: the NSA and CISA urge memory-safe languages, and Android, Windows, Linux, AWS and Cloudflare already ship Rust in some of their most sensitive code.`,
  // Migration
  `In November we moved the whole product from Python to one Rust core. 17 days, done largely by agents.
The way we did it: old and new ran side by side on 1,660 recorded behaviour cases, and every difference had to be explained. Many of those differences were bugs in the old Python.
The result: 255 bug fixes shipped in 1.0.0, according to the changelog. 202 thousand lines of Python deleted in one change. The test count went from 778 to almost 4,000 during the move, and it's over 7,000 now.`,
  // Coverage
  `Layer two: tests. Over seven thousand automated tests run on every change, plus nearly two thousand snapshots that compare output exactly.
We aim for 95 percent and more of lines covered. Every part of the code has a floor, 90 percent for the core, and a change that drops below it cannot merge. The floors only ever go up.
But coverage has a blind spot, which is the next layer.`,
  // Mutation idea
  `Coverage tells you a line ran. It doesn't tell you anything checked the result.
So we test the tests. A tool plants small bugs on purpose: flips a greater-than, deletes a line. Then it runs the whole suite. If a test fails, good. If everything still passes, we have a blind spot.
True story: on the first run, one planted bug deleted the entire function that hides secrets in shared output, and every command-line test still passed. The first run found 901 blind spots; we wrote 712 new tests and the rest were proven harmless. Scores went from about 81 percent to between 94 and 100.`,
  // Mutation diffs
  `Here is what a planted bug actually looks like. Three real ones from last night, in code merged the day before.
First: one word. A command ends at a pipe or at the end of the query; the mutant says "and". Second: one character. Delete an exclamation mark, and the check that guards our proof gate is turned inside out. Third: the whole function that runs our proofs, seventy lines, replaced by "yes, everything is proved".
Each of them built, and every existing test passed. That is a blind spot. By 08:51 an agent had added the tests that catch all three.`,
  // Mutation night
  `This is last night. Every square is one planted bug, 1,709 of them, generated from the previous 24 hours of changes.
Blue: caught. Red: missed. 86.6 percent caught.
The missed ones became 146 new blind spots in 10 issues. Eight agents worked on them in parallel, and all ten issues were closed by 9:15 in the morning.`,
  // Fuzzing
  `Layer four: fuzzing. A fuzzer feeds the parsers absurd, broken and hostile input, looking for a crash or a hang before an attacker finds one.
The trick is smart input. Purely random junk is thrown out at the first character, so it never tests anything deep. Each line here keeps the shape of a real query, a real table, a real pipe, a real operator, so the parser takes it seriously. The outlined parts are what the fuzzer bends: nesting twenty levels deep, null bytes, letters that only look like "Admin" (two of them are Cyrillic), a number too big for any type, brackets that never close, a path that climbs out of the folder.
Does it matter? We put a known crash back in and let both hunt. Blind random input missed it after 1.9 million tries. A 60-line prototype that writes realistic queries found it in four seconds.
Today 20 targets are fuzzed for ten minutes each, every night, and every crash ever found is replayed by the normal tests on every change. The plan, epic 2759, adds smart generators for every language, 42 targets, and fuzzing of the changed code before merge.`,
  // Budgets
  `Layer five: budgets. Slow code is a defect too, so we treat it like one. Every hot path has a budget: how much work it may do.
We count work the way an accountant counts money. Not in seconds, which change from one run to the next, but in exact CPU instructions and calls for memory, which don't. The same code does exactly the same work, so a 3 percent slowdown cannot hide in the noise.
On every change: instructions within 3 percent for each of 13 languages, memory calls within two, and the time each proof takes. Every night: the time and peak memory of 20 commands, the editor's start-up, and slow creep. At each release: the download size of every file.
True story: names crafted to collide made one query take 24 times longer to read, a way to freeze someone's editor. Fixed to 1.02 times, and a test that counts the work keeps it fixed.`,
  // Speed over time
  `Budgets stop us getting slower. This is what happened at the same time: we kept getting faster.
At the top, the same workspace of 1,100 objects, the old Python against the Rust core: the whole check six times faster in a quarter of the memory, the documentation twenty-three times faster.
Below is the changelog as a timeline, left to right from October to December. Big gains came before Rust, in Python: documents and exports 68 times faster, start-up from a second to 30 milliseconds, the query checker 69 times faster per query.
Then Rust, on 25 November, and every language checked faster again: a huge YARA rule ninety times, a crafted query that used to freeze an editor, forty times. And it hasn't stopped. The 1.2 release, two days ago, took more off: odd queries ninety times faster, and typing in a 5,000-rule workspace 40 percent snappier. The point is the row of dates: this happens at every release.
(If asked: Python figures are the 0.23.0 baseline measured on CI's runner; Rust figures are from the 1.0.0 and 1.2.0 changelog entries. The nested-join hover figure was measured in a debug build.)`,
  // Nightly
  `Layer six is the nightly. The checks too slow to run on every change run every night: 99 jobs.
Every test on macOS and Windows, the coverage floors, the time and memory budgets, comparisons against the vendors' own parsers, ten thousand replayed editor sessions, ten minutes of fuzzing on each of the 20 targets, and mutation testing on twelve machines. Most of the layers you've seen come back here, at full strength.
By morning, findings are issues, and agents are fixing them before the team has had coffee.`,
  // Verus idea
  `Layer seven is the strongest. Tests check examples, chosen points. A bug can sit between them.
A proof checks every input at once. For the core logic, the code that computes positions, limits, routing and redaction, we write a mathematical proof next to the code, and a checker called Verus re-proves it on every change.
If even one input breaks the rule, the proof won't go through. And proofs cost nothing at run time: they are erased from the program.`,
  // VerusPromise
  `This is what a proof looks like in practice. Everything opentide writes, logs, reports, recordings, passes through one function that hides secrets.
Next to the code is its contract. The ensures clause is the promise: text with no secret comes back unchanged, and no secret is left in what we write. Verus must prove that for every possible text and every list of secrets, of any length.
The old code replaced secrets one at a time, and two overlapping secrets could leave part of a password in clear. With the proof in place, that bug can't come back: the build would fail.`,
  // VerusHow
  `How does the checking work? We write ordinary Rust plus its contract. Verus turns each promise into logic formulas, and Z3, a solver from Microsoft Research, checks them for all inputs at once. If everything is proved, the proof code is erased and we get a normal Rust build. If not, the build fails and points at the clause that doesn't hold.
The snippet is a small real function from the same file. Requires: what the caller must promise. Ensures: what the function promises back. Invariant: something true on every turn of the loop. Decreases: a quantity that shrinks every turn, which proves the loop ends. That last one is how the proofs found thirteen hangs.
This runs on every change in CI, in about three and a half minutes, in parallel with the tests.`,
  // VerusZ3
  `What does Z3 actually compute? On the left is the question Verus sends it, simplified. Three unknowns: seconds, x and the result r. A fact from the type: a u128 holds zero to two to the 128 minus one. The code, written as an equation: r is Err if seconds is above MAX, otherwise Ok of seconds. And the promise, turned around: r is Ok of x, and x is above MAX. Then one command: check-sat. Can all of these be true at once?
Z3 doesn't try inputs. The "if" gives it two cases, and it checks each with a specialised solver, called a theory.
Case one, seconds above MAX: the code says r is Err, the question says r is Ok. Err is never Ok. That case is closed by the theory of data types.
Case two, seconds at most MAX: r is Ok of seconds, so x equals seconds. Now look at the number line: x at most MAX, and x above MAX. Two ranges that don't overlap. Closed by arithmetic.
Every case closed: Z3 answers "unsat". No input can break the promise.
At the bottom, delete the if. Now there's one case, and the ranges overlap: anything above MAX and below the u128 limit. Z3 answers "sat" and hands back values from the overlap, MAX plus one. That's the counter-example, a duration of 9,223,372,036,854,775,808 seconds, and Verus fails the build.`,
  // Verus results
  `In two days of agent-driven work, 4 and 5 December, we proved 97 areas across 26 crates.
That work found 57 real bugs. 42 of them were found only because a proof refused to go through. Most were silent wrong answers: a wrong result and no error, the worst kind.
Three examples that are now proved impossible: a failed run reporting success; a rule id of dot-dot aiming an API call at another tenant's path; and overlapping secrets leaving part of a password in a log.`,
  // Agents
  `Where do agents fit? A builder agent writes the change and its tests. A second, skeptic agent that didn't write it tries to break it. Then the gates every pull request must pass: safe Rust and the lints, the tests with their coverage floors and every saved crash, the speed and memory budgets, and the proofs. Mutation testing and fuzzing are too slow for that; they run at night, and what they find comes back as an issue for the next agent. A person owns every release.
During the move to Rust, skeptic agents raised 136 problems, and 126 were fixed before merge.
And one rule no agent may break: never weaken, skip or loosen a test or a gate. The layers only get tighter.`,
  // Numbers
  `The whole story on one page.
Zero lines of unsafe code. Over 7,800 automated tests. More than a thousand test blind spots found and closed. Twenty parsers and surfaces fuzzed every night. A budget that allows a change to cost at most 3 percent more CPU instructions. 99 nightly jobs. Over two thousand guarantees proved for every input. 57 real bugs found by proving.`,
  // Close
  `Agents write the code. The build keeps it right: seven layers that a change has to pass, whoever wrote it.
That's what we mean by correct by construction, and it's how we grow fast and get more reliable at the same time. Thank you.`,
];

export default [
  Cover,
  Speed,
  Growth,
  Layers,
  // 01 · safe rust
  RustDesign,
  Compiler,
  DataNotObjects,
  SafeRust,
  Migration,
  // 02 · tests
  Coverage,
  // 03 · mutation
  MutationIdea,
  MutationDiffs,
  MutationNight,
  // 04 · fuzzing
  Fuzzing,
  // 05 · budgets
  Budgets,
  SpeedOverTime,
  // 06 · nightly
  Nightly,
  // 07 · proof
  VerusIdea,
  VerusPromise,
  VerusHow,
  VerusZ3,
  VerusResults,
  // agents + close
  Agents,
  Numbers,
  Close,
] satisfies Page[];
