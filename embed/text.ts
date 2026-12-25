// The words of every page, for the site's list of pages, its search engines and its agents. Runs in
// Node, on the HTML that React makes of a page.
import { SlidePageProvider } from 'open-slide/page';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { decks } from './decks';

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#x27': "'", '#39': "'", nbsp: ' ' };
const decode = (text: string) => text.replace(/&(#?\w+);/g, (all, name: string) => ENTITIES[name] ?? all);
const line = (html: string) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').replace(/ ([.,:;!?)])/g, '$1').trim();

/** Markdown enough to read: code stays code, and each block of the page is a line. */
export function words(html: string): { title: string; text: string } {
  const page = html
    .replace(/<(svg|style)\b[\s\S]*?<\/\1>/g, '')
    // The foot repeats the brand and the page's number.
    .replace(/<div class="foot">[\s\S]*$/, '');
  const heading = /<h([12])\b[^>]*>([\s\S]*?)<\/h\1>/.exec(page);
  const blocks: string[] = [];
  for (const part of page.replace(heading?.[0] ?? '', '').split(/(<pre\b[\s\S]*?<\/pre>)/)) {
    if (part.startsWith('<pre')) {
      const code = decode(part.replace(/<[^>]+>/g, '')).replace(/\s+$/, '');
      if (code.trim()) blocks.push(`\`\`\`\n${code}\n\`\`\``);
      continue;
    }
    const said = part
      .replace(/<\/t[dh]>/g, ' | ')
      .split(/<\/?(?:div|p|h\d|li|ul|ol|tr|table|thead|tbody|figure|figcaption|dl|dt|dd|br|section)\b[^>]*>/)
      .map((block) => line(block).replace(/ \|$/, ''))
      .filter(Boolean);
    if (said.length) blocks.push(said.join('\n\n'));
  }
  // "Planned" or "Illustrative" beside a title is said first, not as a part of the title.
  const tags: string[] = [];
  const title = (heading?.[2] ?? '').replace(/<span class="status\b[^>]*>([\s\S]*?)<\/span>/g, (_, tag: string) => {
    tags.push(line(tag));
    return '';
  });
  return { title: line(title), text: [...tags, ...blocks].join('\n\n') };
}

export async function readDecks() {
  return Promise.all(
    decks.map(async ({ load, ...deck }) => {
      const { default: pages } = await load();
      return {
        ...deck,
        pages: pages.map((Page, index) =>
          words(renderToStaticMarkup(createElement(SlidePageProvider, { index, total: pages.length, children: createElement(Page) }))),
        ),
      };
    }),
  );
}
