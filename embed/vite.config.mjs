// Builds the player and the decks as ES modules that opentide.org loads (scripts/build-embed.mjs).
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { defineConfig } from 'vite';

const root = resolve(import.meta.dirname, '..');
const app = join(root, 'node_modules/@open-slide/core/src/app');
const styles = join(root, 'embed/styles.ts');

/** A deck's `import './x.css'` hands its text to embed/styles.ts instead of the page. */
const deckStyles = () => ({
  name: 'opentide:deck-styles',
  enforce: 'pre',
  async resolveId(source, importer) {
    if (!source.endsWith('.css') || !importer) return null;
    const found = await this.resolve(source, importer, { skipSelf: true });
    return found && `\0deck-styles:${found.id}.js`;
  },
  load(id) {
    if (!id.startsWith('\0deck-styles:')) return null;
    const file = id.slice('\0deck-styles:'.length, -'.js'.length);
    this.addWatchFile(file);
    // The player loads the fonts itself: see `loadFonts`.
    const css = readFileSync(file, 'utf8').replace(/@font-face\s*\{[^}]*\}\s*/g, '');
    if (/url\(/.test(css)) this.error(`${file} has a url(), which the player on opentide.org cannot resolve. Import the file in the deck.`);
    return `import { add } from ${JSON.stringify(styles)};\nadd(${JSON.stringify(css)});`;
  },
});

export default defineConfig({
  root,
  // Every address is relative to the module that asks for it, so the files can stand anywhere.
  base: './',
  publicDir: false,
  plugins: [deckStyles()],
  resolve: {
    alias: [
      { find: /^@open-slide\/core$/, replacement: join(root, 'embed/core.js') },
      { find: /^open-slide-app\//, replacement: `${app}/` },
      { find: /^open-slide\/transition-layer$/, replacement: join(app, 'components/slide-transition-layer.tsx') },
      { find: /^open-slide\/steps$/, replacement: join(app, 'lib/step-context.tsx') },
      { find: /^open-slide\/page$/, replacement: join(app, 'lib/page-context.tsx') },
      // open-slide's error card imports its editor; the player has a card of its own.
      { find: /^\.\/slide-error$/, replacement: join(root, 'embed/safe-page.tsx') },
      { find: /^@assets\//, replacement: `${root}/assets/` },
    ],
    dedupe: ['react', 'react-dom'],
  },
  build: {
    outDir: join(root, 'dist-embed'),
    emptyOutDir: true,
    target: 'es2022',
    assetsInlineLimit: 4096,
    modulePreload: false,
    rollupOptions: {
      input: { player: join(root, 'embed/player.tsx') },
      preserveEntrySignatures: 'strict',
      output: {
        entryFileNames: '[name]-[hash].js',
        chunkFileNames: '[name]-[hash].js',
        assetFileNames: '[name]-[hash][extname]',
      },
    },
  },
});
