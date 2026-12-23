---
name: opentide-deck
description: House rules for opentide decks in this repo — brand register, messaging, how to source facts and real CLI output, the shared slide kit, and how to review and export. Use whenever you create or edit any deck under slides/ in opentidehq/presentations, together with create-slide (new decks) and slide-authoring (the technical how). Triggers on "opentide deck", "workshop", "talk", "slides about opentide", or any edit to slides/opentide*.
---

# opentide decks

`create-slide` owns the workflow and `slide-authoring` owns the technical how. This skill adds what is specific to opentide decks. Where they disagree on brand or content, this skill wins.

## 1. Start from the theme and the kit

- Theme: `themes/opentide.md`. Pick it in `create-slide` (it settles the aesthetic question) and set `theme: 'opentide'` in `meta`.
- Components: import them from the shared kit, `kit/index.tsx` (`Cover`, `Divider`, `Close`, `Slide`, `Rows`, `Stat`, `Panel`, `Prompt`, `Code`, `Table`, `Bars`, `Node`, `Arrow`, `At`, `Status`, `M`). Never copy them into a deck. Small components that only one deck needs go in that deck.
- Every deck re-exports `transition` from the kit and carries the same `design` literal: copy it from `slides/opentide/index.tsx`, which is also the deck to match for quality.
- A change to `kit/` changes every deck: render all of them before you commit it.

## 2. Brand

- White content pages; blue (`#001489`) only for the cover, dividers and close, where the water runs with red threats loose in it, caught (yellow) at the end.
- Yellow is a filled shape with blue words, at most one per slide: the one thing to look at. Never yellow text on white.
- Red only for a threat or what breaks. No green outside terminals and syntax colours.
- A title is a full statement, two lines at most. Then one thing, filling the height. No text under 24 px: split the page instead of shrinking it, and split its notes with it.
- Real artefacts (YAML, commands, JSON) in black code blocks. Charts carry a value on or beside every mark.
- No gradients, shadows, pills, eyebrows, icons above headings, emoji or decorative motion.
- Motion: `<Steps>` where the order is the point, and `morph` with `morphing` (kit) for one object that looks the same on two neighbouring pages. Nothing decorative.

## 3. Messaging

- Position opentide as **spec-driven development for detection engineering**: an **ontology and a taxonomy** (threat → objective → rule, versioned vocabularies) behind an engine you pin.
- Lead with **threat alignment, maintainability, speed and quality**. The house close: "Agents write the queries. The spec keeps them aligned."
- Never use an "honesty" angle ("tools that never lie", "keeps them honest", "never fakes a pass").
- Do not pitch capability limits (deploy-only badges, "supported: false", stub tools) as values. Mention one only when an audience will hit it in practice, as a plain fact.
- **Machine speed.** "Detection at machine speed. People above the loop." In the loop: a person approves every step. Today: agents write, CI checks, the pipeline deploys, and only the merge waits for a person. Above the loop is where opentide is going, and is never written as shipped. The kit's `LoopWays` draws the three.

## 4. Facts

- Every content page names its source in the `Footer` (`opentide.org/docs/...`, a repo path, an issue, or "run against opentide X.Y.Z").
- Pin the opentide version the deck talks about and say it on the cover or footer. Check the latest with `curl -s https://pypi.org/pypi/opentide/json | jq -r .info.version`.
- Terminal output, JSON and file trees must come from a real run: `pnpm lab` builds a throwaway detection repo in `.lab/soc` with that pinned version (`OPENTIDE_VERSION=… pnpm lab` to change it). Trim output, never invent it; label invented examples "illustrative".
- Docs live at opentide.org and in the `opentidehq/opentide` repo under `docs/`; skills in `opentidehq/skills`; specs and RFCs in `opentidehq/specifications`.

## 5. Review and export

1. `pnpm dev`, then `pnpm shots <deck-id>` writes every page to `.shots/<deck-id>/pNN.png` at 1920×1080. Look at each one: overflow, labels that collide or sit on a line, orphan words, wrapped mono tokens, empty halves of a page.
2. `pnpm typecheck` must pass.
3. Speaker notes for every page in `export const notes`, with a "Click:" for each step of a stepped page.
4. `pnpm export:pdf <deck-id>` writes `exports/<deck-id>.pdf`. Commit the PDF when the deck is ready to share; PPTX exports stay out of git.
