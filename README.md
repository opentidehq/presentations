[![opentide presentations: Talks, decks and workshops.](https://raw.githubusercontent.com/opentidehq/.github/main/assets/readme/presentations.svg)](https://opentidehq.github.io/presentations/)

# opentide presentations

Decks and workshops about [opentide](https://opentide.org), built with [open-slide](https://open-slide.dev)
(React pages on a 1920×1080 canvas). They share one theme and one component kit, [`kit/`](kit/index.tsx).

[Watch them in the browser](https://opentidehq.github.io/presentations/) · [Download the PDFs](exports/) · [opentide.org](https://opentide.org)

## Decks

| Deck | Pages | What it is |
| --- | --- | --- |
| [`slides/opentide`](slides/opentide/index.tsx) | 49 | **The founding deck** (opentide 1.4.1, December 2026): what opentide is, why it matters, why it was re-released as a CLI for agentic detection engineering, where people stand at machine speed, and what comes next. Export: [`exports/opentide.pdf`](exports/opentide.pdf). |
| [`slides/opentide-workshop`](slides/opentide-workshop/index.tsx) | 41 | **Workshop: detection engineering with a coding agent** (opentide 1.4.1). From an empty folder to a threat → objective → rule chain in a pull request: the prompts to type, what the agent does, what to expect, and four labs. Export: [`exports/opentide-workshop.pdf`](exports/opentide-workshop.pdf). |
| [`slides/opentide-language-server`](slides/opentide-language-server/index.tsx) | 22 | **How opentide reads a query** (the language server of opentide 1.4.1), for a mixed audience. Tokens, the syntax tree, error recovery, analyzers and catalogs, YAML injection, measured speed, and the hosts it ships in. Animated and hoverable. Export: [`exports/opentide-language-server.pdf`](exports/opentide-language-server.pdf). |
| [`slides/opentide-horizon`](slides/opentide-horizon/index.tsx) | 38 | **The architecture of detection engineering** (roadmap, December 2026, after opentide 1.4.1). Sense, prove, measure, share: what has shipped (backtesting, alert budgets), what is planned and what is being explored. Roadmap artefacts are labelled illustrative. Export: [`exports/opentide-horizon.pdf`](exports/opentide-horizon.pdf). |
| [`slides/opentide-built-to-hold`](slides/opentide-built-to-hold/index.tsx) | 44 | **Fast by agents. Bulletproof by construction.** (figures to 22 December 2026): how opentide is tested, from fuzzing and mutation testing to formal proofs. Export: [`exports/opentide-built-to-hold.pdf`](exports/opentide-built-to-hold.pdf). |
| [`slides/LT_hacklu2026`](slides/LT_hacklu2026/index.tsx) | 17 | **The hack.lu 2026 lightning talk**, as given in October 2026. Export: [`exports/LT_hacklu2026.pdf`](exports/LT_hacklu2026.pdf). |

Every terminal window, JSON envelope and file tree in the workshop comes from a real run of the pinned
version (`pnpm lab`). Speaker notes are on every page.

## Run

```bash
pnpm install
pnpm dev            # http://localhost:5173 — pick a deck
```

## Present

- `F` fullscreen, `Enter` play mode, `P` presenter view (speaker notes and a timer in a second window).
- `→` / `Space` next, `←` previous.
- The water moves only on the page being shown. Viewers who ask for reduced motion get a still picture.

## Embed a deck

Every deck has a player of its own at `/s/<deck-id>/embed`. The share menu of a deck copies that link, or an
`<iframe>` for a page.

## On opentide.org

[opentide.org/presentations](https://opentide.org/presentations/) shows the decks in the site's own viewer. They are
still written, presented and exported here, with open-slide. [`embed/`](embed/) builds what the site loads:

- [`embed/decks.ts`](embed/decks.ts) lists the decks the site shows, with their address, title and description. **A deck
  that is not in the list stays off the site**, and speaker notes are never part of what the site loads.
- [`embed/player.tsx`](embed/player.tsx) shows a deck with open-slide's own transition layer and steps, so fades, morphs
  and clicks are the same as here. Buttons, keys and full screen belong to the site.
- `pnpm build:embed` writes `dist-embed/`: the player, the decks, and `decks.json` with the words of every page.

The Pages workflow publishes it at `/presentations/embed/`. The site copies it within the hour.

## Make or change a deck

Open the repo in Claude Code (or any agent that reads `AGENTS.md`) and ask for it. The agent guide and skills
are set up:

- [`AGENTS.md`](AGENTS.md) (`CLAUDE.md` links to it): hard rules and which skill to use.
- [`.agents/skills/opentide-deck`](.agents/skills/opentide-deck/SKILL.md): our house rules — brand, messaging,
  facts from real runs, the shared slide kit, review and export.
- `create-slide`, `slide-authoring`, `apply-comments`, `create-theme`, `current-slide`: the open-slide skills,
  synced from `@open-slide/core` with `pnpm sync:skills`.
- [`themes/opentide.md`](themes/opentide.md): the theme `create-slide` offers first. The Themes page of `pnpm dev`
  shows its palette and one page for every layout.

Useful commands:

```bash
pnpm typecheck
pnpm shots <deck-id>          # 1920×1080 PNG per page in .shots/<deck-id>/ (needs pnpm dev)
pnpm export:pdf <deck-id>     # exports/<deck-id>.pdf (needs pnpm dev)
pnpm lab                      # opentide 1.4.1 detection repo in .lab/soc, for real CLI output
pnpm build                    # static site in dist/
pnpm build:embed              # what opentide.org loads, in dist-embed/
```

## Deploy (GitHub Pages)

`.github/workflows/pages.yml` builds the site and publishes it to GitHub Pages on every push to `main` (or by hand from
Actions → Deploy to GitHub Pages → Run workflow). It sets `OPEN_SLIDE_BASE` to the Pages base path
(`/presentations/`), which `open-slide.config.ts` passes to `base`, and adds a `404.html` so deep links such as
`/presentations/s/opentide` load. One-time setup: Settings → Pages → Source: **GitHub Actions**.

The inspector in `pnpm dev` lets you comment on an element; the `apply-comments` skill turns those comments
into edits.

## Licence

[EUPL-1.2](LICENSE). Logos and marks of other projects and events belong to their owners, and the open-slide skills in `.agents/skills/` keep the licence of [open-slide](https://open-slide.dev).
