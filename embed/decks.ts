// The decks opentide.org shows, in this order. A deck that is not in this list stays off the site.
import type { Page, SlideTransition } from '@open-slide/core';

export type Deck = { default: Page[]; transition?: SlideTransition };

export type Entry = {
  /** The folder under `slides/`, which names the PDF in `exports/` too. */
  id: string;
  /** The address: opentide.org/presentations/<slug>/. Never change one that is out. */
  slug: string;
  title: string;
  description: string;
  /** The month it was last given or updated, as YYYY-MM. */
  date: string;
  /** Only what the player needs, so that the speaker notes are not in what the site loads. */
  load: () => Promise<Deck>;
};

export const decks: Entry[] = [
  {
    id: 'opentide',
    slug: 'agentic-detection-engineering',
    title: 'Agentic detection engineering',
    description: 'What opentide is, why detection needs it, where people stand at machine speed, and what comes next.',
    date: '2026-12',
    load: () => import('../slides/opentide').then(({ default: pages, transition }) => ({ default: pages, transition })),
  },
  {
    id: 'opentide-workshop',
    slug: 'workshop',
    title: 'Workshop: detections with a coding agent',
    description: 'From an empty folder to a threat, an objective and a rule in a pull request, with the prompts to type and four labs.',
    date: '2026-12',
    load: () => import('../slides/opentide-workshop').then(({ default: pages, transition }) => ({ default: pages, transition })),
  },
  {
    id: 'opentide-language-server',
    slug: 'language-server',
    title: 'How opentide reads a query',
    description: 'Inside the language server: tokens, the syntax tree, recovery from errors, analyzers and measured speed.',
    date: '2026-12',
    load: () => import('../slides/opentide-language-server').then(({ default: pages, transition }) => ({ default: pages, transition })),
  },
  {
    id: 'opentide-built-to-hold',
    slug: 'built-to-hold',
    title: 'Fast by agents, bulletproof by construction',
    description: 'How opentide is tested, from fuzzing and mutation testing to formal proofs.',
    date: '2026-12',
    load: () => import('../slides/opentide-built-to-hold').then(({ default: pages, transition }) => ({ default: pages, transition })),
  },
  {
    id: 'opentide-horizon',
    slug: 'horizon',
    title: 'The architecture of detection engineering',
    description: 'Sense, prove, measure, share: what has shipped, what is planned and what is being explored.',
    date: '2026-12',
    load: () => import('../slides/opentide-horizon').then(({ default: pages, transition }) => ({ default: pages, transition })),
  },
  {
    id: 'LT_hacklu2026',
    slug: 'hack-lu-2026',
    title: 'hack.lu 2026 lightning talk',
    description: 'Open threat-informed detection engineering, as given at hack.lu in October 2026.',
    date: '2026-10',
    load: () => import('../slides/LT_hacklu2026').then(({ default: pages, transition }) => ({ default: pages, transition })),
  },
];
