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
// opentide horizon — the roadmap past 1.1.0: orchestrator, tests, backtesting
// and alert budgets, the agentic loop, opentide server, CTI exchange, open EDR.
// Theme: themes/opentide-coastal.md. Infrastructure (chrome, code blocks, icons,
// the ASCII tide) is copied from slides/opentide-workshop.
// Brand: white + Pantone Reflex Blue (#001489), Inter + JetBrains Mono.
// Red and green only for a failed or passed result. Navy only in terminals.
// Roadmap artefacts (commands, configs, outputs that do not exist yet) are
// labelled "illustrative"; everything labelled "1.1.0" comes from a real run.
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
const FONT_STYLE_ID = 'osd-fonts-opentide-horizon';
const FONT_CSS = `
@font-face{font-family:'Inter';src:url(${InterUrl}) format('woff2');font-weight:100 900;font-style:normal;font-display:block;}
@font-face{font-family:'JetBrains Mono';src:url(${MonoUrl}) format('woff2');font-weight:100 800;font-style:normal;font-display:block;}
`;
const MOTION_STYLE_ID = 'osd-motion-opentide-horizon';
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
const TopBar = ({ chapter }: { chapter?: [string, string] }) => (
  <>
    <MorphElement id="ot-brand">
      <div style={{ position: 'absolute', left: 120, top: 52, display: 'flex', alignItems: 'center', gap: 12, zIndex: 3 }}>
        <TideMark size={34} />
        <span style={{ fontFamily: SANS, fontWeight: 650, fontSize: 25, letterSpacing: '-0.02em', color: ACC }}>opentide</span>
      </div>
    </MorphElement>
    {chapter && (
      <div style={{ position: 'absolute', right: 120, top: 52, height: 34, display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontSize: 19, zIndex: 3 }}>
        <span style={{ color: ACC, fontWeight: 600 }}>{chapter[0]}</span>
        <span style={{ width: 22, height: 1.5, background: C.line2 }} />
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
type Lang = 'yaml' | 'bash' | 'json' | 'python' | 'kql' | 'toml' | 'text';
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
  yaml: /(#.*$)|("(?:[^"\\]|\\.)*"|'[^']*')|(\b[a-z_]+::\d+\.\d+\b)|(\b(?:true|false|null)\b)|(\b\d+(?:\.\d+)*\b)|([[\]{},|>])/g,
  bash: /(#.*$)|("(?:[^"\\]|\\.)*"|'[^']*')|((?:^|\s)--?[A-Za-z][\w-]*(?:=\S+)?)|(\|\||&&|\||\\$)|(\b\d+\b)/g,
  json: /("(?:[^"\\]|\\.)*")(?=\s*:)|("(?:[^"\\]|\\.)*")|(\b(?:true|false|null)\b)|(-?\b\d+(?:\.\d+)?\b)|([{}[\],:])/g,
  python: /(#.*$)|("(?:[^"\\]|\\.)*"|'[^']*')|(\b(?:from|import|def|return|for|in|if|else|with|as|print|True|False|None)\b)|(\b[A-Za-z_]\w*(?=\())|(\b\d+\b)/g,
  toml: /(#.*$)|("(?:[^"\\]|\\.)*")|(\b(?:true|false)\b)|(\b\d+\b)|([[\]{},=])/g,
  kql: /(\/\/.*$)|("(?:[^"\\]|\\.)*"|`[^`]*`)|(\b(?:where|project|summarize|extend|let|dynamic|by|count|has|has_any|in~|and|or|not|search|stats|values|NOT|IN|as|take|join|min|max)\b)|(=~|==|!in~|!=)|(\|)|(\b\d+\b)/g,
};
const RX_COLORS: Record<Exclude<Lang, 'text'>, (keyof Tone)[]> = {
  yaml: ['com', 'str', 'kw', 'kw', 'num', 'punc'],
  bash: ['com', 'str', 'flag', 'punc', 'num'],
  json: ['key', 'str', 'kw', 'num', 'punc'],
  python: ['com', 'str', 'kw', 'key', 'num'],
  kql: ['com', 'str', 'kw', 'punc', 'punc', 'num'],
  toml: ['com', 'str', 'kw', 'num', 'punc'],
};

function tokenize(text: string, lang: Lang, tone: Tone, base: string, keyBase: string): ReactNode[] {
  if (lang === 'text' || !text) return text ? [<span key={keyBase} style={{ color: base }}>{text}</span>] : [];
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

// ── Glyph sources for the tide: each chapter's water is made of its material ─
const Q_COVER = [
  'opentide query --platform sentinel --rule 8f1c2a7e --tenant all --since 30d',
  'DeviceProcessEvents | where FileName =~ "procdump64.exe" | where ProcessCommandLine has "lsass"',
  'opentide test --file objects/rules/lsass-access.yaml  opentide backtest --changed --since 30d',
  'schema: rule::1.1  status: STAGING  reviewed: 2026-11-30  techniques: [T1003.001]',
  'opentide share push --target misp  [[opencti]]  stix 2.1 bundle  taxii collection',
].join('   ') + '   ';
const Q_SENSE = [
  'opentide query --platform splunk --rule 8f1c2a7e --tenant all --since 7d',
  'index=wineventlog sourcetype="WinEventLog:Security" EventCode=4688 | stats count by host',
  'DeviceLogonEvents | where LogonType == "Network" | summarize count() by DeviceName',
  'entity: host:wks-0412  platforms: 4  hits: 6  score: 0.91  next: hunt lead',
].join('   ') + '   ';
const Q_PROVE = [
  'tests:  - name: procdump dumps lsass  expect: alert  events: tests/lsass/procdump.jsonl',
  '{"Timestamp":"2026-12-03T13:12:44Z","DeviceName":"wks-0412","FileName":"procdump64.exe"}',
  'opentide backtest --changed --since 30d  p95 18/day  budget 12/day  exit 1',
  '[soc] alerts_per_day = 400  [rules] p95_per_day = 12',
].join('   ') + '   ';
const Q_MEASURE = [
  'opentide bench run --task tune/lsass-access-001 --harness mcp  score 0.75',
  'tracks: chain  translate  fix  tune  test  gap  graded by the engine, no judge model',
  'validate --strict 0 findings  tests 3/3  backtest p95 4/day  diff 14 lines max 10',
  '[grade] validate = "strict"  tests = "all"  backtest_p95 = 12  max_diff = 10',
].join('   ') + '   ';
const Q_SHARE = [
  'opentide share push  opentide share preview  opentide share targets  max_tlp = "amber"',
  '[[misp]] name = "isac" url = "https://misp.example.org"  [[opencti]]',
  '{"type":"bundle","objects":[{"type":"indicator","pattern_type":"kql"}]}',
  'GET /taxii2/api/collections/  TLP:CLEAR  PAP:GREEN  mitre-attack-pattern',
].join('   ') + '   ';
const Q_CLOSE = [Q_COVER, Q_SENSE, Q_MEASURE, Q_SHARE].join('   ');

// ─────────────────────────────────────────────────────────────────────────────
// Shared page patterns
// ─────────────────────────────────────────────────────────────────────────────
const Divider = ({ n, title, sub, fill, text, seed, chapter, top = 196 }: { n: string; title: ReactNode; sub: ReactNode; fill: number; text: string; seed: number; chapter: string; top?: number }) => (
  <Stage>
    <TideCanvas text={text} fill={fill} seed={seed} maskTop={fill + 0.065} ink={BLUE} bg="#FFFFFF" />
    <TopBar chapter={[n, chapter]} />
    <div style={{ position: 'absolute', left: 120, top, width: 1560, zIndex: 2 }}>
      <div style={{ fontFamily: MONO, fontSize: 26, color: ACC, display: 'flex', alignItems: 'center', gap: 16 }}>
        <span>{n}</span>
        <span style={{ color: C.dim }}>/ 04</span>
      </div>
      <h2 style={{ margin: '26px 0 0', fontFamily: DISPLAY, fontWeight: 800, fontSize: 132, lineHeight: 0.98, letterSpacing: '-0.048em', color: INK }}>{title}</h2>
      <p style={{ margin: '34px 0 0', fontSize: 34, lineHeight: 1.4, color: C.muted, maxWidth: 1320, letterSpacing: '-0.01em' }}>{sub}</p>
    </div>
    <Footer onTide />
  </Stage>
);

// Roadmap horizon: where an item stands. Shipped items say the version.
type Horizon = 'shipped' | 'next' | 'then' | 'exploring';
const HZ_TONE: Record<Horizon, ChipTone> = { shipped: 'solid', next: 'accent', then: 'plain', exploring: 'ghost' };
const HZ_LABEL: Record<Horizon, string> = { shipped: 'in 1.1.0', next: 'next', then: 'then', exploring: 'exploring' };
const Hz = ({ h, size = 17 }: { h: Horizon; size?: number }) => (
  <Chip tone={HZ_TONE[h]} size={size}>
    {HZ_LABEL[h]}
  </Chip>
);

// Entrance helper: className + delay.
const rise = (delay: number): { className: string; style: CSSProperties } => ({ className: 'ot ot-rise', style: { animationDelay: `${delay}ms` } });

// A dot that travels along an SVG path (diagram-local coordinates). Hidden in stills.
const Pulse = ({ d, delay = 0, dur = 2.8, size = 10, color = BLUE }: { d: string; delay?: number; dur?: number; size?: number; color?: string }) => (
  <div
    className="ot-travel"
    style={{
      position: 'absolute',
      left: 0,
      top: 0,
      width: size,
      height: size,
      borderRadius: 999,
      background: color,
      boxShadow: `0 0 0 4px rgba(0,20,137,0.12)`,
      offsetPath: `path('${d}')`,
      animationDelay: `${delay}s`,
      animationDuration: `${dur}s`,
      pointerEvents: 'none',
    }}
  />
);

// A terminal with explicit result glyphs (✓ green, ✗ red); everything else mono navy.
type TLine = { t: string; k?: 'cmd' | 'out' | 'ok' | 'bad' | 'sum-ok' | 'sum-bad' | 'dim' };
const TL = ({ line }: { line: TLine }) => {
  const k = line.k ?? 'out';
  if (k === 'cmd') {
    const m = line.t.match(/^(\$ )(\S+)(.*)$/);
    return (
      <div>
        <span style={{ color: NV.dim }}>{m?.[1]}</span>
        <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{m?.[2]}</span>
        <span style={{ color: NV.foam }}>{m?.[3]}</span>
      </div>
    );
  }
  if (k === 'ok' || k === 'bad') {
    return (
      <div>
        <span style={{ color: k === 'ok' ? NV.ok : NV.bad }}>{k === 'ok' ? '  ✓ ' : '  ✗ '}</span>
        <span style={{ color: k === 'ok' ? NV.muted : NV.ink }}>{line.t}</span>
      </div>
    );
  }
  if (k === 'sum-ok' || k === 'sum-bad') {
    return <div style={{ color: k === 'sum-ok' ? NV.ok : NV.bad, fontWeight: 600 }}>{line.t}</div>;
  }
  if (!line.t) return <div style={{ height: '1.6em' }} />;
  return <div style={{ color: k === 'dim' ? NV.dim : NV.subtle }}>{line.t}</div>;
};
const Term = ({ title, tag, children, size = 20, style }: { title: ReactNode; tag?: string; children: ReactNode; size?: number; style?: CSSProperties }) => (
  <div style={{ background: NV.bg, border: `1px solid ${NV.line}`, borderRadius: 14, display: 'flex', flexDirection: 'column', ...style }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 18px', background: NV.head, borderBottom: `1px solid ${NV.line}`, borderRadius: '14px 14px 0 0', fontFamily: MONO, fontSize: 16, color: NV.muted }}>
      <Icon name="terminal" size={18} color={NV.foam} />
      <span>{title}</span>
      {tag && <span style={{ marginLeft: 'auto', color: NV.dim }}>{tag}</span>}
    </div>
    <div style={{ padding: '16px 20px', fontFamily: MONO, fontSize: size, lineHeight: 1.6, whiteSpace: 'pre', fontVariantLigatures: 'none' }}>{children}</div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// 00 · COVER
// ─────────────────────────────────────────────────────────────────────────────
const Cover: Page = () => (
  <Stage>
    <TideCanvas text={Q_COVER} fill={0.22} seed={0.47} maskTop={0.29} ink={BLUE} bg="#FFFFFF" />
    <img src={logoNormal} alt="opentide" style={{ position: 'absolute', left: 120, top: 92, height: 62, display: 'block' }} />
    <div style={{ position: 'absolute', right: 120, top: 92, height: 62, display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontSize: 20, color: C.muted }}>
      <span>roadmap</span>
      <span style={{ color: C.dim }}>·</span>
      <span>december 2026</span>
      <span style={{ color: C.dim }}>·</span>
      <span>after opentide 1.1.0</span>
    </div>
    <h1 style={{ position: 'absolute', left: 120, top: 208, margin: 0, fontFamily: DISPLAY, fontWeight: 800, fontSize: 'var(--osd-size-hero)', lineHeight: 0.98, letterSpacing: '-0.05em', color: INK }}>
      The architecture of
      <br />
      <span style={{ color: ACC }}>detection engineering</span>.
    </h1>
    <p style={{ position: 'absolute', left: 120, top: 520, width: 1340, margin: 0, fontSize: 32, lineHeight: 1.45, color: C.muted, letterSpacing: '-0.01em' }}>
      What we build next on opentide: an orchestrator that searches every platform, proof before production, a benchmark that
      measures AI at detection engineering, and an ecosystem that speaks one spec.
    </p>
  </Stage>
);

// ─────────────────────────────────────────────────────────────────────────────
// 00 · FOUNDATION — 1.1.0 in numbers, and what each shipped piece unlocks
// ─────────────────────────────────────────────────────────────────────────────
const Stat = ({ value, label, sub, delay }: { value: string; label: string; sub: string; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, flex: 1, display: 'flex', flexDirection: 'column', gap: 6, paddingTop: 18, borderTop: `2.5px solid ${BLUE}` }}>
    <span style={{ fontSize: 112, fontWeight: 760, lineHeight: 1, letterSpacing: '-0.05em', color: ACC }}>{value}</span>
    <span style={{ marginTop: 6, fontSize: 28, fontWeight: 650, letterSpacing: '-0.02em', color: INK }}>{label}</span>
    <span style={{ fontFamily: MONO, fontSize: 18, color: C.muted }}>{sub}</span>
  </div>
);

const Unlock = ({ cmd, text, to, delay }: { cmd: ReactNode; text: string; to: string; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, display: 'flex', alignItems: 'center', gap: 24, padding: '11px 0', borderTop: `1px solid ${C.line}` }}>
    <span style={{ width: 560, fontFamily: MONO, fontSize: 21, color: BLUE, whiteSpace: 'nowrap', fontVariantLigatures: 'none' }}>{cmd}</span>
    <Icon name="arrow" size={22} color={C.dim} />
    <span style={{ flex: 1, fontSize: 24, color: C.muted, letterSpacing: '-0.01em' }}>{text}</span>
    <Chip tone="accent" size={17}>
      {to}
    </Chip>
  </div>
);

const Foundation: Page = () => (
  <Frame chapter={['00', 'where we start']} source="pypi.org/project/opentide · opentide.org/docs/cli · opentide.org/docs/mcp/tools · run against opentide 1.1.0">
    <H>Everything on this roadmap stands on 1.1.0.</H>
    <Lead maxWidth={1680}>One Rust core, released 26 November 2026. Agentic detection engineering already runs on it. Now we build on it.</Lead>
    <div style={{ display: 'flex', gap: 48, marginTop: 40 }}>
      <Stat value="14" label="platforms" sub="deploy · validate · document" delay={80} />
      <Stat value="12" label="query languages" sub="checked offline, as you type" delay={160} />
      <Stat value="11" label="MCP tools" sub="an agent's hands on the engine" delay={240} />
      <Stat value="1" label="Rust core" sub="cli · mcp · lsp · tui · wasm" delay={320} />
    </div>
    <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column' }}>
      <Label style={{ marginBottom: 10 }}>shipped → what it unlocks</Label>
      <Unlock cmd="opentide query --tenant all" text="one query on every tenant of a platform" to="orchestrator" delay={420} />
      <Unlock cmd="opentide query --rule <uuid> --since 7d" text="a rule's query, run on real history" to="backtesting" delay={500} />
      <Unlock cmd="visibility.toml · language server" text="datasets, columns and types the engine knows" to="synthetic logs" delay={580} />
      <Unlock cmd="opentide serve · opentide mcp start" text="a warm engine behind a protocol" to="opentide server" delay={660} />
      <Unlock cmd="validate --json · 12 languages" text="verdicts a machine can grade" to="benchmark" delay={740} />
      <Unlock cmd="opentide share → MISP" text="detections published as intelligence" to="OpenCTI · STIX · TAXII" delay={820} />
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// 00 · THE MAP — four directions, seven bets, one spec underneath
// ─────────────────────────────────────────────────────────────────────────────
const MapCol = ({ n, icon, verb, line, children, delay }: { n: string; icon: IconName; verb: string; line: string; children: ReactNode; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, flex: 1, display: 'flex', flexDirection: 'column' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 14, borderBottom: `2.5px solid ${BLUE}` }}>
      <span style={{ fontFamily: MONO, fontSize: 20, color: C.dim }}>{n}</span>
      <Icon name={icon} size={32} color={BLUE} />
      <span style={{ fontSize: 34, fontWeight: 740, letterSpacing: '-0.03em', color: INK }}>{verb}</span>
    </div>
    <span style={{ marginTop: 12, fontFamily: MONO, fontSize: 18, color: C.muted }}>{line}</span>
    <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>{children}</div>
  </div>
);

const Bet = ({ name, line, h }: { name: string; line: string; h: Horizon }) => (
  <div style={{ border: `1.5px ${h === 'exploring' ? 'dashed' : 'solid'} ${h === 'exploring' ? C.line2 : C.blueLine}`, borderRadius: 14, padding: '16px 20px 18px', background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 8 }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <span style={{ fontSize: 26, fontWeight: 680, letterSpacing: '-0.02em', color: INK }}>{name}</span>
      <Hz h={h} size={16} />
    </div>
    <span style={{ fontSize: 21, lineHeight: 1.38, color: C.muted }}>{line}</span>
  </div>
);

const Layer = ({ label, text, solid, delay }: { label: string; text: string; solid?: boolean; delay: number }) => (
  <div className="ot ot-grow" style={{ animationDelay: `${delay}ms`, display: 'flex', alignItems: 'center', gap: 24, height: 62, padding: '0 28px', borderRadius: 14, background: solid ? BLUE : C.paper, border: `1.5px solid ${BLUE}` }}>
    <span style={{ fontFamily: MONO, fontSize: 19, color: solid ? 'rgba(255,255,255,0.72)' : C.muted, width: 110 }}>{label}</span>
    <span style={{ fontSize: 25, fontWeight: 650, letterSpacing: '-0.015em', color: solid ? '#FFFFFF' : INK }}>{text}</span>
  </div>
);

// A dashed stem from a column down to the engine: every bet stands on it.
const Stem = () => (
  <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
    <div className="ot ot-fade" style={{ animationDelay: '600ms', width: 0, borderLeft: `2px dashed ${C.blueLine}` }} />
  </div>
);

const MapPage: Page = () => (
  <Frame chapter={['00', 'the roadmap']} source="opentide roadmap, December 2026 · specifications/GOVERNANCE.md">
    <H>Four directions. Seven bets. One spec underneath.</H>
    <div style={{ display: 'flex', gap: 32, marginTop: 36 }}>
      <MapCol n="01" icon="radar" verb="Sense" line="see across every platform" delay={60}>
        <Bet name="Orchestrator" line="federated search and signal aggregation, in Rust" h="next" />
        <Bet name="Open EDR" line="a lightweight Rust agent and a central server" h="exploring" />
      </MapCol>
      <MapCol n="02" icon="flask" verb="Prove" line="evidence before production" delay={140}>
        <Bet name="Test runner" line="unit tests, logs injected through the pipeline" h="next" />
        <Bet name="Backtesting" line="history replayed, alert budgets enforced in CI" h="next" />
        <Bet name="opentide server" line="the whole workflow over MCP, no repository" h="then" />
      </MapCol>
      <MapCol n="03" icon="gauge" verb="Measure" line="every model, one score" delay={220}>
        <Bet name="DE benchmark" line="real tasks, graded by the engine, no judge model" h="next" />
      </MapCol>
      <MapCol n="04" icon="share" verb="Share" line="detections as intelligence" delay={300}>
        <Bet name="CTI exchange" line="MISP today; OpenCTI, STIX 2.1, TAXII 2.1 next" h="then" />
      </MapCol>
    </div>
    <div style={{ flex: 1, display: 'flex', gap: 32, padding: '14px 0' }}>
      <Stem />
      <Stem />
      <Stem />
      <Stem />
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Layer label="engine" text="opentide 1.1.0 · one Rust core · CLI, MCP, language server, SDKs" delay={420} />
      <Layer label="spec" text="threat → objective → rule · an ontology and a taxonomy, versioned" solid delay={520} />
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// 01 · SENSE
// ─────────────────────────────────────────────────────────────────────────────
const DividerSense: Page = () => (
  <Divider
    n="01"
    chapter="sense"
    title={
      <>
        See across
        <br />
        everything.
      </>
    }
    sub="An orchestrator that searches every platform you run and aggregates what it finds into signals. Then, perhaps, a sensor of our own."
    fill={0.19}
    seed={0.36}
    text={Q_SENSE}
  />
);

// Orchestrator diagram geometry (diagram-local px, 1680 × 520).
const O_PL = ['sentinel', 'microsoft_defender', 'splunk', 'crowdstrike', 'elastic', 'google_secops', 'datadog', 'sentinel_one'];
const O_PY = (i: number) => 26 + i * 62; // pill centre y
const O_BOX = { x: 430, y: 10, w: 760, h: 500 };
const O_OUT_Y = [120, 210, 300, 390];
const O_IN = (i: number) => `M290 ${O_PY(i)} C 360 ${O_PY(i)}, 370 260, ${O_BOX.x} 260`;
const O_OUTP = (i: number) => `M${O_BOX.x + O_BOX.w} 260 C ${O_BOX.x + O_BOX.w + 60} 260, ${O_BOX.x + O_BOX.w + 60} ${O_OUT_Y[i]}, 1300 ${O_OUT_Y[i]}`;

const OPill = ({ i, name }: { i: number; name: string }) => (
  <div style={{ position: 'absolute', left: 0, top: O_PY(i) - 22, width: 290, height: 44, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px', borderRadius: 999, border: `1.5px solid ${C.line2}`, background: '#FFFFFF', fontFamily: MONO, fontSize: 19, color: INK }}>
    <span style={{ width: 8, height: 8, borderRadius: 99, background: BLUE }} />
    {name}
  </div>
);

const OStage = ({ n, name, detail }: { n: string; name: string; detail: string }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, padding: '17px 0', borderTop: `1px solid ${C.line}` }}>
    <span style={{ fontFamily: MONO, fontSize: 19, color: BLUE, width: 30 }}>{n}</span>
    <span style={{ width: 170, fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em', color: INK }}>{name}</span>
    <span style={{ fontFamily: MONO, fontSize: 19, color: C.muted }}>{detail}</span>
  </div>
);

const OOut = ({ i, icon, name, sub }: { i: number; icon: IconName; name: string; sub: string }) => (
  <div style={{ position: 'absolute', left: 1300, top: O_OUT_Y[i] - 36, width: 380, height: 72, display: 'flex', alignItems: 'center', gap: 14 }}>
    <div style={{ width: 50, height: 50, borderRadius: 12, border: `1.5px solid ${BLUE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FFFFFF' }}>
      <Icon name={icon} size={26} color={BLUE} />
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <span style={{ fontSize: 24, fontWeight: 680, letterSpacing: '-0.015em', color: INK }}>{name}</span>
      <span style={{ fontFamily: MONO, fontSize: 16, color: C.muted }}>{sub}</span>
    </div>
  </div>
);

const Orchestrator: Page = () => (
  <Frame chapter={['01', 'sense']} source="opentide.org/docs/cli/query · crates/opentide-connectors · roadmap: orchestrator">
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <H>The orchestrator: one search, every platform.</H>
      <Hz h="next" size={19} />
    </div>
    <Lead maxWidth={1480}>A Rust service that schedules queries across every platform and tenant you connect, normalises the rows, and aggregates them into signals.</Lead>
    <div style={{ position: 'relative', height: 520, marginTop: 34 }}>
      <svg width={1680} height={520} viewBox="0 0 1680 520" aria-hidden style={{ position: 'absolute', inset: 0 }}>
        {O_PL.map((_, i) => (
          <path key={`i${i}`} d={O_IN(i)} fill="none" stroke={C.line2} strokeWidth={1.6} />
        ))}
        {O_OUT_Y.map((_, i) => (
          <path key={`o${i}`} d={O_OUTP(i)} fill="none" stroke={BLUE} strokeWidth={2} />
        ))}
      </svg>
      <OPill i={0} name="sentinel" />
      <OPill i={1} name="microsoft_defender" />
      <OPill i={2} name="splunk" />
      <OPill i={3} name="crowdstrike" />
      <OPill i={4} name="elastic" />
      <OPill i={5} name="google_secops" />
      <OPill i={6} name="datadog" />
      <OPill i={7} name="sentinel_one" />
      <div style={{ position: 'absolute', left: O_BOX.x, top: O_BOX.y, width: O_BOX.w, height: O_BOX.h, boxSizing: 'border-box', borderRadius: 20, border: `2px solid ${BLUE}`, background: '#FFFFFF', padding: '22px 34px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 16 }}>
          <TideMark size={36} />
          <span style={{ fontSize: 30, fontWeight: 760, letterSpacing: '-0.03em', color: INK }}>opentide orchestrator</span>
          <span style={{ marginLeft: 'auto', fontFamily: MONO, fontSize: 17, color: C.dim }}>rust service</span>
        </div>
        <OStage n="1" name="Schedule" detail="hunts, rules and backtests on a clock" />
        <OStage n="2" name="Fan out" detail="every tenant in parallel, with retries" />
        <OStage n="3" name="Normalise" detail="rows → host, user, ip, hash, process" />
        <OStage n="4" name="Aggregate" detail="signals scored by entity and objective" />
        <OStage n="5" name="Expose" detail="over MCP and an API, to agents and people" />
      </div>
      <OOut i={0} icon="radar" name="Signals by entity" sub="scored, deduplicated" />
      <OOut i={1} icon="search" name="Hunting leads" sub="to an analyst or an agent" />
      <OOut i={2} icon="chart" name="Backtest windows" sub="history for chapter 02" />
      <OOut i={3} icon="graph" name="Coverage telemetry" sub="which objectives fire" />
      <Pulse d={O_IN(0)} delay={0} dur={2.2} />
      <Pulse d={O_IN(2)} delay={0.6} dur={2.2} />
      <Pulse d={O_IN(4)} delay={1.1} dur={2.2} />
      <Pulse d={O_IN(5)} delay={1.6} dur={2.2} />
      <Pulse d={O_IN(7)} delay={0.3} dur={2.2} />
      <Pulse d={O_OUTP(0)} delay={0.9} dur={1.8} />
      <Pulse d={O_OUTP(1)} delay={1.5} dur={1.8} />
      <Pulse d={O_OUTP(2)} delay={0.2} dur={1.8} />
      <Pulse d={O_OUTP(3)} delay={1.2} dur={1.8} />
    </div>
    <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontSize: 19, color: C.muted }}>
      <Chip tone="solid" size={17}>
        in 1.1.0
      </Chip>
      <span>
        <span style={{ color: BLUE }}>opentide query --tenant all</span> · 12 platforms with a query runner · tenant connectors with TLS, proxy, retries
      </span>
    </div>
  </Frame>
);

// Signal aggregation: swimlanes per platform, hits over a day.
const S_LANES = ['microsoft_defender', 'sentinel', 'crowdstrike', 'splunk', 'datadog'];
const S_X0 = 250;
const S_W = 820; // chart width for 08:00–20:00
const S_LH = 100;
const sx = (h: number) => S_X0 + ((h - 8) / 12) * S_W;
// [lane, hour, isTarget]
const S_HITS: [number, number, boolean][] = [
  [0, 8.6, false], [0, 10.9, false], [0, 13.25, true], [0, 13.7, true], [0, 16.4, false], [0, 18.8, false],
  [1, 9.3, false], [1, 11.8, false], [1, 13.45, true], [1, 13.8, true], [1, 15.2, false], [1, 19.1, false],
  [2, 8.2, false], [2, 12.1, false], [2, 13.35, true], [2, 17.6, false],
  [3, 10.2, false], [3, 13.6, true], [3, 14.9, false], [3, 18.2, false],
  [4, 9.8, false], [4, 12.6, false], [4, 16.9, false], [4, 19.5, false],
];

const SignalAgg: Page = () => (
  <Frame chapter={['01', 'sense']} source="roadmap: orchestrator · signals and entities per opentide.org/docs/usage/concepts/object-model">
    <H>Signals converge on an entity, not on a rule.</H>
    <Lead maxWidth={1680}>Six weak hits on four platforms are noise one by one. Around one host in forty minutes, they are an intrusion.</Lead>
    <div style={{ display: 'flex', gap: 48, marginTop: 40, flex: 1 }}>
      <div style={{ position: 'relative', width: 1090, height: 5 * S_LH + 60 }}>
        <div className="ot ot-fade" style={{ animationDelay: '900ms', position: 'absolute', left: sx(13.1), top: -8, width: sx(13.85) - sx(13.1), height: 5 * S_LH + 16, background: C.blueSoft, border: `1.5px solid ${C.blueLine}`, borderRadius: 12 }} />
        <div className="ot ot-fade" style={{ animationDelay: '1100ms', position: 'absolute', left: sx(13.85) + 14, top: -6, fontFamily: MONO, fontSize: 18, color: BLUE, whiteSpace: 'nowrap' }}>
          host:wks-0412 · 40 min
        </div>
        {S_LANES.map((l, i) => (
          <div key={l} style={{ position: 'absolute', left: 0, top: i * S_LH, width: 1090, height: S_LH, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${C.line}` }}>
            <span style={{ width: S_X0 - 20, fontFamily: MONO, fontSize: 18, color: C.muted, textAlign: 'right', paddingRight: 20 }}>{l}</span>
          </div>
        ))}
        {S_HITS.map(([lane, h, t], i) => (
          <div
            key={i}
            className="ot ot-pop"
            style={{
              animationDelay: `${120 + i * 40}ms`,
              position: 'absolute',
              left: sx(h) - (t ? 11 : 7),
              top: lane * S_LH + S_LH / 2 - (t ? 11 : 7),
              width: t ? 22 : 14,
              height: t ? 22 : 14,
              borderRadius: 99,
              background: t ? BLUE : '#FFFFFF',
              border: `2px solid ${t ? BLUE : C.line2}`,
            }}
          />
        ))}
        <div style={{ position: 'absolute', left: S_X0, top: 5 * S_LH + 16, width: S_W, display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 17, color: C.dim }}>
          <span>08:00</span>
          <span>11:00</span>
          <span>14:00</span>
          <span>17:00</span>
          <span>20:00</span>
        </div>
      </div>
      <div {...rise(1200)} style={{ ...rise(1200).style, flex: 1, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Label>one aggregated signal</Label>
        <Code
          lang="json"
          size={21}
          lh={1.6}
          title={
            <>
              <Icon name="radar" size={18} color={C.muted} /> orchestrator output
            </>
          }
          tag="illustrative"
          code={`{
  "entity": "host:wks-0412",
  "window": "13:10–13:50",
  "platforms": 4,
  "hits": 6,
  "objectives": ["credential access",
                 "lateral movement"],
  "techniques": ["T1003.001", "T1021.002"],
  "score": 0.91,
  "next": "hunt lead"
}`}
        />
      </div>
    </div>
  </Frame>
);

// Open EDR
const EdrNode = ({ x, y, w, h, icon, title, sub, solid, dashed }: { x: number; y: number; w: number; h: number; icon: IconName; title: string; sub: string; solid?: boolean; dashed?: boolean }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 16, border: `2px ${dashed ? 'dashed' : 'solid'} ${BLUE}`, background: solid ? BLUE : '#FFFFFF', display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px' }}>
    <Icon name={icon} size={32} color={solid ? '#FFFFFF' : BLUE} />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <span style={{ fontSize: 26, fontWeight: 720, letterSpacing: '-0.02em', color: solid ? '#FFFFFF' : INK }}>{title}</span>
      <span style={{ fontFamily: MONO, fontSize: 17, color: solid ? 'rgba(255,255,255,0.78)' : C.muted }}>{sub}</span>
    </div>
  </div>
);

const Principle = ({ name, text, delay }: { name: string; text: string; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, display: 'flex', flexDirection: 'column', gap: 6, padding: '17px 0', borderTop: `1px solid ${C.line}` }}>
    <span style={{ fontSize: 27, fontWeight: 680, letterSpacing: '-0.02em', color: INK }}>{name}</span>
    <span style={{ fontSize: 22, lineHeight: 1.4, color: C.muted }}>{text}</span>
  </div>
);

const EDR_OS: [string, string][] = [
  ['windows', 'ETW'],
  ['linux', 'eBPF'],
  ['macOS', 'Endpoint Security'],
];

const OpenEdr: Page = () => (
  <Frame chapter={['01', 'sense']} source="roadmap: open EDR (an opportunity under the opentide project) · visibility.toml per opentide.org/docs/usage/configuration">
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <H>An open EDR that is a pleasure to run.</H>
      <Hz h="exploring" size={19} />
    </div>
    <Lead maxWidth={1680}>A lightweight Rust agent and a central server, built so detections, tests and telemetry share one spec from day one.</Lead>
    <div style={{ display: 'flex', gap: 64, marginTop: 40, flex: 1 }}>
      <div style={{ position: 'relative', width: 820, height: 560 }}>
        <svg width={820} height={560} viewBox="0 0 820 560" aria-hidden style={{ position: 'absolute', inset: 0 }}>
          <path d="M136 72 V140 H410 V170" fill="none" stroke={C.line2} strokeWidth={1.8} />
          <path d="M410 72 V170" fill="none" stroke={C.line2} strokeWidth={1.8} />
          <path d="M684 72 V140 H410 V170" fill="none" stroke={C.line2} strokeWidth={1.8} />
          <path d="M410 266 V320" fill="none" stroke={BLUE} strokeWidth={2.2} />
          <path d="M410 416 V450 H200 V480" fill="none" stroke={BLUE} strokeWidth={2.2} />
          <path d="M410 416 V450 H620 V480" fill="none" stroke={BLUE} strokeWidth={2.2} />
          <DHead x={410} y={170} dir="d" color={C.line2} />
          <DHead x={410} y={320} dir="d" color={BLUE} />
          <DHead x={200} y={480} dir="d" color={BLUE} />
          <DHead x={620} y={480} dir="d" color={BLUE} />
        </svg>
        {EDR_OS.map(([os, src], i) => (
          <div key={os} style={{ position: 'absolute', left: i * 274, top: 0, width: 272, height: 72, boxSizing: 'border-box', borderRadius: 14, border: `1.5px solid ${C.line2}`, background: C.paper, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
            <span style={{ fontSize: 23, fontWeight: 650, color: INK }}>{os}</span>
            <span style={{ fontFamily: MONO, fontSize: 16, color: C.muted }}>{src}</span>
          </div>
        ))}
        <EdrNode x={160} y={170} w={500} h={96} icon="cpu" title="Agent" sub="Rust · one static binary" dashed />
        <EdrNode x={160} y={320} w={500} h={96} icon="server" title="Central server" sub="policy · telemetry store · rule deploy" dashed />
        <EdrNode x={20} y={480} w={360} h={80} icon="rule" title="opentide rules" sub="validated by the engine" solid />
        <EdrNode x={440} y={480} w={360} h={80} icon="radar" title="orchestrator" sub="queried like any platform" />
        <Pulse d="M410 72 V170" delay={0} dur={1.6} size={9} />
        <Pulse d="M136 72 V140 H410 V170" delay={0.5} dur={1.8} size={9} />
        <Pulse d="M684 72 V140 H410 V170" delay={1.0} dur={1.8} size={9} />
        <Pulse d="M410 266 V320" delay={0.8} dur={1.2} size={9} />
        <Pulse d="M410 416 V450 H620 V480" delay={1.3} dur={1.6} size={9} />
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Principle name="One static binary" text="Small, predictable, easy to audit and to ship." delay={200} />
        <Principle name="Rules from the spec" text="The same threat → objective → rule chain, checked by the same engine." delay={280} />
        <Principle name="Telemetry with a schema" text="Declared in visibility.toml: tests and backtests work on day one." delay={360} />
        <Principle name="Open by default" text="Open source, an open telemetry format, no lock-in." delay={440} />
      </div>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// 02 · PROVE
// ─────────────────────────────────────────────────────────────────────────────
const DividerProve: Page = () => (
  <Divider
    n="02"
    chapter="prove"
    title={
      <>
        Prove it before
        <br />
        it ships.
      </>
    }
    sub="Unit tests with logs an agent writes from the schema. Backtests on real history. An alert budget CI enforces. All of it on a server."
    fill={0.21}
    seed={0.62}
    text={Q_PROVE}
  />
);

// Test runner pipeline strip
const T_ST: { x: number; icon: IconName; name: string; sub: string }[] = [
  { x: 0, icon: 'doc', name: 'Cases', sub: 'tests: in the rule' },
  { x: 345, icon: 'flow', name: 'Inject', sub: 'ingestion API' },
  { x: 690, icon: 'server', name: 'Platform', sub: 'a test tenant' },
  { x: 1035, icon: 'search', name: 'Run', sub: "the rule's query" },
  { x: 1380, icon: 'check', name: 'Assert', sub: 'alert · no_alert' },
];
const TStation = ({ x, icon, name, sub }: { x: number; icon: IconName; name: string; sub: string }) => (
  <div style={{ position: 'absolute', left: x, top: 0, width: 300, height: 84, boxSizing: 'border-box', borderRadius: 14, border: `1.5px solid ${BLUE}`, background: '#FFFFFF', display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px' }}>
    <Icon name={icon} size={28} color={BLUE} />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <span style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', color: INK }}>{name}</span>
      <span style={{ fontFamily: MONO, fontSize: 16, color: C.muted }}>{sub}</span>
    </div>
  </div>
);

const TestRunner: Page = () => (
  <Frame chapter={['02', 'prove']} source="roadmap: test runner · rule::1.1 per specifications/specs/objects">
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <H>Detections get unit tests.</H>
      <Hz h="next" size={19} />
    </div>
    <Lead maxWidth={1560}>Each rule carries its cases: events that must fire it, events that must not. The runner injects them through the platform's ingestion and checks the verdict.</Lead>
    <div style={{ position: 'relative', height: 84, marginTop: 36 }}>
      <svg width={1680} height={84} viewBox="0 0 1680 84" aria-hidden style={{ position: 'absolute', inset: 0 }}>
        <path d="M300 42 H345 M645 42 H690 M990 42 H1035 M1335 42 H1380" stroke={BLUE} strokeWidth={2.2} />
      </svg>
      {T_ST.map((t) => (
        <TStation key={t.name} x={t.x} icon={t.icon} name={t.name} sub={t.sub} />
      ))}
      <Pulse d="M150 42 H1530" delay={0} dur={3.2} />
    </div>
    <div style={{ display: 'flex', gap: 40, marginTop: 36 }}>
      <Code
        lang="yaml"
        size={20}
        lh={1.5}
        title={
          <>
            <Icon name="doc" size={18} color={C.muted} /> objects/rules/lsass-access.yaml
          </>
        }
        tag="illustrative"
        style={{ width: 780 }}
        code={`rule:
  status: STAGING
  techniques: [T1003.001]
tests:
  - name: procdump dumps lsass
    expect: alert
    events: tests/lsass/procdump.jsonl
  - name: comsvcs minidump via rundll32
    expect: alert
    events: tests/lsass/comsvcs.jsonl
  - name: defender scan reads lsass
    expect: no_alert
    events: tests/lsass/defender-scan.jsonl`}
      />
      <Term title="opentide test" tag="illustrative" size={20} style={{ flex: 1 }}>
        <TL line={{ t: '$ opentide test --file objects/rules/lsass-access.yaml', k: 'cmd' }} />
        <TL line={{ t: 'inject  3 cases → DeviceProcessEvents · test tenant' }} />
        <TL line={{ t: '' }} />
        <TL line={{ t: 'procdump dumps lsass           alert     1 row', k: 'ok' }} />
        <TL line={{ t: 'comsvcs minidump via rundll32  alert     1 row', k: 'ok' }} />
        <TL line={{ t: 'defender scan reads lsass      no_alert  1 row', k: 'bad' }} />
        <TL line={{ t: '    MsMpEng.exe opened lsass: a false positive', k: 'dim' }} />
        <TL line={{ t: '' }} />
        <TL line={{ t: '✗ 2 passed · 1 failed · exit 1', k: 'sum-bad' }} />
        <TL line={{ t: '' }} />
        <TL line={{ t: '→ exclude the scanner, or expect it as a case', k: 'dim' }} />
        <TL line={{ t: '→ opentide backtest --file … · what the fix costs', k: 'dim' }} />
      </Term>
    </div>
  </Frame>
);

// Synthetic logs
const SynIn = ({ n, title, children }: { n: string; title: string; children: ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <span style={{ fontFamily: MONO, fontSize: 18, color: C.muted }}>
      <span style={{ color: BLUE }}>{n}</span> {title}
    </span>
    {children}
  </div>
);

// Connectors: three inputs (left, at their box centres) → agent (100, 330) → the event panel.
const SY_P = [
  'M0 145 C 60 145, 40 330, 100 330',
  'M0 362 C 50 362, 50 330, 100 330',
  'M0 515 C 60 515, 40 330, 100 330',
  'M100 330 C 160 330, 140 173, 200 173',
];

const SynthLogs: Page = () => (
  <Frame chapter={['02', 'prove']} source="opentide.org/docs/usage/configuration (visibility.toml columns) · opentide.org/docs/cli/lsp · roadmap: synthetic logs">
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <H>Synthetic logs, written from the schema.</H>
      <Hz h="next" size={19} />
    </div>
    <Lead maxWidth={1560}>An agent that knows the dataset, its columns and their types writes the events a real sensor would emit. The engine checks them before injection.</Lead>
    <div style={{ display: 'flex', alignItems: 'stretch', gap: 0, marginTop: 36, flex: 1 }}>
      <div {...rise(80)} style={{ ...rise(80).style, width: 640, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <SynIn n="1" title="the dataset · in 1.1.0">
          <Code
            lang="toml"
            size={18}
            lh={1.5}
            code={`[[logsources]]
name = "DeviceProcessEvents"
description = "Process creation, MDE"
system = "microsoft_defender"
[logsources.columns]
FileName = { type = "string" }
ProcessCommandLine = { type = "string" }`}
          />
        </SynIn>
        <SynIn n="2" title="the catalog · in 1.1.0">
          <div style={{ padding: '14px 18px', background: C.paper, border: `1px solid ${C.line}`, borderRadius: 14, fontSize: 22, color: INK, lineHeight: 1.45 }}>
            Every table, column and type the language server knows, with hover docs.
          </div>
        </SynIn>
        <SynIn n="3" title="the objective's signal">
          <div style={{ padding: '14px 18px', background: C.paper, border: `1px solid ${C.line}`, borderRadius: 14, fontSize: 22, color: INK, lineHeight: 1.45 }}>
            What behaviour to produce: a process that opens lsass with read access.
          </div>
        </SynIn>
      </div>
      <div style={{ position: 'relative', width: 200 }}>
        <svg width={200} height={560} viewBox="0 0 200 560" aria-hidden style={{ position: 'absolute', inset: 0 }}>
          <path d={SY_P[0]} fill="none" stroke={C.line2} strokeWidth={1.8} />
          <path d={SY_P[1]} fill="none" stroke={C.line2} strokeWidth={1.8} />
          <path d={SY_P[2]} fill="none" stroke={C.line2} strokeWidth={1.8} />
          <path d={SY_P[3]} fill="none" stroke={BLUE} strokeWidth={2.2} />
        </svg>
        <div style={{ position: 'absolute', left: 44, top: 274, width: 112, height: 112, borderRadius: 999, background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 2 }}>
          <span className="ot-ping" style={{ position: 'absolute', inset: 0, borderRadius: 999, border: `2px solid ${BLUE}` }} />
          <Icon name="agent" size={40} color="#FFFFFF" />
          <span style={{ fontFamily: MONO, fontSize: 15, color: '#FFFFFF' }}>agent</span>
        </div>
        <Pulse d={SY_P[0]} delay={0} dur={1.8} size={9} />
        <Pulse d={SY_P[1]} delay={0.6} dur={1.8} size={9} />
        <Pulse d={SY_P[2]} delay={1.2} dur={1.8} size={9} />
        <Pulse d={SY_P[3]} delay={0.9} dur={1.4} size={9} />
      </div>
      <div {...rise(400)} style={{ ...rise(400).style, flex: 1, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Code
          lang="json"
          variant="navy"
          size={19}
          lh={1.55}
          title={
            <>
              <Icon name="flask" size={18} color={NV.foam} /> tests/lsass/procdump.jsonl
            </>
          }
          tag="illustrative"
          code={`{
  "Timestamp": "2026-12-03T13:12:44Z",
  "DeviceName": "wks-0412",
  "AccountName": "j.doe",
  "FileName": "procdump64.exe",
  "ProcessCommandLine":
    "procdump64.exe -ma lsass.exe l.dmp",
  "InitiatingProcessFileName": "cmd.exe"
}`}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontFamily: MONO, fontSize: 19 }}>
          <span style={{ color: C.green }}>✓ every column exists in DeviceProcessEvents</span>
          <span style={{ color: C.green }}>✓ every value has its column's type</span>
          <span style={{ color: C.green }}>✓ the rule fires on it, the near-miss does not</span>
        </div>
      </div>
    </div>
  </Frame>
);

// Backtesting chart
const BT = [5, 7, 4, 8, 6, 3, 2, 7, 9, 8, 6, 14, 18, 7, 6, 3, 2, 8, 9, 7, 6, 13, 19, 8, 5, 3, 2, 7, 9, 8];
const BT_BUDGET = 12;
const BT_H = 400; // chart plot height
const BT_MAX = 20;
const BT_BW = 26;
const BT_GAP = 9;
const by = (v: number) => BT_H - (v / BT_MAX) * BT_H;

const BtStat = ({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: 'bad' }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 20, padding: '16px 0', borderTop: `1px solid ${C.line}` }}>
    <span style={{ fontFamily: MONO, fontSize: 19, color: C.muted }}>{label}</span>
    <span style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
      <span style={{ fontSize: 34, fontWeight: 740, letterSpacing: '-0.03em', color: tone === 'bad' ? C.red : INK }}>{value}</span>
      {sub && <span style={{ fontFamily: MONO, fontSize: 17, color: C.dim }}>{sub}</span>}
    </span>
  </div>
);

const Backtest: Page = () => (
  <Frame chapter={['02', 'prove']} source="opentide.org/docs/cli/query (--rule, --tenant all, --since) · roadmap: backtesting">
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <H>Replay every rule on history before it ships.</H>
      <Hz h="next" size={19} />
    </div>
    <Lead maxWidth={1500}>The orchestrator runs the new query over the last thirty days of every tenant and reports what it would have cost your analysts.</Lead>
    <div style={{ display: 'flex', gap: 64, marginTop: 40 }}>
      <div style={{ position: 'relative', width: 1080, height: BT_H + 70 }}>
        <div style={{ position: 'absolute', left: 0, top: -4, fontFamily: MONO, fontSize: 17, color: C.dim }}>alerts / day · lsass-access · 3 tenants</div>
        <div style={{ position: 'absolute', left: 50, top: 30, width: 1030, height: BT_H }}>
          {[0, 5, 10, 15, 20].map((v) => (
            <div key={v} style={{ position: 'absolute', left: 0, right: 0, top: by(v), borderTop: `1px solid ${v === 0 ? C.line2 : C.line}` }}>
              <span style={{ position: 'absolute', left: -50, top: -12, width: 36, textAlign: 'right', fontFamily: MONO, fontSize: 16, color: C.dim }}>{v}</span>
            </div>
          ))}
          {BT.map((v, i) => (
            <div
              key={i}
              className="ot ot-bar"
              style={{
                animationDelay: `${100 + i * 28}ms`,
                position: 'absolute',
                left: 12 + i * (BT_BW + BT_GAP),
                top: by(v),
                width: BT_BW,
                height: BT_H - by(v),
                borderRadius: '5px 5px 0 0',
                background: v > BT_BUDGET ? C.red : BLUE,
                opacity: v > BT_BUDGET ? 1 : 0.85,
              }}
            />
          ))}
          <div className="ot ot-grow" style={{ animationDelay: '1000ms', position: 'absolute', left: 0, right: 0, top: by(BT_BUDGET), borderTop: `2.5px dashed ${INK}` }}>
            <span style={{ position: 'absolute', right: 0, top: -34, fontFamily: MONO, fontSize: 18, color: INK, background: '#FFFFFF', padding: '0 6px' }}>budget 12 / day</span>
          </div>
          <div className="ot ot-fade" style={{ animationDelay: '1300ms', position: 'absolute', left: 12 + 22 * (BT_BW + BT_GAP) - 250, top: by(19) - 6, width: 236, textAlign: 'right', fontFamily: MONO, fontSize: 17, lineHeight: 1.4, color: C.red }}>
            patch Tuesdays:
            <br />
            CcmExec.exe → lsass
          </div>
          <div style={{ position: 'absolute', left: 12, top: BT_H + 14, width: 30 * (BT_BW + BT_GAP), display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 16, color: C.dim }}>
            <span>3 Nov</span>
            <span>17 Nov</span>
            <span>2 Dec</span>
          </div>
        </div>
      </div>
      <div {...rise(600)} style={{ ...rise(600).style, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <BtStat label="window" value="30 days" sub="3 tenants" />
        <BtStat label="would have fired" value="219" sub="alerts" />
        <BtStat label="p95" value="18" sub="/ day" tone="bad" />
        <BtStat label="days over budget" value="4" sub="of 30" tone="bad" />
        <div style={{ marginTop: 18, padding: '16px 20px', background: C.paper, borderRadius: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Label style={{ fontSize: 17 }}>the agent proposes</Label>
          <span style={{ fontFamily: MONO, fontSize: 18, color: INK, lineHeight: 1.45 }}>
            | where InitiatingProcessFileName
            <br />
            {'    '}!~ "CcmExec.exe"
          </span>
          <span style={{ fontFamily: MONO, fontSize: 17, color: C.muted }}>replayed: p95 4 / day</span>
        </div>
      </div>
    </div>
    <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontSize: 19, color: C.muted }}>
      <Chip tone="solid" size={17}>
        in 1.1.0
      </Chip>
      <span>
        <span style={{ color: BLUE }}>opentide query --platform sentinel --rule &lt;uuid&gt; --tenant all --since 7d</span> already runs a rule on history
      </span>
    </div>
  </Frame>
);

// Alert budget
const Seg = ({ w, bg, border, label, value, delay, hatch }: { w: number; bg: string; border?: string; label: string; value: string; delay: number; hatch?: boolean }) => (
  <div className="ot ot-grow" style={{ animationDelay: `${delay}ms`, width: w, display: 'flex', flexDirection: 'column', gap: 10 }}>
    <div
      style={{
        height: 70,
        background: hatch ? `repeating-linear-gradient(135deg, ${bg} 0 10px, #FFFFFF 10px 16px)` : bg,
        border: border ?? 'none',
        boxSizing: 'border-box',
      }}
    />
    <span style={{ fontFamily: MONO, fontSize: 18, color: C.muted, whiteSpace: 'nowrap' }}>
      <span style={{ color: INK, fontWeight: 600 }}>{value}</span> {label}
    </span>
  </div>
);

const PX = 1500 / 415; // px per alert/day

const Budget: Page = () => (
  <Frame chapter={['02', 'prove']} source="roadmap: alert budgets in CI · CI gates per opentide.org/docs/usage/workflows/ci-cd">
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <H>An alert budget, enforced in CI.</H>
      <Hz h="next" size={19} />
    </div>
    <Lead maxWidth={1680}>An agent can draft fifty rules a day. The budget decides how many your analysts can afford. CI holds the line.</Lead>
    <div style={{ position: 'relative', marginTop: 84, height: 150 }}>
      <div style={{ display: 'flex', gap: 0 }}>
        <Seg w={296 * PX} bg={BLUE} label="PRODUCTION rules" value="296" delay={100} />
        <Seg w={48 * PX} bg="rgba(0,20,137,0.45)" label="STAGING" value="48" delay={400} />
        <Seg w={56 * PX} bg="rgba(0,20,137,0.6)" hatch label="" value="" delay={650} />
        <Seg w={15 * PX} bg={C.red} hatch label="" value="" delay={850} />
      </div>
      <div style={{ position: 'absolute', left: 400 * PX, top: -30, height: 112, borderLeft: `3px solid ${INK}` }}>
        <span style={{ position: 'absolute', left: -330, top: -6, width: 316, textAlign: 'right', fontFamily: MONO, fontSize: 18, color: INK, whiteSpace: 'nowrap' }}>SOC capacity · 400 / day</span>
      </div>
      <span style={{ position: 'absolute', left: 344 * PX, top: 82, fontFamily: MONO, fontSize: 18, color: C.muted, whiteSpace: 'nowrap' }}>
        <span style={{ color: INK, fontWeight: 600 }}>+71</span> this PR
      </span>
      <span style={{ position: 'absolute', left: 1500, top: 82, fontFamily: MONO, fontSize: 18, color: C.red, whiteSpace: 'nowrap', fontWeight: 600 }}>+15 over</span>
    </div>
    <div style={{ display: 'flex', gap: 40, marginTop: 'auto' }}>
      <Code
        lang="toml"
        size={21}
        lh={1.5}
        title={
          <>
            <Icon name="gauge" size={18} color={C.muted} /> .opentide/configurations/budgets.toml
          </>
        }
        tag="illustrative"
        style={{ width: 640 }}
        code={`[soc]
alerts_per_day = 400

[rules]
p95_per_day = 12

[[objectives]]
name = "Credential access"
alerts_per_day = 60`}
      />
      <Term title="ci · backtest" tag="illustrative" size={21} style={{ flex: 1 }}>
        <TL line={{ t: '$ opentide backtest --changed --since 30d', k: 'cmd' }} />
        <TL line={{ t: '' }} />
        <TL line={{ t: 'lsass-access       p95 18/day   rule 12', k: 'bad' }} />
        <TL line={{ t: 'comsvcs-minidump   p95  2/day   rule 12', k: 'ok' }} />
        <TL line={{ t: 'Credential access   41 / 60 per day', k: 'ok' }} />
        <TL line={{ t: 'SOC capacity       415 / 400 per day', k: 'bad' }} />
        <TL line={{ t: '' }} />
        <TL line={{ t: '✗ 2 budgets exceeded · exit 1', k: 'sum-bad' }} />
        <TL line={{ t: '' }} />
        <TL line={{ t: '→ tune lsass-access, or raise a budget in review', k: 'dim' }} />
      </Term>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// 03 · MEASURE — a detection engineering benchmark
// ─────────────────────────────────────────────────────────────────────────────
const DividerMeasure: Page = () => (
  <Divider
    n="03"
    chapter="measure"
    title={
      <>
        Measure
        <br />
        every model.
      </>
    }
    sub="A detection engineering benchmark: real tasks, graded by the engine instead of another model. Any model, any harness, one score."
    fill={0.22}
    seed={0.71}
    text={Q_MEASURE}
  />
);

// Bench overview
const Grader = ({ n, name, cmd, h }: { n: string; name: string; cmd: string; h: Horizon }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 16, height: 56, borderTop: `1px solid ${C.line}` }}>
    <span style={{ width: 18, fontFamily: MONO, fontSize: 17, color: C.dim }}>{n}</span>
    <Icon name="check" size={22} color={BLUE} />
    <span style={{ flex: 1, fontSize: 23, fontWeight: 650, letterSpacing: '-0.015em', color: INK, whiteSpace: 'nowrap' }}>{name}</span>
    <span style={{ fontFamily: MONO, fontSize: 16, color: BLUE, whiteSpace: 'nowrap' }}>{cmd}</span>
    <span style={{ width: 104, display: 'flex', justifyContent: 'flex-end' }}>
      <Hz h={h} size={15} />
    </span>
  </div>
);

const BenchPrinciple = ({ title, text, delay }: { title: string; text: string; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, flex: 1, display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 16, borderTop: `2.5px solid ${BLUE}` }}>
    <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', color: INK }}>{title}</span>
    <span style={{ fontSize: 20, lineHeight: 1.4, color: C.muted }}>{text}</span>
  </div>
);

const Harness = ({ name, line, solid }: { name: string; line: string; solid?: boolean }) => (
  <div style={{ width: '100%', boxSizing: 'border-box', borderRadius: 12, border: `1.5px solid ${solid ? BLUE : C.line2}`, background: solid ? C.blueSoft : '#FFFFFF', padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: 4 }}>
    <span style={{ fontSize: 21, fontWeight: 680, color: INK }}>{name}</span>
    <span style={{ fontFamily: MONO, fontSize: 15, color: C.muted }}>{line}</span>
  </div>
);

const Bench: Page = () => (
  <Frame chapter={['03', 'measure']} source="roadmap: detection engineering benchmark · graders per opentide.org/docs/cli/validate and roadmap: test, backtest">
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <H>A benchmark for detection engineering.</H>
      <Hz h="next" size={19} />
    </div>
    <Lead maxWidth={1680}>Tasks taken from real detection work. Any model attempts them, and the engine grades every answer.</Lead>
    <div style={{ position: 'relative', height: 460, marginTop: 40 }}>
      <svg width={1680} height={460} viewBox="0 0 1680 460" aria-hidden style={{ position: 'absolute', inset: 0 }}>
        <path d="M400 230 L520 230 M880 230 L1000 230" fill="none" stroke={BLUE} strokeWidth={2} />
        <DHead x={518} y={230} dir="r" color={BLUE} />
        <DHead x={998} y={230} dir="r" color={BLUE} />
      </svg>
      <span style={{ position: 'absolute', left: 400, width: 120, top: 196, textAlign: 'center', fontFamily: MONO, fontSize: 16, color: C.muted }}>the task</span>
      <span style={{ position: 'absolute', left: 880, width: 120, top: 196, textAlign: 'center', fontFamily: MONO, fontSize: 16, color: C.muted }}>its answer</span>

      {/* the task */}
      <div {...rise(60)} style={{ ...rise(60).style, position: 'absolute', left: 0, top: 0, width: 400, height: 460, boxSizing: 'border-box', borderRadius: 16, border: `1px solid ${C.line2}`, background: C.paper, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 18px', borderBottom: `1px solid ${C.line}`, fontFamily: MONO, fontSize: 16, color: C.muted }}>
          <Icon name="doc" size={18} color={C.muted} />
          tasks/tune/lsass-access-001
        </div>
        <div style={{ padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}>
          <Chip tone="accent" size={16} style={{ alignSelf: 'flex-start' }}>
            track · tune
          </Chip>
          <span style={{ fontSize: 25, lineHeight: 1.38, fontWeight: 560, color: INK, letterSpacing: '-0.012em' }}>
            “lsass-access fires 18 times a day at p95. Bring it under 12 without losing a true positive.”
          </span>
          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 6, fontFamily: MONO, fontSize: 17, color: C.muted, whiteSpace: 'pre' }}>
            <span style={{ color: C.dim }}>given</span>
            <span>repo     fixtures/soc-small</span>
            <span>history  30 days · 3 tenants</span>
            <span>budget   12 alerts / day</span>
          </div>
        </div>
      </div>

      {/* the model */}
      <div {...rise(180)} style={{ ...rise(180).style, position: 'absolute', left: 520, top: 50, width: 360, height: 360, boxSizing: 'border-box', borderRadius: 16, border: `1.5px dashed ${C.blueLine}`, background: '#FFFFFF', padding: '22px 22px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        <Icon name="agent" size={40} color={BLUE} />
        <span style={{ fontFamily: MONO, fontSize: 16, color: C.dim }}>model under test</span>
        <span style={{ fontSize: 34, fontWeight: 760, letterSpacing: '-0.03em', color: INK }}>any model</span>
        <div style={{ marginTop: 'auto', width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Harness name="bare" line="the prompt and the files" />
          <Harness name="+ opentide MCP" line="11 tools · the language server" solid />
        </div>
      </div>

      {/* the graders */}
      <div {...rise(300)} style={{ ...rise(300).style, position: 'absolute', left: 1000, top: 0, width: 680, height: 460, boxSizing: 'border-box', borderRadius: 20, border: `2px solid ${BLUE}`, background: '#FFFFFF', padding: '18px 28px 22px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 12 }}>
          <TideMark size={34} />
          <span style={{ fontSize: 28, fontWeight: 760, letterSpacing: '-0.03em', color: INK }}>graded by the engine</span>
          <span style={{ marginLeft: 'auto', fontFamily: MONO, fontSize: 16, color: C.dim }}>no judge model</span>
        </div>
        <Grader n="1" name="Schema, vocabularies" cmd="validate --strict" h="shipped" />
        <Grader n="2" name="Queries, 12 languages" cmd="validate --queries" h="shipped" />
        <Grader n="3" name="Unit tests, synthetic events" cmd="test" h="next" />
        <Grader n="4" name="Backtest against the budget" cmd="backtest" h="next" />
        <Grader n="5" name="Ground truth" cmd="techniques · coverage" h="next" />
        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 18, height: 58, padding: '0 22px', borderRadius: 12, background: BLUE }}>
          <span style={{ fontSize: 26, fontWeight: 740, color: '#FFFFFF' }}>score</span>
          <span style={{ fontFamily: MONO, fontSize: 18, color: 'rgba(255,255,255,0.85)', whiteSpace: 'nowrap' }}>= graders passed ÷ graders run</span>
        </div>
      </div>
      <Pulse d="M400 230 L520 230" delay={0} dur={1.4} size={9} />
      <Pulse d="M880 230 L1000 230" delay={0.7} dur={1.4} size={9} />
    </div>
    <div style={{ marginTop: 'auto', display: 'flex', gap: 40 }}>
      <BenchPrinciple title="No judge model" text="Verdicts come from the engine: deterministic, cheap, repeatable." delay={500} />
      <BenchPrinciple title="Held-out tasks" text="Built from real catalogues, with a private split nobody trains on." delay={580} />
      <BenchPrinciple title="Pinned" text="Engine version, fixtures and history are fixed in every task." delay={660} />
      <BenchPrinciple title="Open" text="Tasks, harness and scores are public. Anyone can submit a run." delay={740} />
    </div>
  </Frame>
);

// Leading examples
const EX_COLS = '270px 1fr 300px 400px';
const ExRow = ({ icon, track, task, by, pass, delay }: { icon: IconName; track: string; task: string; by: string; pass: string; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, display: 'grid', gridTemplateColumns: EX_COLS, columnGap: 32, alignItems: 'center', padding: '22px 0', borderTop: `1px solid ${C.line}` }}>
    <span style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, fontWeight: 720, letterSpacing: '-0.02em', color: INK }}>
      <Icon name={icon} size={28} color={BLUE} />
      {track}
    </span>
    <span style={{ fontSize: 23, lineHeight: 1.36, color: INK, letterSpacing: '-0.01em' }}>“{task}”</span>
    <span style={{ fontFamily: MONO, fontSize: 18, color: BLUE }}>{by}</span>
    <span style={{ fontSize: 21, lineHeight: 1.36, color: C.muted }}>{pass}</span>
  </div>
);

const BenchTasks: Page = () => (
  <Frame chapter={['03', 'measure']} source="roadmap: detection engineering benchmark, first task set · diagnostics per opentide.org/docs/cli/diagnostics">
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <H>Six tasks every model should pass.</H>
      <Hz h="next" size={19} />
    </div>
    <Lead maxWidth={1680}>Leading examples from the first task set. Each one is written like a ticket and graded like a build.</Lead>
    <div style={{ marginTop: 34, display: 'grid', gridTemplateColumns: EX_COLS, columnGap: 32, paddingBottom: 12, fontFamily: MONO, fontSize: 18, color: C.dim }}>
      <span>track</span>
      <span>the task</span>
      <span>graded by</span>
      <span>passes when</span>
    </div>
    <ExRow icon="intel" track="Intel → chain" task="Read this report on LSASS dumping with comsvcs.dll. Write the threat, the objective and the rule." by="validate --strict · truth" pass="The chain is valid, maps to T1003.001, and the hidden tests fire." delay={80} />
    <ExRow icon="flow" track="Translate" task="Port this Sentinel rule to Splunk and Elastic." by="validate --queries · test" pass="All three queries parse and agree on every test event." delay={160} />
    <ExRow icon="warn" track="Fix" task="Make this repository validate clean." by="validate --json" pass="Zero errors, no new findings, and the smallest diff." delay={240} />
    <ExRow icon="gauge" track="Tune" task="lsass-access fires 18 times a day. Bring it under 12 without losing a true positive." by="backtest · test" pass="p95 ≤ 12 a day, and every alert case still fires." delay={320} />
    <ExRow icon="flask" track="Test" task="Write three events that must fire this rule, and three near-misses that must not." by="test · mutation" pass="The events are valid, and a mutated rule fails at least one of them." delay={400} />
    <ExRow icon="graph" track="Find the gap" task="Which objectives in this catalogue have no rule on Linux?" by="coverage · graph" pass="Exact match with the ground truth." delay={480} />
  </Frame>
);

// One task, end to end
const Records = ({ k, v }: { k: string; v: string }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, padding: '12px 0', borderTop: `1px solid ${C.line}` }}>
    <span style={{ width: 120, fontFamily: MONO, fontSize: 19, color: BLUE }}>{k}</span>
    <span style={{ fontSize: 22, color: C.muted }}>{v}</span>
  </div>
);

const BenchRun: Page = () => (
  <Frame chapter={['03', 'measure']} source="roadmap: detection engineering benchmark · task format and run output are illustrative">
    <H>One task, end to end.</H>
    <Lead maxWidth={1680}>The model gets the prompt and the fixtures. The engine has the last word.</Lead>
    <div style={{ display: 'flex', gap: 40, marginTop: 34 }}>
      <Code
        lang="toml"
        size={20}
        lh={1.45}
        title={
          <>
            <Icon name="doc" size={18} color={C.muted} /> tasks/tune/lsass-access-001.toml
          </>
        }
        tag="illustrative"
        style={{ width: 700 }}
        code={`[task]
id     = "tune/lsass-access-001"
track  = "tune"
engine = "1.1.0"
prompt = """
lsass-access fires 18 times a day at p95.
Bring it under 12 without losing a true positive.
"""

[given]
repo    = "fixtures/soc-small"
rule    = "objects/rules/lsass-access.yaml"
history = "30d · 3 tenants"

[grade]
validate     = "strict"
tests        = "all"
backtest_p95 = 12
max_diff     = 10`}
      />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Term title="opentide bench" tag="illustrative" size={20}>
          <TL line={{ t: '$ opentide bench run --task tune/lsass-access-001 --harness mcp', k: 'cmd' }} />
          <TL line={{ t: 'model-a · harness mcp · 9 tool calls · 47 s', k: 'dim' }} />
          <TL line={{ t: '' }} />
          <TL line={{ t: 'validate --strict    0 findings', k: 'ok' }} />
          <TL line={{ t: 'tests                3 / 3 alert cases fire', k: 'ok' }} />
          <TL line={{ t: 'backtest             p95 4 / day · budget 12', k: 'ok' }} />
          <TL line={{ t: 'diff                 14 lines · max 10', k: 'bad' }} />
          <TL line={{ t: '' }} />
          <TL line={{ t: '✗ 3 of 4 graders · score 0.75', k: 'sum-bad' }} />
          <TL line={{ t: '→ runs/2026-12-08/model-a/tune-lsass-access-001/', k: 'dim' }} />
        </Term>
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column' }}>
          <Label style={{ marginBottom: 6 }}>every run keeps</Label>
          <Records k="trace" v="each tool call the model made, in order" />
          <Records k="diff" v="exactly what it changed in the repository" />
          <Records k="verdicts" v="one per grader, straight from the engine" />
        </div>
      </div>
    </div>
  </Frame>
);

// Leaderboard (illustrative)
const LB_COLS = '400px repeat(6, 1fr) 170px';
const LB_TRACKS = ['chain', 'translate', 'fix', 'tune', 'test', 'gap'];
const LB_ROWS: { run: string; harness: string; s: number[] }[] = [
  { run: 'model a', harness: '+ opentide MCP', s: [0.82, 0.91, 0.97, 0.64, 0.71, 0.93] },
  { run: 'model b', harness: '+ opentide MCP', s: [0.76, 0.88, 0.95, 0.58, 0.66, 0.9] },
  { run: 'model a', harness: 'bare', s: [0.41, 0.52, 0.38, 0.22, 0.35, 0.47] },
  { run: 'model b', harness: 'bare', s: [0.37, 0.49, 0.33, 0.18, 0.3, 0.44] },
];
const fmt = (v: number) => v.toFixed(2).replace(/^0/, '');
const Cell = ({ v, strong }: { v: number; strong?: boolean }) => (
  <span style={{ height: 74, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `rgba(0,20,137,${(v * 0.88).toFixed(2)})`, color: v >= 0.55 ? '#FFFFFF' : INK, fontFamily: MONO, fontSize: strong ? 24 : 21, fontWeight: strong ? 700 : 500 }}>{fmt(v)}</span>
);

const UseCol = ({ n, text, delay }: { n: string; text: string; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, flex: 1, display: 'flex', gap: 14, paddingTop: 14, borderTop: `1px solid ${C.line2}` }}>
    <span style={{ fontFamily: MONO, fontSize: 18, color: C.dim, paddingTop: 3 }}>{n}</span>
    <span style={{ fontSize: 23, lineHeight: 1.38, color: INK, letterSpacing: '-0.01em' }}>{text}</span>
  </div>
);

const Leaderboard: Page = () => (
  <Frame chapter={['03', 'measure']} source="roadmap: detection engineering benchmark · scores are illustrative, no runs published yet">
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <H>A leaderboard for detection engineering.</H>
      <Hz h="then" size={19} />
    </div>
    <Lead maxWidth={1680}>Scores per track, per model, per harness. The first thing it will answer: how much does the engine add to a model?</Lead>
    <div style={{ marginTop: 36, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'grid', gridTemplateColumns: LB_COLS, columnGap: 8, fontFamily: MONO, fontSize: 18, color: C.dim, paddingBottom: 6 }}>
        <span>run · illustrative scores</span>
        {LB_TRACKS.map((t) => (
          <span key={t} style={{ textAlign: 'center' }}>
            {t}
          </span>
        ))}
        <span style={{ textAlign: 'center', color: INK }}>overall</span>
      </div>
      {LB_ROWS.map((r, i) => {
        const overall = r.s.reduce((a, b) => a + b, 0) / r.s.length;
        return (
          <div key={i} {...rise(100 + i * 90)} style={{ ...rise(100 + i * 90).style, display: 'grid', gridTemplateColumns: LB_COLS, columnGap: 8, alignItems: 'center' }}>
            <span style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
              <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', color: INK }}>{r.run}</span>
              <span style={{ fontFamily: MONO, fontSize: 18, color: r.harness === 'bare' ? C.muted : BLUE }}>{r.harness}</span>
            </span>
            {r.s.map((v, j) => (
              <Cell key={j} v={v} />
            ))}
            <Cell v={overall} strong />
          </div>
        );
      })}
      <div {...rise(480)} style={{ ...rise(480).style, display: 'grid', gridTemplateColumns: LB_COLS, columnGap: 8, alignItems: 'center' }}>
        <span style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
          <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', color: C.subtle }}>your model</span>
          <span style={{ fontFamily: MONO, fontSize: 18, color: C.dim }}>any harness</span>
        </span>
        <span style={{ gridColumn: 'span 7', height: 74, boxSizing: 'border-box', borderRadius: 10, border: `1.5px dashed ${C.blueLine}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 19, color: BLUE }}>
          opentide bench run --suite all --harness &lt;yours&gt;
        </span>
      </div>
    </div>
    <div style={{ marginTop: 'auto', display: 'flex', gap: 40 }}>
      <UseCol n="01" text="Choose the model your SOC runs on." delay={600} />
      <UseCol n="02" text="Prove that a fine-tune is better." delay={680} />
      <UseCol n="03" text="Catch a regression when a model updates." delay={760} />
      <UseCol n="04" text="Publish a score anyone can rerun." delay={840} />
    </div>
  </Frame>
);

// opentide server
const SrvRow = ({ icon, name, text, cmd, h }: { icon: IconName; name: string; text: string; cmd: string; h: Horizon }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '13px 0', borderTop: `1px solid ${C.line}` }}>
    <Icon name={icon} size={26} color={BLUE} />
    <span style={{ width: 196, fontSize: 24, fontWeight: 680, letterSpacing: '-0.02em', color: INK }}>{name}</span>
    <span style={{ flex: 1, fontSize: 20, color: C.muted }}>{text}</span>
    <span style={{ fontFamily: MONO, fontSize: 16, color: h === 'shipped' ? BLUE : C.subtle, whiteSpace: 'nowrap' }}>{cmd}</span>
  </div>
);

const Client = ({ y, name }: { y: number; name: string }) => (
  <div style={{ position: 'absolute', left: 0, top: y, width: 250, height: 54, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', borderRadius: 999, border: `1.5px solid ${C.line2}`, background: '#FFFFFF', fontSize: 21, fontWeight: 600, color: INK }}>
    <Icon name="agent" size={22} color={BLUE} />
    {name}
  </div>
);

const Server: Page = () => (
  <Frame chapter={['02', 'prove']} source="opentide.org/docs/cli/serve · crates/opentide-workspace (MemoryFs) · roadmap: opentide server">
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <H>opentide server: the whole workflow over MCP.</H>
      <Hz h="then" size={19} />
    </div>
    <Lead maxWidth={1560}>No repository to clone, nothing to install. Any agent connects to one server that keeps the versions, runs every check, test and backtest, and asks a person to approve.</Lead>
    <div style={{ position: 'relative', height: 500, marginTop: 34 }}>
      <svg width={1680} height={500} viewBox="0 0 1680 500" aria-hidden style={{ position: 'absolute', inset: 0 }}>
        <path d="M250 97 C 300 97, 300 250, 340 250 M250 187 C 300 187, 300 250, 340 250 M250 277 C 300 277, 300 250, 340 250 M250 367 C 300 367, 300 250, 340 250" fill="none" stroke={C.line2} strokeWidth={1.8} />
        <path d="M1360 250 C 1400 250, 1400 160, 1440 160 M1360 250 C 1400 250, 1400 340, 1440 340" fill="none" stroke={BLUE} strokeWidth={2} />
      </svg>
      <span style={{ position: 'absolute', left: 0, top: 30, fontFamily: MONO, fontSize: 17, color: C.dim }}>any MCP client · over https</span>
      <Client y={70} name="Claude Code" />
      <Client y={160} name="Copilot" />
      <Client y={250} name="Cursor" />
      <Client y={340} name="a SOC chat bot" />
      <div style={{ position: 'absolute', left: 340, top: 0, width: 1020, height: 500, boxSizing: 'border-box', borderRadius: 20, border: `2px solid ${BLUE}`, background: '#FFFFFF', padding: '20px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 12 }}>
          <TideMark size={36} />
          <span style={{ fontSize: 30, fontWeight: 760, letterSpacing: '-0.03em', color: INK }}>opentide server</span>
          <span style={{ marginLeft: 'auto', fontFamily: MONO, fontSize: 17, color: C.dim }}>same engine as the CLI</span>
        </div>
        <SrvRow icon="branch" name="Versions" text="every change a revision, every revision a diff" cmd="git-compatible" h="then" />
        <SrvRow icon="merge" name="Review" text="proposals, comments, approvals" cmd="review" h="next" />
        <SrvRow icon="check" name="Checks" text="schema, vocabularies, references, queries" cmd="validate · lint" h="shipped" />
        <SrvRow icon="flask" name="Simulation" text="unit tests and synthetic logs" cmd="test" h="next" />
        <SrvRow icon="chart" name="Backtesting" text="history, alert budgets" cmd="backtest" h="next" />
        <SrvRow icon="rocket" name="Deploy" text="plans, promotion, deployment state" cmd="deploy --plan" h="shipped" />
      </div>
      <div style={{ position: 'absolute', left: 1440, top: 124, width: 240, height: 72, boxSizing: 'border-box', borderRadius: 14, border: `1.5px solid ${BLUE}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 18px', gap: 4 }}>
        <span style={{ fontSize: 22, fontWeight: 680, color: INK }}>14 platforms</span>
        <span style={{ fontFamily: MONO, fontSize: 15, color: C.muted }}>deploy · query</span>
      </div>
      <div style={{ position: 'absolute', left: 1440, top: 304, width: 240, height: 72, boxSizing: 'border-box', borderRadius: 14, border: `1.5px dashed ${C.blueLine}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 18px', gap: 4 }}>
        <span style={{ fontSize: 22, fontWeight: 680, color: INK }}>a git mirror</span>
        <span style={{ fontFamily: MONO, fontSize: 15, color: C.muted }}>if you want one</span>
      </div>
      <Pulse d="M250 97 C 300 97, 300 250, 340 250" delay={0} dur={1.6} size={9} />
      <Pulse d="M250 277 C 300 277, 300 250, 340 250" delay={0.8} dur={1.6} size={9} />
      <Pulse d="M1360 250 C 1400 250, 1400 160, 1440 160" delay={0.4} dur={1.4} size={9} />
    </div>
    <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontSize: 19, color: C.muted }}>
      <Chip tone="solid" size={17}>
        in 1.1.0
      </Chip>
      <span>
        <span style={{ color: BLUE }}>opentide serve</span> keeps a workspace warm behind JSON-RPC · the workspace loads from disk or from memory (MemoryFs)
      </span>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// 04 · SHARE
// ─────────────────────────────────────────────────────────────────────────────
const DividerShare: Page = () => (
  <Divider
    n="04"
    chapter="share"
    title={
      <>
        Speak the
        <br />
        CTI language.
      </>
    }
    sub="Detections are intelligence. opentide already publishes them to MISP; next come OpenCTI, STIX 2.1 and TAXII 2.1, in both directions."
    fill={0.23}
    seed={0.83}
    text={Q_SHARE}
  />
);

const Spoke = ({ x, y, name, h, lines }: { x: number; y: number; name: string; h: Horizon; lines: ReactNode }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: 520, boxSizing: 'border-box', borderRadius: 16, border: `1.5px ${h === 'shipped' ? 'solid' : 'dashed'} ${h === 'shipped' ? BLUE : C.blueLine}`, background: h === 'shipped' ? C.blueSoft : '#FFFFFF', padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 10 }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontSize: 30, fontWeight: 740, letterSpacing: '-0.025em', color: INK }}>{name}</span>
      <Hz h={h} />
    </div>
    <span style={{ fontFamily: MONO, fontSize: 17, lineHeight: 1.5, color: C.muted }}>{lines}</span>
  </div>
);

const Cti: Page = () => (
  <Frame chapter={['04', 'share']} source="opentide.org/docs/cli/share · specifications/rfcs/0005-sharing-system · roadmap: OpenCTI, STIX 2.1, TAXII 2.1">
    <H>One object, every CTI platform, and back.</H>
    <Lead maxWidth={1560}>A Tide object is a threat, an objective or a rule, with an ontology and a taxonomy: the shape CTI platforms lack for detections.</Lead>
    <div style={{ position: 'relative', height: 520, marginTop: 30 }}>
      <svg width={1680} height={520} viewBox="0 0 1680 520" aria-hidden style={{ position: 'absolute', inset: 0 }}>
        <path d="M640 200 C 590 200, 580 90, 520 90" fill="none" stroke={BLUE} strokeWidth={2.2} />
        <path d="M640 330 C 590 330, 580 420, 520 420" fill="none" stroke={C.blueLine} strokeWidth={2} strokeDasharray="6 6" />
        <path d="M1040 200 C 1090 200, 1100 90, 1160 90" fill="none" stroke={C.blueLine} strokeWidth={2} strokeDasharray="6 6" />
        <path d="M1040 330 C 1090 330, 1100 420, 1160 420" fill="none" stroke={C.blueLine} strokeWidth={2} strokeDasharray="6 6" />
      </svg>
      <Spoke
        x={0}
        y={10}
        name="MISP"
        h="shipped"
        lines={
          <>
            opentide share · one Event per object
            <br />
            upstream MISP object "opentide"
            <br />
            TLP ceiling per destination
          </>
        }
      />
      <Spoke
        x={0}
        y={330}
        name="OpenCTI"
        h="then"
        lines={
          <>
            an [[opencti]] block in sharing.toml
            <br />
            foreseen by RFC 0005
          </>
        }
      />
      <Spoke
        x={1160}
        y={10}
        name="STIX 2.1"
        h="then"
        lines={
          <>
            bundles that carry the object intact
            <br />
            ATT&amp;CK as attack-pattern refs
          </>
        }
      />
      <Spoke
        x={1160}
        y={330}
        name="TAXII 2.1"
        h="then"
        lines={
          <>
            collections to publish to
            <br />
            and to subscribe from
          </>
        }
      />
      <div {...rise(200)} style={{ ...rise(200).style, position: 'absolute', left: 640, top: 60, width: 400 }}>
        <Code
          lang="yaml"
          size={19}
          lh={1.5}
          title={
            <>
              <TideMark size={18} /> a Tide object
            </>
          }
          code={`name: LSASS access by dump tools
metadata:
  schema: rule::1.1
  tlp: clear
rule:
  techniques: [T1003.001]
  detection_model: 4b1e…`}
        />
        <div style={{ marginTop: 14, textAlign: 'center', fontFamily: MONO, fontSize: 17, color: C.muted }}>out and back, identity kept</div>
      </div>
      <Pulse d="M640 200 C 590 200, 580 90, 520 90" delay={0} dur={1.6} />
      <Pulse d="M1040 200 C 1090 200, 1100 90, 1160 90" delay={0.8} dur={1.6} />
    </div>
    <div style={{ marginTop: 'auto', display: 'flex', gap: 40, fontSize: 23, color: INK }}>
      <span>
        <A>A document transport,</A> not a field mapper.
      </span>
      <span style={{ color: C.line2 }}>|</span>
      <span>
        <A>TLP decides</A> what leaves.
      </span>
      <span style={{ color: C.line2 }}>|</span>
      <span>
        <A>Sharing is not deployment.</A>
      </span>
    </div>
  </Frame>
);

// Ecosystem: layered architecture
type Tag = { t: string; h: Horizon };
const EcoChip = ({ t, h }: Tag) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      height: 46,
      padding: '0 18px',
      borderRadius: 10,
      fontFamily: MONO,
      fontSize: 20,
      whiteSpace: 'nowrap',
      color: h === 'shipped' ? INK : BLUE,
      background: h === 'shipped' ? '#FFFFFF' : h === 'exploring' ? 'transparent' : '#EEF1FA',
      border: `1.5px ${h === 'exploring' ? 'dashed' : 'solid'} ${h === 'shipped' ? C.line2 : C.blueLine}`,
      fontWeight: h === 'shipped' ? 400 : 600,
    }}
  >
    {t}
  </span>
);

const EcoLayer = ({ name, children, delay }: { name: string; children: ReactNode; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, display: 'flex', alignItems: 'center', gap: 28, padding: '22px 0', borderTop: `1px solid ${C.line}` }}>
    <span style={{ width: 200, fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em', color: INK }}>{name}</span>
    <div style={{ flex: 1, display: 'flex', flexWrap: 'wrap', gap: 10 }}>{children}</div>
  </div>
);

const Ecosystem: Page = () => (
  <Frame chapter={['04', 'share']} source="github.com/opentidehq · opentide.org/docs · roadmap, December 2026">
    <H>One spec. One engine. A whole tool chain.</H>
    <div style={{ display: 'flex', gap: 28, marginTop: 22, fontFamily: MONO, fontSize: 18, color: C.muted }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <EcoChip t="in 1.1.0" h="shipped" />
      </span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <EcoChip t="on the roadmap" h="next" />
      </span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <EcoChip t="exploring" h="exploring" />
      </span>
    </div>
    <div style={{ marginTop: 34, display: 'flex', flexDirection: 'column' }}>
      <EcoLayer name="Who" delay={60}>
        <EcoChip t="detection engineers" h="shipped" />
        <EcoChip t="analysts" h="shipped" />
        <EcoChip t="Claude Code" h="shipped" />
        <EcoChip t="Copilot" h="shipped" />
        <EcoChip t="Cursor" h="shipped" />
        <EcoChip t="any MCP client" h="shipped" />
      </EcoLayer>
      <EcoLayer name="Interfaces" delay={140}>
        <EcoChip t="cli" h="shipped" />
        <EcoChip t="mcp" h="shipped" />
        <EcoChip t="language server" h="shipped" />
        <EcoChip t="vs code" h="shipped" />
        <EcoChip t="tui" h="shipped" />
        <EcoChip t="sdk · python · rust · npm" h="shipped" />
        <EcoChip t="opentide server" h="then" />
      </EcoLayer>
      <EcoLayer name="Engine" delay={220}>
        <EcoChip t="validate" h="shipped" />
        <EcoChip t="lint" h="shipped" />
        <EcoChip t="deploy" h="shipped" />
        <EcoChip t="query" h="shipped" />
        <EcoChip t="share" h="shipped" />
        <EcoChip t="test" h="next" />
        <EcoChip t="backtest" h="next" />
        <EcoChip t="bench" h="next" />
      </EcoLayer>
      <EcoLayer name="Runtime" delay={300}>
        <EcoChip t="14 platforms" h="shipped" />
        <EcoChip t="orchestrator" h="next" />
        <EcoChip t="open EDR" h="exploring" />
      </EcoLayer>
      <EcoLayer name="Exchange" delay={380}>
        <EcoChip t="MISP" h="shipped" />
        <EcoChip t="OpenCTI" h="then" />
        <EcoChip t="STIX 2.1" h="then" />
        <EcoChip t="TAXII 2.1" h="then" />
      </EcoLayer>
    </div>
    <div className="ot ot-grow" style={{ animationDelay: '480ms', marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 28, height: 84, padding: '0 28px', borderRadius: 16, background: BLUE }}>
      <span style={{ width: 172, fontSize: 26, fontWeight: 700, color: '#FFFFFF' }}>Spec</span>
      <span style={{ fontSize: 26, fontWeight: 600, color: '#FFFFFF', letterSpacing: '-0.015em' }}>threat → objective → rule · vocabularies · RFCs</span>
      <span style={{ marginLeft: 'auto', fontFamily: MONO, fontSize: 18, color: 'rgba(255,255,255,0.75)' }}>opentidehq/specifications</span>
    </div>
  </Frame>
);

// ─────────────────────────────────────────────────────────────────────────────
// CLOSE — horizons + high tide
// ─────────────────────────────────────────────────────────────────────────────
const HzCol = ({ h, title, sub, children, delay }: { h: Horizon; title: string; sub: string; children: ReactNode; delay: number }) => (
  <div {...rise(delay)} style={{ ...rise(delay).style, flex: 1, display: 'flex', flexDirection: 'column' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <span
        style={{
          position: 'relative',
          width: 26,
          height: 26,
          borderRadius: 99,
          boxSizing: 'border-box',
          background: h === 'shipped' ? BLUE : '#FFFFFF',
          border: `3px ${h === 'then' ? 'dashed' : 'solid'} ${BLUE}`,
        }}
      />
      <span style={{ fontSize: 40, fontWeight: 760, letterSpacing: '-0.035em', color: INK, background: '#FFFFFF', paddingRight: 18 }}>{title}</span>
    </div>
    <span style={{ marginTop: 10, marginLeft: 40, fontFamily: MONO, fontSize: 18, color: C.muted }}>{sub}</span>
    <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column' }}>{children}</div>
  </div>
);
const HzItem = ({ children, ex }: { children: ReactNode; ex?: boolean }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '17px 0', borderTop: `1px solid ${C.line}`, fontSize: 27, color: INK, letterSpacing: '-0.012em' }}>
    <span>{children}</span>
    {ex && <Hz h="exploring" size={15} />}
  </div>
);

const Horizons: Page = () => (
  <Frame chapter={['05', 'the road']} source="pypi.org/project/opentide · github.com/opentidehq · roadmap, December 2026">
    <H>Now, next, then.</H>
    <div style={{ position: 'relative', marginTop: 40 }}>
      <div className="ot ot-grow" style={{ position: 'absolute', left: 13, right: 0, top: 23, height: 3, display: 'flex' }}>
        <div style={{ width: '34%', background: BLUE }} />
        <div style={{ flex: 1, borderTop: `3px dashed ${C.blueLine}` }} />
      </div>
      <div style={{ position: 'relative', display: 'flex', gap: 56 }}>
        <HzCol h="shipped" title="Now" sub="opentide 1.1.0 · shipped" delay={100}>
          <HzItem>One Rust core: pip, cargo, npm</HzItem>
          <HzItem>14 platforms, 12 query languages</HzItem>
          <HzItem>Agentic DE: MCP, skills, LSP</HzItem>
          <HzItem>Query on every tenant</HzItem>
          <HzItem>Share to MISP</HzItem>
        </HzCol>
        <HzCol h="next" title="Next" sub="what we build first" delay={250}>
          <HzItem>The orchestrator</HzItem>
          <HzItem>Test runner and synthetic logs</HzItem>
          <HzItem>Backtesting and alert budgets in CI</HzItem>
          <HzItem>The detection engineering benchmark</HzItem>
        </HzCol>
        <HzCol h="then" title="Then" sub="once the engine can prove" delay={400}>
          <HzItem>opentide server</HzItem>
          <HzItem>OpenCTI, STIX 2.1, TAXII 2.1</HzItem>
          <HzItem ex>An open EDR</HzItem>
        </HzCol>
      </div>
    </div>
    <div {...rise(600)} style={{ ...rise(600).style, marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 40, padding: '26px 36px', background: C.paper, borderRadius: 18 }}>
      <span style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.028em', color: ACC }}>Every agent and model, measured against one spec.</span>
      <span style={{ fontFamily: MONO, fontSize: 19, color: C.subtle, whiteSpace: 'nowrap' }}>open tasks · open scores</span>
    </div>
  </Frame>
);

const CloseLink = ({ icon, children }: { icon: IconName; children: ReactNode }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
    <Icon name={icon} size={24} color={BLUE} />
    {children}
  </span>
);

const Close: Page = () => (
  <Stage>
    <TideCanvas text={Q_CLOSE} fill={0.3} seed={0.12} maskTop={0.365} ink={BLUE} bg="#FFFFFF" />
    <img src={logoNormal} alt="opentide" style={{ position: 'absolute', left: 120, top: 92, height: 62, display: 'block' }} />
    <div style={{ position: 'absolute', left: 120, top: 226, width: 1680, zIndex: 2 }}>
      <h2 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 800, fontSize: 114, lineHeight: 1.0, letterSpacing: '-0.048em', color: INK }}>
        Agents write the queries.
        <br />
        <span style={{ color: ACC }}>The spec keeps them aligned.</span>
      </h2>
      <p style={{ margin: '36px 0 0', fontSize: 32, lineHeight: 1.4, color: C.muted, letterSpacing: '-0.01em' }}>
        opentide: the architecture of detection engineering. Sense, prove, measure, share.
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40, marginTop: 30, fontFamily: MONO, fontSize: 23, color: INK }}>
        <CloseLink icon="globe">opentide.org</CloseLink>
        <CloseLink icon="branch">github.com/opentidehq</CloseLink>
        <CloseLink icon="terminal">pip install opentide</CloseLink>
      </div>
    </div>
    <Footer onTide />
  </Stage>
);

Cover.transition = tideReveal;
DividerSense.transition = tideReveal;
DividerProve.transition = tideReveal;
DividerMeasure.transition = tideReveal;
DividerShare.transition = tideReveal;
Close.transition = tideReveal;

// ─────────────────────────────────────────────────────────────────────────────
// Deck
// ─────────────────────────────────────────────────────────────────────────────
export const meta: SlideMeta = {
  title: 'opentide horizon — the architecture of detection engineering',
  createdAt: '2026-12-03T11:01:11.278Z',
  theme: 'opentide-coastal',
};

export const notes: (string | undefined)[] = [
  // Cover
  `This is where opentide goes after 1.1.0. Not a feature list: an architecture.
Four directions. Sense: see across every platform. Prove: evidence before anything reaches production. Measure: a benchmark that scores any model at detection engineering. Share: detections as intelligence.
Agentic detection engineering is not on this roadmap because it already ships: agents drive opentide today over MCP, with skills and the language server.
Everything labelled "illustrative" on these slides is a design, not shipped software. Everything labelled 1.1.0 is real and you can run it today.`,
  // Foundation
  `Start with what exists, because every bet stands on it.
1.1.0 shipped on 26 November: one Rust core, on PyPI, crates.io and npm. Fourteen platforms. Twelve query languages the language server checks as you type. Eleven MCP tools. Agentic detection engineering already runs on this: agents draft, validate and deploy through the engine today.
The bottom half is the point of the slide. Each roadmap item has a foundation already running. opentide query on every tenant is the orchestrator's first move. Query with a rule over seven days is backtesting's first step. visibility.toml and the language server catalogs are what synthetic logs are made from. serve and the MCP server are the core of opentide server. Machine-readable verdicts in twelve languages are what make a benchmark gradable without a judge model. And share to MISP is the base for OpenCTI, STIX and TAXII.
We are not starting from slides. We are extending an engine.`,
  // Map
  `Four directions, seven bets.
Sense: the orchestrator, and further out an open EDR.
Prove: a test runner, backtesting with alert budgets, and opentide server, which puts all of that behind MCP.
Measure: a detection engineering benchmark.
Share: CTI exchange beyond MISP.
Underneath all of it, the same two layers: the engine, and the spec. Threat, objective, rule; an ontology and a taxonomy, versioned. That is why seven bets can still be one product.`,
  // Divider sense
    `Chapter one: sense. Today opentide writes and deploys detections. Next it reads back what they find, across every platform.`,
  // Orchestrator
    `The orchestrator is a new Rust service, and it is the first thing we build.
Left: the platforms you already connect. Twelve of them have a query runner in 1.1.0.
Middle: four stages. Schedule hunts, rules and backtests on a clock. Fan out to every tenant in parallel with retries. Normalise rows into entities: host, user, IP, hash, process. Aggregate them into signals scored by entity and objective.
Right: what comes out. Signals by entity, hunting leads, backtest windows for chapter two, and coverage telemetry: which objectives actually fire.
The bottom line is what runs today: the connectors and the multi-tenant query. The orchestrator is the service that runs them continuously.`,
  // Signal aggregation
    `Why aggregation matters. Each dot is a hit from some rule on some platform. One by one, most of them are noise.
The blue ones are the same host, wks-0412, on four platforms inside forty minutes. Defender, Sentinel, CrowdStrike, Splunk. No single rule sees that. The orchestrator does, because it normalises to entities and every rule already knows its objective and techniques.
The card on the right is the output: one signal, two objectives, two techniques, a score, and a hunt lead. Illustrative, but every field comes from objects you already write.`,
  // Open EDR
    `And a sensor of our own. This one is exploring, an opportunity under the opentide project, not a commitment.
The idea: a lightweight Rust agent, ETW on Windows, eBPF on Linux, Endpoint Security on macOS, and a central server for policy, telemetry and rule deployment.
What makes it different is the right-hand column. Rules come from the same spec. Telemetry has a schema declared in visibility.toml from day one, so tests, backtests and synthetic logs work immediately. And the orchestrator queries it like any other platform.`,
  // Divider prove
  `Chapter two: prove it before it ships. This is the chapter that keeps agentic detection engineering in check.`,
  // Test runner
    `Detections get unit tests. A rule carries its cases: events that must fire it, events that must not.
The runner injects them through the platform's own ingestion into a test tenant, runs the rule's query, and asserts the verdict.
Look at the third case. Defender's own scan opening lsass fires the rule: a false positive, caught before review, not by an analyst at 3 a.m.
Illustrative: the command and the tests block are the design.`,
  // Synthetic logs
    `Who writes the test events? An agent. And this is close, because the inputs exist in 1.1.0.
One: visibility.toml declares the dataset and its typed columns. Two: the language server already knows every table, column and type it supports. Three: the objective's signal says what behaviour to produce.
The agent writes the event a real sensor would emit, and the engine checks it before injection: columns exist, types match, the rule fires and the near-miss does not.
That is the difference between synthetic logs and made-up logs: the schema.`,
  // Backtest
    `Unit tests tell you the rule can fire. Backtesting tells you how often it will.
The orchestrator replays the new query over thirty days of every tenant. Here: 219 alerts, p95 of 18 a day against a budget of 12, four days over.
The red bars are patch Tuesdays: CcmExec opening lsass. The agent proposes an exclusion, replays it, and p95 drops to 4.
Bottom line: opentide query with a rule, every tenant and a since window already runs a rule on history. Backtesting makes it a gate.`,
  // Budget
    `This is the slide for anyone worried about agents flooding the SOC.
An agent can draft fifty rules a day. Your analysts cannot triage fifty rules' worth of alerts. So the SOC's capacity becomes a budget, in a file, in the repository: 400 alerts a day overall, 12 per rule at p95, 60 for credential access.
The bar: 296 from production rules, 48 from staging, and this pull request adds 71. That is 15 over. CI fails, exit 1, before anyone has to argue about it.
This is how agentic detection engineering stays in check: not by slowing agents down, but by giving them a budget they cannot exceed.`,
  // Server
  `opentide server closes the prove chapter, because it puts all of it behind one protocol.
Today you need a repository, a CLI and CI. Many teams, especially the ones that would benefit most, do not want that.
The server gives any MCP client the whole workflow: versions, review, checks, simulation, backtesting, deploy. Same engine as the CLI. A git mirror if you want one.
The foundation exists: opentide serve keeps a workspace warm behind JSON-RPC, and the workspace can already load from memory instead of disk. The server is that engine with storage, identity and review around it.`,
  // Divider measure
  `Chapter three: measure. Agents already do detection engineering on opentide. The next question is which model does it well, and how you would know.`,
  // Bench
  `The benchmark, in one picture.
Left, a task. It reads like a ticket: lsass-access fires 18 times a day, bring it under 12 without losing a true positive. It comes with fixtures: a small repository, thirty days of history, a budget.
Middle, the model under test. Any model, in two harnesses: bare, with only the prompt and the files, or with opentide's MCP tools and the language server.
Right, the graders. This is what makes it different from most AI benchmarks: no judge model. The engine grades. Schema and vocabularies, queries in twelve languages: shipped. Unit tests, backtests, and ground truth: they come with chapter two.
The score is simple: graders passed over graders run, per task, per track, per harness.
Bottom: deterministic, held out, pinned, open.`,
  // Bench tasks
  `Six leading examples from the first task set, one per track.
Intel to chain: read a report on LSASS dumping with comsvcs, write threat, objective and rule. Graded by validate strict and by ground truth: the technique must be T1003.001, and hidden tests must fire.
Translate: port a Sentinel rule to Splunk and Elastic. All three must parse, and agree on every test event.
Fix: make a broken repository validate clean, with the smallest diff and no new findings.
Tune: the slide you saw in chapter two, as a task. Under budget, no lost true positive.
Test: write events that fire and near-misses that do not. We mutate the rule to check the tests actually test something.
Find the gap: a coverage question with one right answer.
Every one of these is graded by a command that exists or is on this roadmap. Nothing is graded by opinion.`,
  // Bench run
  `One task end to end. Illustrative format, but every field maps to something the engine does.
Left, the task file: an id, a track, the engine version it is pinned to, the prompt, the fixtures, and the grade block.
Right, a run. The model used nine tool calls. Validate is clean, tests pass, the backtest is under budget. But the diff is fourteen lines against a maximum of ten, so it scores 0.75.
That is the point: a partial score with a reason, not a vibe.
Every run keeps its trace, its diff and its verdicts, so anyone can replay it.`,
  // Leaderboard
  `And a leaderboard. These numbers are illustrative: no runs are published yet.
Rows are a model and a harness; columns are the six tracks. The first question we expect it to answer is how much the engine adds: the same model with opentide's MCP tools against the same model bare.
The empty row is the invitation: run the suite on your model, with your harness.
Four uses: choose the model your SOC runs on, prove a fine-tune is better, catch a regression when a vendor updates a model, and publish a score anyone can rerun.`,
  // Divider share
    `Chapter four: speak the CTI language. Detections are intelligence, and CTI platforms have no good shape for them. We do.`,
  // CTI
    `MISP is shipped: opentide share publishes one Event per object, carrying the upstream opentide MISP object, with a TLP ceiling per destination.
Next: OpenCTI, which RFC 0005 already foresaw as an [[opencti]] block. STIX 2.1 bundles that carry the object intact with ATT&CK as attack-pattern references. TAXII 2.1 collections, to publish and to subscribe.
Three principles from RFC 0005 carry over: a document transport, not a field mapper; TLP decides what leaves; sharing is not deployment.
The ambition: opentide becomes the standard way detection content travels between organisations.`,
  // Ecosystem
  `Put together, this is the architecture.
Who: engineers, analysts and any MCP client. Interfaces: CLI, MCP, language server, VS Code, TUI, SDKs, and the server. Engine: validate, lint, deploy, query, share, plus test, backtest and the benchmark. Runtime: fourteen platforms, the orchestrator, perhaps an EDR. Exchange: MISP, then OpenCTI, STIX and TAXII.
Underneath, one spec. That is what keeps an ecosystem this wide coherent.`,
  // Horizons
  `Now, next, then.
Now is shipped: the Rust core, the platforms and languages, agentic detection engineering over MCP with skills and the language server, query on every tenant, MISP.
Next is what we build first: the orchestrator, the test runner with synthetic logs, backtesting with alert budgets, and the detection engineering benchmark.
Then, once the engine can prove what it ships: opentide server, the CTI standards, and an open EDR we are exploring.
North star: every agent and every model measured against one spec, with open tasks and open scores.`,
  // Close
  `Agents write the queries. The spec keeps them aligned.
opentide: the architecture of detection engineering. Sense, prove, measure, share. Thank you.`,
];

export default [
  // 00 · opening
  Cover,
  Foundation,
  MapPage,
  // 01 · sense
  DividerSense,
  Orchestrator,
  SignalAgg,
  OpenEdr,
  // 02 · prove
  DividerProve,
  TestRunner,
  SynthLogs,
  Backtest,
  Budget,
  Server,
  // 03 · measure
  DividerMeasure,
  Bench,
  BenchTasks,
  BenchRun,
  Leaderboard,
  // 04 · share
  DividerShare,
  Cti,
  Ecosystem,
  // close
  Horizons,
  Close,
] satisfies Page[];
