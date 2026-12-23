---
name: opentide
description: opentide's design system on a 1920×1080 canvas. Reflex Blue, sun yellow and white, Geist and JetBrains Mono, black code, and a current with red threats loose in it on the blue pages.
mode: light
---

# opentide

The look of opentide.org, for slides. It lives in one shared kit, [`kit/`](../kit/index.tsx): import
components from there and never copy them into a deck, so that a change to the look is one change.

## Palette

| Role | Value | Where |
| --- | --- | --- |
| Reflex Blue | `#001489` | words, lines and filled shapes on white; the ground of covers, dividers and the close |
| Sun yellow | `#ffcc00` | the one thing to look at: a filled shape with blue words, at most one per slide. On blue, one or two words of the title |
| White | `#ffffff` | the ground of every content slide |
| Threat red | `#e5352b` | a threat, or what breaks. Nothing else. `var(--foe)` |
| Black | `#0a0a0a` | code and terminals, with rich syntax colours |

Use the variables in `kit/kit.css`, not raw values. A pass is a filled blue `Status`, not green: green
appears only in terminals and as a syntax colour. Yellow is never text on white.

## Type

Geist for words, JetBrains Mono for anything a machine reads. Title 76 px, lead 40 px, body 28 to 32 px,
code 24 to 30 px, cover 132 to 168 px. **No text under 24 px**, apart from the footer.

## Layout

- Margins of 96 px. The content runs from the title down to y = 944; the footer sits under it.
- One title, a full statement on two lines at most, then **one thing**: a chart, a diagram, a table, or
  code. It fills the height. A page that needs smaller text needs to be two pages.
- White for content. Blue only for the cover, the dividers and the close, where the water runs.
- Tables and lists are rows with hairlines. Corners are small and even.

## Fixed components

| For | Use |
| --- | --- |
| Frame | `Slide`, `Cover`, `Divider`, `Close` |
| Words | `Rows` and `Row`, `Stat`, `Panel`, `Prompt` (what you type to an agent), `Status`, `M` (inline code) |
| Code | `Code`: at most 18 lines; `mark` points at one or two terms |
| Data | `Table`, `Bars` and `Bar`: a value on or beside every mark |
| Diagrams | `Node`, `Arrow`, `At`: straight 4 px arrows that meet the middle of an edge and cross no words |
| Where people stand | `LoopWays`: in the loop, at the merge today, above the loop. Above the loop is never shown as shipped |

Platform logos are in `assets/platforms/`.

## Motion

One 260 ms fade between pages, re-exported from the kit as `transition`. `<Steps>` only where the order is
the point. The water moves only on the page being shown; thumbnails, PDFs and viewers who ask for reduced
motion get its still picture.

`morph` on a `Node`, `Code` or `Status`, with `morphing` set as `transition` on both pages, carries one
object from a page to the next. Only for an object with the same words and colours on both.

## Avoid

Gradients, shadows, glows, pills, grey text blocks, icons above headings, eyebrows over titles, `01 / label`
numbering, cards around plain text, and decorative or looping motion.

## Example usage

```tsx
import { Cover, Row, Rows, Slide, transition } from '../../kit';
export { transition };

const Objects: Page = () => (
  <Slide title="Three objects answer three questions" source="opentide.org/docs/usage/concepts/object-model">
    <Rows>
      <Row head="Threat">What does the attacker do?</Row>
      <Row head="Objective">What should we be able to see?</Row>
      <Row head="Rule">How do we find it on this platform?</Row>
    </Rows>
  </Slide>
);
```

`themes/opentide.demo.tsx` has a page for every layout; the Themes page of `pnpm dev` shows it.
