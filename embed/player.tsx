// The player opentide.org shows a deck with. open-slide's own transition layer and steps run the
// pages, so a deck moves here as it does in `pnpm dev`; everything around them (buttons, keys, full
// screen) belongs to the site. The deck is in a shadow root: its styles and the site's never meet.
import type { Page, SlideTransition } from '@open-slide/core';
import { SlidePageProvider } from 'open-slide/page';
import type { EntryDirection, StepAggregate, StepController } from 'open-slide/steps';
import { SlideTransitionLayer } from 'open-slide/transition-layer';
import { Component, type ReactNode, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import geist from '../assets/fonts/Geist-Variable-latin.woff2?url';
import mono from '../assets/fonts/JetBrainsMono-Variable-latin.woff2?url';
import { type Deck, decks } from './decks';
import { SafePage } from './safe-page';
import { css } from './styles';

/** Where the reader is. Pages and steps count from 1; `steps` is 0 on a page that shows all at once. */
export type Position = { page: number; pages: number; step: number; steps: number };

export type Player = {
  /** The next step of the page, or the next page. */
  next: () => void;
  previous: () => void;
  goTo: (page: number) => void;
  destroy: () => void;
};

const WIDTH = 1920;
const HEIGHT = 1080;

const opened = new Map<string, Promise<Deck>>();
function open(slug: string): Promise<Deck> {
  const entry = decks.find((deck) => deck.slug === slug);
  if (!entry) return Promise.reject(new Error(`No presentation is called ${slug}.`));
  let deck = opened.get(slug);
  if (!deck) {
    deck = entry.load();
    // A failed download can be tried again.
    deck.catch(() => opened.delete(slug));
    opened.set(slug, deck);
  }
  return deck;
}

// Fonts are the document's: a shadow root cannot declare its own.
let fonts: Promise<unknown> | undefined;
const loadFonts = () => {
  fonts ??= Promise.all(
    (
      [
        ['Geist', geist, '100 900'],
        ['JetBrains Mono', mono, '100 800'],
      ] as const
    ).map(([family, url, weight]) => {
      const face = new FontFace(family, `url("${url}") format("woff2")`, { weight, display: 'block' });
      document.fonts.add(face);
      // Without its font a deck is still readable.
      return face.load().catch(() => undefined);
    }),
  );
  return fonts;
};

/** The 1920 by 1080 canvas, scaled to fit the box it is in. */
function Canvas({ children }: { children: ReactNode }) {
  const canvas = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = canvas.current;
    const host = (el?.getRootNode() as ShadowRoot | undefined)?.host;
    if (!el || !host) return;
    const fit = () => {
      const scale = Math.min(host.clientWidth / WIDTH, host.clientHeight / HEIGHT);
      el.style.transform = `translate(-50%, -50%) scale(${scale})`;
    };
    fit();
    const size = new ResizeObserver(fit);
    size.observe(host);
    return () => size.disconnect();
  }, []);
  return (
    <div className="canvas" ref={canvas}>
      {children}
    </div>
  );
}

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

type ShowProps = {
  pages: Page[];
  transition?: SlideTransition;
  first: number;
  onChange: (position: Position) => void;
  controls: React.RefObject<Omit<Player, 'destroy'> | null>;
};

function Show({ pages, transition, first, onChange, controls }: ShowProps) {
  const [at, setAt] = useState<{ index: number; from: EntryDirection }>({ index: first, from: 'jump' });
  const [steps, setSteps] = useState<StepAggregate>({ revealed: 0, stepCount: 0 });
  const stepper = useRef<StepController | null>(null);
  const { index, from } = at;

  useImperativeHandle(controls, () => {
    const goTo = (to: number) => {
      setAt((now) => {
        const next = Math.max(0, Math.min(pages.length - 1, Math.trunc(to)));
        if (next === now.index || Number.isNaN(next)) return now;
        const by = next - now.index;
        return { index: next, from: by === 1 ? 'forward' : by === -1 ? 'backward' : 'jump' };
      });
    };
    return {
      next: () => {
        if (!stepper.current?.advance()) goTo(index + 1);
      },
      previous: () => {
        if (!stepper.current?.retreat()) goTo(index - 1);
      },
      goTo: (page) => goTo(page - 1),
    };
  }, [index, pages]);

  useEffect(() => {
    onChange({ page: index + 1, pages: pages.length, step: steps.revealed, steps: steps.stepCount });
  }, [index, pages, steps, onChange]);

  const Next = pages[index + 1];
  return (
    <Canvas>
      <SlideTransitionLayer
        pages={pages}
        index={index}
        total={pages.length}
        moduleTransition={transition}
        disabled={still()}
        stepControllerRef={stepper}
        entryDirection={from}
        onStepAggregateChange={(next) =>
          setSteps((now) => (now.revealed === next.revealed && now.stepCount === next.stepCount ? now : next))
        }
      />
      {/* The next page, out of sight, so that its pictures are there when it comes. */}
      {Next && (
        <div className="warm" aria-hidden="true" inert>
          <SlidePageProvider index={index + 1} total={pages.length}>
            <SafePage page={Next} />
          </SlidePageProvider>
        </div>
      )}
    </Canvas>
  );
}

/** Tells `mount` that the deck itself cannot be drawn, so that the site can say so. */
class Whole extends Component<{ onError: (error: unknown) => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    this.props.onError(error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function rootIn(host: HTMLElement) {
  const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = css();
  const box = document.createElement('div');
  shadow.replaceChildren(style, box);
  const root = createRoot(box);
  return {
    root,
    destroy: () => {
      // The site's React may be drawing when it lets go of a player.
      queueMicrotask(() => root.unmount());
    },
  };
}

type Options = {
  slug: string;
  /** The page to open at, from 1. */
  page?: number;
  onChange?: (position: Position) => void;
  onError?: (error: unknown) => void;
  /** Aborted when the host is gone before the deck has loaded. */
  signal?: AbortSignal;
};

/** Shows a deck in `host`, at its size. Resolves to its controls, or to null when `signal` was aborted. */
export async function mount(host: HTMLElement, { slug, page = 1, onChange, onError, signal }: Options): Promise<Player | null> {
  const [{ default: pages, transition }] = await Promise.all([open(slug), loadFonts()]);
  if (signal?.aborted) return null;
  const { root, destroy } = rootIn(host);
  const controls = { current: null } as React.RefObject<Omit<Player, 'destroy'> | null>;
  const first = Math.max(0, Math.min(pages.length - 1, Math.trunc(page) - 1 || 0));
  const change = (position: Position) => onChange?.(position);
  root.render(
    <Whole onError={(error) => onError?.(error)}>
      <Show pages={pages} transition={transition} first={first} onChange={change} controls={controls} />
    </Whole>,
  );
  return {
    next: () => controls.current?.next(),
    previous: () => controls.current?.previous(),
    goTo: (to) => controls.current?.goTo(to),
    destroy,
  };
}

/** Shows one page of a deck as a picture: nothing runs, every step is there. Returns what removes it. */
export async function picture(host: HTMLElement, { slug, page = 1, signal }: Pick<Options, 'slug' | 'page' | 'signal'>): Promise<() => void> {
  const [{ default: pages }] = await Promise.all([open(slug), loadFonts()]);
  const Shown = pages[page - 1];
  if (signal?.aborted || !Shown) return () => {};
  const { root, destroy } = rootIn(host);
  root.render(
    <Canvas>
      <SlidePageProvider index={page - 1} total={pages.length}>
        <SafePage page={Shown} />
      </SlidePageProvider>
    </Canvas>,
  );
  return destroy;
}
