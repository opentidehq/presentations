// The CSS that the kit and the decks import. vite.config.mjs turns each of those imports into a call
// of `add`, because a style sheet of the page does not reach into the player's shadow root.
const sheets = new Set<string>();

export const add = (css: string) => {
  sheets.add(css);
};

/** The few utility classes of open-slide's transition layer, and what a page inherits. */
const BASE = `
:host { display: block; position: relative; overflow: hidden; contain: strict; }
.canvas { position: absolute; left: 50%; top: 50%; width: 1920px; height: 1080px; overflow: hidden; background: #fff; color: #000; text-align: start; transform-origin: center; }
.relative { position: relative; } .absolute { position: absolute; } .inset-0 { inset: 0; }
.h-full { height: 100%; } .w-full { width: 100%; } .overflow-hidden { overflow: hidden; }
.warm { position: absolute; inset: 0; visibility: hidden; pointer-events: none; z-index: -1; }
`;

export const css = () => [BASE, ...sheets].join('\n');
