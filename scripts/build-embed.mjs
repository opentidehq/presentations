#!/usr/bin/env node
// Builds dist-embed/, what opentide.org shows our decks with: the player and the decks as ES modules,
// and decks.json, which lists the decks, the words of their pages, and every file with its SHA-256.
//
//   pnpm build:embed [out-dir]
//
// The Pages workflow publishes it at /presentations/embed/, and the website copies it from there.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { build, createServer } from 'vite';

const configFile = resolve(import.meta.dirname, '../embed/vite.config.mjs');
const outDir = resolve(process.argv[2] ?? 'dist-embed');

const { output } = await build({ configFile, logLevel: 'warn', build: { outDir } });
const player = output.find((file) => file.type === 'chunk' && file.isEntry)?.fileName;
if (!player) throw new Error('the build has no player');

const server = await createServer({
  configFile,
  logLevel: 'warn',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
let decks;
try {
  decks = await (await server.ssrLoadModule('/embed/text.ts')).readDecks();
} finally {
  await server.close();
}

const files = Object.fromEntries(
  readdirSync(outDir)
    .sort()
    .map((name) => [name, createHash('sha256').update(readFileSync(join(outDir, name))).digest('hex')]),
);
// `format` changes when the website's code has to change with it.
writeFileSync(join(outDir, 'decks.json'), `${JSON.stringify({ format: 1, player, decks, files }, null, 1)}\n`);
console.log(`${outDir}: ${decks.length} decks, ${decks.reduce((sum, { pages }) => sum + pages.length, 0)} pages, ${Object.keys(files).length} files`);
