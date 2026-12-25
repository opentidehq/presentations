// open-slide publishes the source of its viewer but no types for it. These are the parts the player
// uses; vite.config.mjs points the names at the files.
declare module 'open-slide/transition-layer' {
  import type { Page, SlideTransition } from '@open-slide/core';
  import type { MutableRefObject, ReactElement } from 'react';
  import type { EntryDirection, StepAggregate, StepController } from 'open-slide/steps';
  export function SlideTransitionLayer(props: {
    pages: Page[];
    index: number;
    total: number;
    moduleTransition?: SlideTransition;
    disabled?: boolean;
    stepControllerRef?: MutableRefObject<StepController | null>;
    entryDirection?: EntryDirection;
    onStepAggregateChange?: (aggregate: StepAggregate) => void;
  }): ReactElement;
}
declare module 'open-slide/steps' {
  export type EntryDirection = 'forward' | 'backward' | 'jump';
  export type StepController = { advance: () => boolean; retreat: () => boolean };
  export type StepAggregate = { revealed: number; stepCount: number };
}
declare module 'open-slide/page' {
  import type { PropsWithChildren, ReactElement } from 'react';
  export function SlidePageProvider(props: PropsWithChildren<{ index: number; total: number }>): ReactElement;
}
declare module '*.woff2?url' {
  const url: string;
  export default url;
}
