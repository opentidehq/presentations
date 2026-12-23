import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';
import { Arrow, At, Close, Code, Cover, Divider, M, Node, type NodeKind, Panel, Row, Rows, Slide, Stat, Status, Table } from '../../kit';
import { highlight } from '../../kit/highlight';

// opentide, built to hold: how opentide grows at agent speed while defects fall, in seven layers.
// Audience: non-technical. Big numbers, one idea per page, real figures only.
// Figures: opentide repository and its CHANGELOG at 69d6a3ae1 (5 Dec 2026), the nightly run of
// 5 Dec 2026, the Verus and fuzzing plans (epics #2587, #2710, #2759).
// Its look is the slide kit in kit/; the rules are in themes/opentide.md.

export { transition } from '../../kit';

export const design: DesignSystem = {
  palette: { bg: '#ffffff', text: '#001489', accent: '#001489' },
  fonts: {
    display: "'Geist', system-ui, sans-serif",
    body: "'Geist', system-ui, sans-serif",
  },
  typeScale: { hero: 168, body: 32 },
  radius: 16,
};

// ── Parts of this deck ───────────────────────────────────────────────────────
const LAYERS = ['Safe Rust', 'Tests and coverage', 'Mutation testing', 'Fuzzing', 'Budgets', 'Nightly heavy checks', 'Formal proof'];
/** The foot of a layer's page: which of the seven it is, then the source. */
const Layer = ({ n, children }: { n: number; children: ReactNode }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 20 }}>
    <span style={{ display: 'inline-flex', gap: 5 }} aria-hidden="true">
      {LAYERS.map((name, i) => (
        <i key={name} style={{ width: 16, height: 16, borderRadius: 4, background: i + 1 === n ? 'var(--ink)' : 'var(--line)' }} />
      ))}
    </span>
    <b>{LAYERS[n - 1]}</b>
    <span>{children}</span>
  </span>
);
/** What it is on the left, its figure on the right. */
const Fact = ({ label, value, style }: { label: ReactNode; value: ReactNode; style?: CSSProperties }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 24, ...style }}>
    <span style={{ fontSize: 28, lineHeight: 1.3 }}>{label}</span>
    <b className="num" style={{ fontSize: 48, lineHeight: 1.1, letterSpacing: '-0.04em', whiteSpace: 'nowrap' }}>
      {value}
    </b>
  </div>
);
/** A figure too big for its row to share, with what it counts beside it. */
const Big = ({ value, children, width = 520, size = 148 }: { value: ReactNode; children: ReactNode; width?: number; size?: number }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `${width}px 1fr`, gap: 48, alignItems: 'center' }}>
    <span className="num" style={{ fontSize: size, fontWeight: 620, lineHeight: 0.95, letterSpacing: '-0.055em', whiteSpace: 'nowrap' }}>
      {value}
    </span>
    <span style={{ fontSize: 40, lineHeight: 1.25, letterSpacing: '-0.02em' }}>{children}</span>
  </div>
);
/** One column of a chart: its value above it, its month below the axis. */
const Column = ({ label, value, height, tone = '', width = 112, size = 32 }: { label: string; value: string; height: number; tone?: string; width?: number; size?: number }) => (
  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <b className="num" style={{ fontSize: size, lineHeight: 1, letterSpacing: '-0.035em', marginBottom: 14 }}>
      {value}
    </b>
    <i className={`bar ${tone}`} style={{ width, height, borderRadius: '8px 8px 0 0' }} />
    <span style={{ width: '100%', height: 48, borderTop: '3px solid var(--ink)', paddingTop: 12, fontSize: 24, lineHeight: 1.3, textAlign: 'center', whiteSpace: 'nowrap' }}>{label}</span>
  </div>
);
const Columns = ({ height, children }: { height: number; children: ReactNode }) => <div style={{ display: 'flex', alignItems: 'flex-end', height }}>{children}</div>;
/** A horizontal bar with its value at its end; `width` in pixels. */
const Beam = ({ name, note, width, value, tone = '' }: { name: string; note?: string; width: number; value: string; tone?: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '500px 1fr', alignItems: 'center' }}>
    <span>
      <span className="slide-sub">{name}</span>
      {note && <span style={{ display: 'block', marginTop: 8, fontSize: 28, lineHeight: 1.3, color: 'var(--mut)' }}>{note}</span>}
    </span>
    <span style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
      <i className={`bar ${tone}`} style={{ width, height: 108 }} />
      <b className="num" style={{ fontSize: 56, letterSpacing: '-0.04em', whiteSpace: 'nowrap' }}>
        {value}
      </b>
    </span>
  </div>
);
/** Before and after of one measure, on one scale. */
const Change = ({ what, note, was, now, before, after, of, by }: { what: string; note?: string; was: string; now: string; before: string; after: string; of: number; by?: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '430px 1fr 190px', gap: 40, alignItems: 'center' }}>
    <span>
      <span className="slide-sub">{what}</span>
      {note && <span style={{ display: 'block', marginTop: 8, fontSize: 28, lineHeight: 1.3, color: 'var(--mut)' }}>{note}</span>}
    </span>
    <span style={{ display: 'grid', gridTemplateColumns: '110px 1fr', rowGap: 12, alignItems: 'center', fontSize: 28 }}>
      <span className="mut">{was}</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <i className="bar rest" style={{ width: 740 }} />
        <span className="num">{before}</span>
      </span>
      <span>{now}</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <i className="bar" style={{ width: 7.4 * of }} />
        <b className="num">{after}</b>
      </span>
    </span>
    {by && (
      <span className="num" style={{ fontSize: 88, fontWeight: 620, lineHeight: 1, letterSpacing: '-0.05em', textAlign: 'right' }}>
        {by}
      </span>
    )}
  </div>
);

// ── Opening ──────────────────────────────────────────────────────────────────
const Opening: Page = () => (
  <Cover
    size={148}
    title={
      <>
        Fast by agents. <span className="sun-t">Bulletproof by construction.</span>
      </>
    }
    lead="How we grow opentide at agent speed while bugs go down. Correct by construction: the build and the development system will not let a wrong change through."
    meta="Engineering, December 2026, opentide 1.2.0"
  />
);

const Speed: Page = () => (
  <Slide
    title="1,269 changes merged in November. 42 a day."
    lead="Agents changed how fast we build. Speed is the easy part. Staying right at this pace is the real work."
    source="github.com/opentidehq/opentide, merged pull requests per month, releases on PyPI"
    mainStyle={{ display: 'grid', gridTemplateColumns: '1120px 1fr', gap: 96 }}
  >
    <div>
      <Columns height={540}>
        <Column label="Jun" value="57" height={18.9} />
        <Column label="Jul" value="10" height={3.3} />
        <Column label="Aug" value="9" height={3} />
        <Column label="Sep" value="121" height={40} />
        <Column label="Oct" value="152" height={50.3} />
        <Column label="Nov" value="1,269" height={420} tone="hot" size={48} />
        <Column label="1 to 5 Dec" value="226" height={74.8} tone="d3" />
      </Columns>
      <p style={{ marginTop: 22, fontSize: 24, color: 'var(--mut)' }}>Changes (pull requests) merged per month, 2026. December is five days.</p>
    </div>
    <Rows style={{ ['--row' as string]: '40px', alignSelf: 'start' }}>
      <Stat value="55" label="releases since 9 September" note="1.0.0 on 25 Nov, 1.2.0 on 3 Dec" size={128} />
      <Stat value="8×" label="more code than in September" note="92k → 731k lines" size={128} />
    </Rows>
  </Slide>
);

const Trend = ({ value, label, note, children }: { value: string; label: string; note: string; children: ReactNode }) => (
  <div>
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 32, height: 160, borderTop: '3px solid var(--ink)', paddingTop: 16 }}>
      <span className="num" style={{ fontSize: 128, fontWeight: 620, lineHeight: 0.9, letterSpacing: '-0.055em' }}>
        {value}
      </span>
      <span>
        <span className="slide-sub">{label}</span>
        <span style={{ display: 'block', marginTop: 8, fontSize: 24, lineHeight: 1.35, color: 'var(--mut)' }}>{note}</span>
      </span>
    </div>
    <div style={{ position: 'relative', marginTop: 10 }}>{children}</div>
  </div>
);
const Growth: Page = () => (
  <Slide
    title="The code grew 8×. By November, bugs per line had fallen 9×."
    lead="From September to November we added half a million lines, and the rate of new bug reports fell month after month."
    source="git history of opentide and language-server (no vendored or generated code), issues labelled bug, per month; December: the 1st to the 5th"
    gap={28}
  >
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 112 }}>
      <Trend value="8×" label="more code" note="92k → 731k lines, September to 5 December 2026">
        <Columns height={252}>
          <Column label="Sep" value="92k" height={19.1} />
          <Column label="Oct" value="216k" height={44.9} />
          <Column label="Nov" value="583k" height={121.3} />
          <Column label="5 Dec" value="731k" height={152} />
        </Columns>
      </Trend>
      <Trend value="9×" label="fewer bugs per line" note="8.7 → 1.0 bugs filed per 10,000 lines, each month, September to November 2026">
        <Columns height={252}>
          <Column label="Sep" value="8.7" height={152} tone="foe" />
          <Column label="Oct" value="1.4" height={24.5} tone="foe" />
          <Column label="Nov" value="1.0" height={17.5} tone="foe" />
          <Column label="1 to 5 Dec" value="0.23" height={4} tone="foe" />
        </Columns>
        <At x={440} y={20} w={368} align="right" style={{ color: 'var(--mut)' }}>
          December, 5 days so far:
          <br />
          17 reports, most from our proofs
        </At>
      </Trend>
    </div>
    <p style={{ marginTop: 14, paddingTop: 14, borderTop: '2px solid var(--line)', display: 'flex', alignItems: 'baseline', gap: 20, lineHeight: 1.1 }}>
      <b style={{ fontSize: 48, letterSpacing: '-0.04em' }}>8 h</b> median time to fix a reported bug
    </p>
  </Slide>
);

// The sieve: each slab has holes, and each bug rests on the layer that stopped it. Illustrative.
const CAUGHT = [12, 9, 7, 5, 4, 3, 2];
const PITCH = 64;
const jitter = (i: number) => (((Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1) + 1) % 1;
const hole = (k: number, j: number) => 44 + j * 116 + (k % 2) * 58;
const Sieve = () => (
  <svg width={960} height={650} viewBox="0 0 960 650" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0 }}>
    {CAUGHT.map((count, k) => (
      <g key={LAYERS[k]} transform={`translate(0 ${58 + k * PITCH})`}>
        <rect width={960} height={36} rx={8} fill="var(--data-rest)" />
        {Array.from({ length: 8 }, (_, j) => (
          <rect key={hole(k, j)} x={hole(k, j) - 20 + k * 1.6} y={10 + k * 0.6} width={40 - k * 3.2} height={16 - k * 1.2} rx={8} fill="#fff" />
        ))}
        {Array.from({ length: count }, (_, j) => (
          <circle key={`bug-${LAYERS[k]}-${hole(k, (j * 3 + k * 2) % 8)}-${j > 7}`} cx={Math.min(948, hole(k, (j * 3 + k * 2) % 8) + 58 + (j > 7 ? 24 : 0) + (jitter(k * 20 + j) - 0.5) * 20)} cy={-9} r={9} fill="var(--foe)" />
        ))}
      </g>
    ))}
  </svg>
);
const Net = ({ k, children }: { k: number; children: string }) => (
  <div style={{ position: 'absolute', left: 1024, top: 56 + k * PITCH, width: 704, display: 'grid', gridTemplateColumns: '328px 1fr', alignItems: 'baseline', lineHeight: '40px' }}>
    <b style={{ fontSize: 30, letterSpacing: '-0.025em', whiteSpace: 'nowrap' }}>{LAYERS[k]}</b>
    <span style={{ fontSize: 26, whiteSpace: 'nowrap', color: 'var(--mut)' }}>{children}</span>
  </div>
);
const Seven: Page = () => (
  <Slide
    title="Seven layers. Each catches what the last one missed."
    lead="Every change, by an agent or a person, falls through all seven before it can reach a release."
    source="opentide/AGENTS.md (Checks, Code quality bar), tests/bench/, .github/workflows/nightly.yml"
    gap={32}
  >
    <Sieve />
    <At x={0} y={-8} style={{ color: 'var(--mut)' }}>
      <span style={{ display: 'inline-block', width: 18, height: 18, borderRadius: 9, background: 'var(--foe)', marginRight: 14 }} />a bug in a change, illustrative
    </At>
    <Net k={0}>memory bugs can't compile</Net>
    <Net k={1}>code no test ever runs</Net>
    <Net k={2}>tests that check nothing</Net>
    <Net k={3}>inputs nobody imagined</Net>
    <Net k={4}>code that got slower or heavier</Net>
    <Net k={5}>slow, deep problems</Net>
    <Net k={6}>every input, by math</Net>
    <Node x={0} y={516} w={960} h={68} kind="main">
      Release
    </Node>
    <At x={1024} y={529} size={30}>
      <b>What reaches your SOC</b>
    </At>
  </Slide>
);

// ── Layer one: safe Rust ─────────────────────────────────────────────────────
const DividerRust: Page = () => <Divider title="Layer one: safe Rust" lead="Memory bugs can't compile." />;

/** A small box in a rule's picture, 640 by 128. */
const Box = ({ x, y, w, h = 56, kind, children, style }: { x: number; y: number; w: number; h?: number; kind?: NodeKind; children: ReactNode; style?: CSSProperties }) => (
  <Node x={x} y={y} w={w} h={h} kind={kind} style={{ padding: 0, alignItems: 'center', borderRadius: 8, fontSize: 24, ...style }}>
    <span className="mono" style={{ fontSize: 24, fontWeight: 600, whiteSpace: 'nowrap' }}>
      {children}
    </span>
  </Node>
);
const Concept = ({ name, stops, picture, children }: { name: string; stops: string; picture: ReactNode; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '460px 640px 1fr', gap: 56, alignItems: 'center', height: 164, padding: 0 }}>
    <span>
      <span className="slide-sub" style={{ fontSize: 40 }}>
        {name}
      </span>
      <span style={{ display: 'block', marginTop: 10, fontSize: 26, lineHeight: 1.3, color: 'var(--mut)' }}>Stops {stops}</span>
    </span>
    <span style={{ position: 'relative', height: 128 }}>{picture}</span>
    <span style={{ fontSize: 28, lineHeight: 1.38 }}>{children}</span>
  </div>
);
const RustRules: Page = () => (
  <Slide
    title="Rust was designed so that mistakes don't compile"
    lead="Seven rules in the language do a reviewer's work, on every line, every time."
    source={<Layer n={1}>The Rust Reference, doc.rust-lang.org/book (ownership, borrowing, Option, Result)</Layer>}
    gap={36}
  >
    <Rows>
      <Concept
        name="Ownership"
        stops="use-after-free, double free"
        picture={
          <>
            <Box x={0} y={36} w={100} kind="out" style={{ textDecoration: 'line-through', color: 'var(--mut)' }}>
              a
            </Box>
            <Arrow points={[[100, 64], [230, 64]]} dashed color="var(--data-3)" />
            <Box x={230} y={36} w={180} kind="main">
              rule
            </Box>
            <Arrow points={[[540, 64], [410, 64]]} />
            <Box x={540} y={36} w={100}>
              b
            </Box>
          </>
        }
      >
        One owner per value. Hand it on and the old name can't touch it.
      </Concept>
      <Concept
        name="Borrowing"
        stops="data races"
        picture={
          <>
            <Box x={0} y={0} w={120} h={38}>
              read
            </Box>
            <Box x={0} y={45} w={120} h={38}>
              read
            </Box>
            <Box x={0} y={90} w={120} h={38}>
              read
            </Box>
            <Arrow points={[[120, 19], [165, 19], [165, 64]]} head={false} />
            <Arrow points={[[120, 109], [165, 109], [165, 64]]} head={false} />
            <Arrow points={[[120, 64], [230, 64]]} />
            <Box x={230} y={36} w={180} kind="main">
              list
            </Box>
            <Arrow points={[[520, 64], [410, 64]]} dashed color="var(--foe)" />
            <Box x={520} y={36} w={120} kind="foe">
              write
            </Box>
          </>
        }
      >
        Many readers, or one writer. Never both, even across threads.
      </Concept>
      <Concept
        name="No null"
        stops="null-pointer crashes"
        picture={
          <>
            <Box x={0} y={36} w={240} kind="main">
              {'Option<Rule>'}
            </Box>
            <Arrow points={[[240, 64], [310, 64], [310, 28], [380, 28]]} />
            <Arrow points={[[240, 64], [310, 64], [310, 100], [380, 100]]} />
            <Box x={380} y={0} w={260}>
              Some: use it
            </Box>
            <Box x={380} y={72} w={260}>
              None: say so
            </Box>
          </>
        }
      >
        A value that may be missing is an <M>Option</M>. Both cases must be handled.
      </Concept>
      <Concept
        name="Errors are values"
        stops="silent failures"
        picture={
          <>
            <Box x={0} y={36} w={140}>
              load()
            </Box>
            <Arrow points={[[140, 64], [230, 64]]} />
            <Box x={230} y={0} w={180} h={61} kind="main">
              Ok(file)
            </Box>
            <Box x={230} y={67} w={180} h={61} kind="foe">
              Err(why)
            </Box>
            <Arrow points={[[410, 64], [500, 64]]} />
            <Box x={500} y={36} w={140}>
              caller
            </Box>
          </>
        }
      >
        A failure comes back as a <M>Result</M>. Nothing is thrown past the caller.
      </Concept>
    </Rows>
  </Slide>
);
const RustBuild: Page = () => (
  <Slide
    title="Checked when the code is built, not when it runs"
    source={<Layer n={1}>The Rust Reference, doc.rust-lang.org/book (match, mut, traits, Send/Sync)</Layer>}
  >
    <Rows>
      <Concept
        name="Exhaustive match"
        stops="forgotten cases"
        picture={
          <>
            <Box x={0} y={36} w={240} kind="main">
              match status
            </Box>
            <Arrow points={[[240, 64], [310, 64], [310, 19], [380, 19]]} />
            <Arrow points={[[240, 64], [380, 64]]} />
            <Arrow points={[[310, 64], [310, 109], [380, 109]]} dashed color="var(--foe)" />
            <Box x={380} y={0} w={260} h={38}>
              Active
            </Box>
            <Box x={380} y={45} w={260} h={38}>
              Draft
            </Box>
            <Box x={380} y={90} w={260} h={38} kind="foe">
              Deprecated?
            </Box>
          </>
        }
      >
        Every case must be handled. Add one and the compiler lists each place to update.
      </Concept>
      <Concept
        name="Immutable by default"
        stops="surprise side effects"
        picture={
          <>
            <Box x={0} y={6} w={196}>
              rule
            </Box>
            <Box x={222} y={6} w={196}>
              limits
            </Box>
            <Box x={444} y={6} w={196} kind="main">
              mut n
            </Box>
            <At x={0} y={82} w={418} align="center">
              locked
            </At>
            <At x={340} y={82} w={300} align="right">
              only this one can change
            </At>
          </>
        }
      >
        Data is locked. It changes only where the code says <M>mut</M>.
      </Concept>
      <Concept
        name="Traits, not inheritance"
        stops="fragile hierarchies"
        picture={
          <>
            <Box x={0} y={0} w={205}>
              Parse
            </Box>
            <Box x={217} y={0} w={206}>
              Validate
            </Box>
            <Box x={435} y={0} w={205}>
              Deploy
            </Box>
            <Box x={0} y={68} w={640} kind="main">
              struct Rule
            </Box>
          </>
        }
      >
        Behaviour snaps on as small pieces, not down a class tree.
      </Concept>
    </Rows>
    <Panel tone="main" style={{ marginTop: 36, padding: '42px 48px', display: 'grid', gridTemplateColumns: '412px 1fr', gap: 56, alignItems: 'center' }}>
      <span className="slide-sub">All seven rules</span>
      <span style={{ fontSize: 36, lineHeight: 1.35 }}>No cost in production, and a mistake surfaces in seconds, while the agent is still at work.</span>
    </Panel>
  </Slide>
);

// Three real compiler errors (rustc 1.99.1).
const Refused = ({ code, error, mark, h, leading = 1.6, children }: { code: string; error: string; mark: string; h: number; leading?: number; children: ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 52 }}>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
      <Code lang="rust" title="The code" code={code} size={32} leading={leading} mark={mark} style={{ height: h }} />
      <Code lang="cli" title="$ cargo build" tag="rustc 1.99.1" code={error} size={32} leading={leading} style={{ height: h }} />
    </div>
    <p style={{ fontSize: 40, lineHeight: 1.35, letterSpacing: '-0.012em', maxWidth: 1600 }}>{children}</p>
  </div>
);
const RUSTC = "Real compiler output, rustc 1.99.1 (the workspace's pinned toolchain), --edition 2024";
const Compiler: Page = () => (
  <Slide
    title="The compiler is the first reviewer"
    lead="Three classic bugs. In many languages each one ships and fails in production. In Rust, none of them builds."
    source={<Layer n={1}>{RUSTC}, error E0599</Layer>}
  >
    <Refused
      h={410}
      mark="owner.to_uppercase()"
      code={`let owner = owner_of("srv-01");
// owner may be missing
println!("{}", owner.to_uppercase());`}
      error={`error[E0599]: no method named
  \`to_uppercase\` found for enum
  \`Option<T>\` in the current scope
note: the method \`to_uppercase\`
  exists on the type \`String\``}
    >
      <b>A host with no owner.</b> The owner might not exist, and the code uses it anyway. In many languages that's a crash. Here it doesn't build.
    </Refused>
  </Slide>
);
const Threads: Page = () => (
  <Slide title="Two threads, one list" source={<Layer n={1}>{RUSTC}, error E0499</Layer>}>
    <Refused
      h={496}
      leading={2}
      mark={'alerts.push("procdump")'}
      code={`let mut alerts = Vec::new();
let worker = thread::spawn(
    || alerts.push("lsass access"));
alerts.push("procdump");`}
      error={`error[E0499]: cannot borrow \`alerts\`
  as mutable more than once at a time
5 |     alerts.push("procdump");
  |     ^^^^^^ second mutable borrow
  |            occurs here`}
    >
      <b>Thread safety.</b> Two threads add to the same list at once. That's a data race, the hardest kind of bug to reproduce. Rust refuses it.
    </Refused>
  </Slide>
);
const Unhandled: Page = () => (
  <Slide title="A status nobody handled" source={<Layer n={1}>{RUSTC}, error E0004</Layer>}>
    <Refused
      h={530}
      mark="Deprecated"
      code={`enum Status { Experimental, Staging,
              Production, Deprecated }
match s {
    Status::Experimental => false,
    Status::Staging => true,
    Status::Production => true,
}`}
      error={`error[E0004]: non-exhaustive patterns:
  \`Status::Deprecated\` not covered
3 |     match s {
  |           ^ pattern
  |  \`Status::Deprecated\` not covered`}
    >
      For an agent this is the perfect loop: an exact message, a line number and often the fix, <b>seconds after writing the bug</b>.
    </Refused>
  </Slide>
);

// Data-oriented programming on opentide's own tree (ADR 0019): the same seven-node document as
// objects linked by pointers, then as one arena of flat records.
const Obj = ({ x, y, id, children }: { x: number; y: number; id: number; children: string }) => (
  <Node x={x} y={y} w={250} h={104} kind="out" style={{ alignItems: 'center', padding: 0 }}>
    <span className="mono">{children}</span>
    <small className="mono" style={{ fontSize: 24 }}>
      {`Arc<Node> #${id}`}
    </small>
  </Node>
);
const DataObjects: Page = () => (
  <Slide
    title="Data-Oriented Programming: design the data first"
    lead="Every rule file becomes a tree in memory. The same tree, held two ways: as objects, and as data."
    source={<Layer n={1}>opentide/docs/internal/adr/0019-node-arena.md</Layer>}
    gap={48}
  >
    <div style={{ width: 490 }}>
      <p className="slide-sub" style={{ fontSize: 40, whiteSpace: 'nowrap' }}>Objects linked by pointers</p>
      <p style={{ margin: '12px 0 28px', fontSize: 28, lineHeight: 1.35, color: 'var(--mut)' }}>The OOP way, opentide's tree until ADR 0019</p>
      <Code lang="yaml" title="A rule file" code={`name: Brute force\ntags: [t1, t2]`} size={28} />
      <Rows style={{ marginTop: 32, ['--row' as string]: '14px', fontSize: 28 }}>
        <div>1 allocation per node</div>
        <div>Follow pointers</div>
        <div>Changed in place</div>
      </Rows>
    </div>
    <div style={{ position: 'absolute', left: 560, top: 8, width: 1168, height: 560 }}>
      <Arrow points={[[584, 104], [584, 164], [125, 164], [125, 224]]} dashed />
      <Arrow points={[[431, 164], [431, 224]]} dashed />
      <Arrow points={[[737, 164], [737, 224]]} dashed />
      <Arrow points={[[584, 104], [584, 164], [1043, 164], [1043, 224]]} dashed />
      <Arrow points={[[1043, 328], [1043, 388], [737, 388], [737, 448]]} dashed />
      <Arrow points={[[1043, 388], [1043, 448]]} dashed />
      <Obj x={459} y={0} id={0}>
        map
      </Obj>
      <Obj x={0} y={224} id={1}>
        "name"
      </Obj>
      <Obj x={306} y={224} id={2}>
        "Brute force"
      </Obj>
      <Obj x={612} y={224} id={3}>
        "tags"
      </Obj>
      <Obj x={918} y={224} id={4}>
        seq
      </Obj>
      <Obj x={612} y={448} id={5}>
        "t1"
      </Obj>
      <Obj x={918} y={448} id={6}>
        "t2"
      </Obj>
    </div>
  </Slide>
);

const Rec = ({ i, kind, main, children }: { i: number; kind: string; main?: boolean; children: string }) => (
  <Node x={144 + i * 228} y={0} w={216} h={176} kind={main ? 'main' : undefined} style={{ padding: 0, alignItems: 'center', borderRadius: 8, gap: 10 }}>
    <small>{i}</small>
    <span className="mono" style={{ fontSize: 34 }}>
      {kind}
    </span>
    <small className="mono" style={{ fontSize: 24 }}>
      {children}
    </small>
  </Node>
);
const Kid = ({ x, children }: { x: number; children: string }) => (
  <Node x={x} y={272} w={104} h={96} style={{ padding: 0, alignItems: 'center', borderRadius: 8 }}>
    <span className="mono" style={{ fontSize: 34 }}>
      {children}
    </span>
  </Node>
);
const Word = ({ x, w, children }: { x: number; w: number; children: string }) => (
  <Node x={x} y={464} w={w} h={96} style={{ padding: 0, alignItems: 'center', borderRadius: 8 }}>
    <span className="mono" style={{ fontSize: 30 }}>
      {children}
    </span>
  </Node>
);
const Buffer = ({ y, children }: { y: number; children: string }) => (
  <At x={0} y={y} size={32}>
    <b className="mono" style={{ fontSize: 28 }}>
      {children}
    </b>
  </At>
);
const DataArena: Page = () => (
  <Slide
    title="One arena of plain records"
    lead="Data-oriented, opentide today: 3 buffers per file, side by side, built once, never changed."
    source={<Layer n={1}>opentide/crates/opentide-core/src/tree/arena.rs (Nodes)</Layer>}
  >
    <Buffer y={68}>recs</Buffer>
    <Rec i={0} kind="map" main>
      kids 0–3
    </Rec>
    <Rec i={1} kind="str">
      "name"
    </Rec>
    <Rec i={2} kind="str">
      "Brute force"
    </Rec>
    <Rec i={3} kind="str">
      "tags"
    </Rec>
    <Rec i={4} kind="seq" main>
      kids 4–5
    </Rec>
    <Rec i={5} kind="str">
      "t1"
    </Rec>
    <Rec i={6} kind="str">
      "t2"
    </Rec>
    <Arrow points={[[252, 176], [252, 224], [370, 224], [370, 272]]} />
    <Arrow points={[[1164, 176], [1164, 272]]} />
    <Buffer y={300}>kids</Buffer>
    <Kid x={144}>1</Kid>
    <Kid x={260}>2</Kid>
    <Kid x={376}>3</Kid>
    <Kid x={492}>4</Kid>
    <Kid x={1054}>5</Kid>
    <Kid x={1170}>6</Kid>
    <At x={1310} y={302} size={28} style={{ color: 'var(--mut)' }}>
      ids, not pointers
    </At>
    <Buffer y={492}>text</Buffer>
    <Word x={144} w={180}>
      name
    </Word>
    <Word x={328} w={330}>
      Brute force
    </Word>
    <Word x={662} w={180}>
      tags
    </Word>
    <Word x={846} w={120}>
      t1
    </Word>
    <Word x={970} w={120}>
      t2
    </Word>
    <At x={1130} y={494} size={28} style={{ color: 'var(--mut)' }}>
      all the text, back to back
    </At>
  </Slide>
);
const DataNumbers: Page = () => (
  <Slide
    title="It pays off in numbers, measured on 1,100 rule files"
    source={<Layer n={1}>opentide/docs/internal/adr/0019-node-arena.md (bench: 1,100 rule files, measured), arena.rs (proved #2605)</Layer>}
  >
    <Rows style={{ ['--row' as string]: '30px' }}>
      <Change what="Allocations" note="1,100 rule files" was="Objects" now="Arena" before="155,747" after="3,300" of={2.12} />
      <Change what="Memory to hold them" was="Objects" now="Arena" before="18.1 MB" after="11.1 MB" of={61.3} />
      <Change what="Loading an 8 MB file" was="Objects" now="Arena" before="0.7 s" after="0.45 s" of={64.3} />
    </Rows>
    <Panel tone="main" style={{ marginTop: 16, padding: '32px 48px', display: 'grid', gridTemplateColumns: '382px 1fr', gap: 40, alignItems: 'center' }}>
      <span className="slide-sub">Proved with Verus</span>
      <span style={{ fontSize: 32, lineHeight: 1.35 }}>Every child id is lower than its parent's, so no cycle; every range is in bounds.</span>
    </Panel>
  </Slide>
);

const Impossible = ({ name, children }: { name: string; children: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
    <span>
      <span style={{ display: 'block', fontSize: 36, fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.03em' }}>{name}</span>
      <span style={{ display: 'block', marginTop: 6, fontSize: 28, lineHeight: 1.3, color: 'var(--mut)' }}>{children}</span>
    </span>
    <Status tone="full">Won't compile</Status>
  </div>
);
const SafeRust: Page = () => (
  <Slide
    title="As a bonus, memory bugs can't be written"
    source={<Layer n={1}>opentide/Cargo.toml unsafe_code = forbid, MSRC 2019, Chromium 2020, NSA Software Memory Safety 2022, CISA 2023</Layer>}
    mainStyle={{ display: 'grid', gridTemplateColumns: '680px 1fr', gap: 104 }}
  >
    <Rows style={{ ['--row' as string]: '36px' }}>
      <Stat value="~70%" size={184} label="of serious security bugs at Microsoft and in Chrome are memory errors" note="In safe Rust, the compiler rejects them." />
      <Stat
        value="0"
        size={148}
        label={
          <>
            lines of <M>unsafe</M> code
          </>
        }
        note="Forbidden in every crate."
      />
    </Rows>
    <div>
      <p className="slide-sub" style={{ marginBottom: 24 }}>
        Bug classes that cannot reach opentide
      </p>
      <Rows style={{ ['--row' as string]: '20px' }}>
        <Impossible name="Use after free">Reading memory that was already given back</Impossible>
        <Impossible name="Buffer overflow">Writing past the end of a box</Impossible>
        <Impossible name="Data race">Two threads changing one value at once</Impossible>
        <Impossible name="Null pointer crash">The “billion-dollar mistake”</Impossible>
      </Rows>
      <p style={{ marginTop: 14, paddingTop: 28, borderTop: '2px solid var(--line)', fontSize: 30, lineHeight: 1.4 }}>
        <b>Not just us.</b> The NSA and CISA urge memory-safe languages. Android, Windows, Linux and AWS ship Rust.
      </p>
    </div>
  </Slide>
);

// Rounded to thousands from metrics/code_size.csv (rust_loc, python_loc, total_loc); `total` is total_loc / 1000.
const Lines = ({ date, rust, python, total }: { date: string; rust: number; python: number; total: number }) => (
  <div className="num" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', fontSize: 28, lineHeight: '44px' }}>
    <b style={{ fontSize: 40, lineHeight: 1, letterSpacing: '-0.04em', marginBottom: 14 }}>{total}k</b>
    <i style={{ width: 116, height: python * 0.52, background: 'var(--data-3)', borderRadius: '8px 8px 0 0', borderBottom: '3px solid #fff' }} />
    <i style={{ width: 116, height: rust * 0.52, background: 'var(--data-1)' }} />
    <span style={{ width: '100%', borderTop: '3px solid var(--ink)', paddingTop: 10, fontWeight: 600 }}>{date}</span>
    <span>{rust}k</span>
    <span>{python}k</span>
  </div>
);
const Swatch = ({ y, color, children }: { y: number; color: string; children: string }) => (
  <At x={0} y={y} size={28} style={{ lineHeight: '44px', display: 'flex', alignItems: 'center', gap: 14 }}>
    <i style={{ width: 24, height: 24, borderRadius: 4, background: color }} />
    {children}
  </At>
);
const Move: Page = () => (
  <Slide title="In 17 days, agents rebuilt opentide on one Rust core" source={<Layer n={1}>opentide CHANGELOG.md, crates/CHANGELOG.md, 1.0.0, epic #790, PR #1020</Layer>}>
    <div style={{ position: 'absolute', left: 150, right: 0, bottom: 38, height: 660, display: 'flex', alignItems: 'flex-end' }}>
      <Lines date="30 Sep" rust={13} python={79} total={92} />
      <Lines date="15 Oct" rust={13} python={85} total={99} />
      <Lines date="31 Oct" rust={45} python={171} total={216} />
      <Lines date="7 Nov" rust={66} python={192} total={258} />
      <Lines date="15 Nov" rust={405} python={17} total={422} />
      <Lines date="22 Nov" rust={478} python={19} total={497} />
      <Lines date="30 Nov" rust={561} python={21} total={583} />
      <Lines date="5 Dec" rust={708} python={23} total={731} />
    </div>
    <Swatch y={597} color="var(--data-1)">
      Rust
    </Swatch>
    <Swatch y={641} color="var(--data-3)">
      Python
    </Swatch>
    <Arrow points={[[939, 84], [939, 542]]} dashed head={false} width={3} />
    <At x={300} y={76} w={611} align="right" size={32}>
      13 Nov: the Python engine is removed
      <b className="num" style={{ display: 'block', fontSize: 72, lineHeight: 1.1, letterSpacing: '-0.05em' }}>
        −202,560 lines
      </b>
    </At>
  </Slide>
);
const Migration: Page = () => (
  <Slide
    title="The move to Rust found and fixed 255 bugs"
    lead="Old and new ran side by side on every command until every difference was explained."
    source={<Layer n={1}>opentide CHANGELOG.md, crates/CHANGELOG.md, 1.0.0, Fixed, golden suite, tests/golden/</Layer>}
    mainStyle={{ display: 'grid', gridTemplateColumns: '700px 1fr', gap: 112, alignItems: 'center' }}
  >
    <div>
      <p className="slide-number" style={{ fontSize: 380 }}>
        255
      </p>
      <p style={{ marginTop: 44, fontSize: 40, letterSpacing: '-0.012em' }}>bug fixes shipped in 1.0.0</p>
    </div>
    <Rows style={{ ['--row' as string]: '44px' }}>
      <Fact label="Behaviour cases, old vs new" value="1,660" />
      <Fact label="Tests, before → after" value="778 → 3,937" />
      <Fact label="Lint a workspace, 5.7 s → 0.74 s" value="7.7× faster" />
    </Rows>
  </Slide>
);

// ── Layers two to six ────────────────────────────────────────────────────────
const DividerChecks: Page = () => <Divider title="Layers two to six" lead="Tests and coverage, mutation testing, fuzzing, budgets and nightly heavy checks." />;

const Coverage: Page = () => (
  <Slide
    title="Every line runs under a test"
    lead="Thousands of automated tests run on every change. If a part of the code slips below its coverage floor, the change cannot merge."
    source={<Layer n={2}>opentide/xtask/coverage.toml, .github/workflows/coverage.yml, pyproject.toml fail_under, crates/**/tests</Layer>}
    mainStyle={{ display: 'grid', gridTemplateColumns: '968px 1fr', gap: 104 }}
  >
    <div>
      <svg width={968} height={484} viewBox="0 0 968 484" aria-hidden="true" style={{ display: 'block' }}>
        {Array.from({ length: 44 * 22 }, (_, i) => (
          <rect key={`${i % 44}-${Math.floor(i / 44)}`} x={(i % 44) * 22} y={Math.floor(i / 44) * 22} width={18} height={18} rx={4} fill={jitter(i + 7) < 0.045 ? 'var(--data-3)' : 'var(--data-1)'} />
        ))}
      </svg>
      <p style={{ marginTop: 24, fontSize: 26, display: 'flex', alignItems: 'center', gap: 14 }}>
        <i style={{ width: 22, height: 22, borderRadius: 4, background: 'var(--data-1)' }} /> Line run by a test
        <i style={{ width: 22, height: 22, borderRadius: 4, background: 'var(--data-3)', marginLeft: 26 }} /> Line no test reaches
        <Status style={{ marginLeft: 'auto' }}>Illustrative</Status>
      </p>
    </div>
    <Rows style={{ ['--row' as string]: '25px', alignSelf: 'start' }}>
      <Stat value="95%+" label="of lines covered by tests" size={168} />
      <Fact label="Automated tests" value="7,808" />
      <Fact label="Output snapshots, compared exactly" value="1,967" />
      <Fact label="Floors, gated on every change, never loosened" value="80–90%" />
    </Rows>
  </Slide>
);

const Step = ({ x, y, w, h = 210, kind, name, children }: { x: number; y: number; w: number; h?: number; kind?: NodeKind; name: string; children: ReactNode }) => (
  <Node x={x} y={y} w={w} h={h} kind={kind} style={{ gap: 12, padding: '0 32px' }}>
    <span style={{ fontSize: 40, letterSpacing: '-0.035em', lineHeight: 1.1 }}>{name}</span>
    <small style={{ fontSize: 28 }}>{children}</small>
  </Node>
);
const MutationIdea: Page = () => (
  <Slide
    title="We test the tests"
    lead="Coverage proves a line ran, not that anything checked it. So we plant bugs on purpose."
    source={<Layer n={3}>opentide/.cargo/mutants.toml</Layer>}
  >
    <Step x={0} y={200} w={360} h={230} name="Plant a bug">
      Flip a &gt; into &gt;=, or delete a line.
    </Step>
    <Arrow points={[[360, 315], [460, 315]]} />
    <Step x={460} y={200} w={360} h={230} name="Run every test">
      Every test runs on the sabotaged code.
    </Step>
    <Arrow points={[[820, 315], [890, 315], [890, 145], [960, 145]]} />
    <Arrow points={[[820, 315], [890, 315], [890, 485], [960, 485]]} />
    <Step x={960} y={40} w={340} name="A test fails" kind="main">
      Good: the bug was caught.
    </Step>
    <Step x={960} y={380} w={340} name="All tests pass" kind="foe">
      Blind spot.
    </Step>
    <Arrow points={[[1300, 485], [1400, 485]]} />
    <Node x={1400} y={380} w={328} h={210} kind="now" style={{ padding: '0 32px' }}>
      <span style={{ fontSize: 40, letterSpacing: '-0.035em', lineHeight: 1.12 }}>An agent adds the test</span>
    </Node>
  </Slide>
);
const MutationFirst: Page = () => (
  <Slide
    title="One planted bug deleted the entire function that hides secrets"
    lead="A true story from the first run, November 2026: every command-line test still passed. Today a test guards it."
    source={<Layer n={3}>issues #844, #1614, artifact: Mutation testing in opentide</Layer>}
  >
    <Rows style={{ ['--row' as string]: '26px' }}>
      <Big value="6,651" width={940} size={120}>
        bugs planted, first run
      </Big>
      <Big value="901 → 712" width={940} size={120}>
        blind spots → new tests
      </Big>
      <Big value="81% → 94–100%" width={940} size={120}>
        score, core crates
      </Big>
    </Rows>
  </Slide>
);

type Change1 = { was: string; now: string; before?: string; after: string };
/** A mutant in its place: the line as it was, struck, and the line planted over it. */
const Planted = ({ was, now, before, after }: Change1) => {
  const line = (text: string, id: string) =>
    highlight(text, 'rust')[0].map((token, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: the pieces of a fixed line
      <span key={`${id}-${i}`} className={token.name}>
        {token.text}
      </span>
    ));
  const row = (tag: string, text: string, style?: CSSProperties) => (
    <span style={{ display: 'grid', gridTemplateColumns: '134px 1fr', padding: '0 28px', ...style }}>
      <span className="t-dim">{tag}</span>
      <span>{line(text, tag)}</span>
    </span>
  );
  return (
    <figure className="code">
      <pre style={{ padding: '18px 0', fontSize: 24, lineHeight: 1.5 }}>
        {before && row('', before)}
        <span style={{ display: 'grid', gridTemplateColumns: '134px 1fr', padding: '0 28px' }}>
          <span className="t-dim">code</span>
          <span className="t-dim">
            {was.match(/^ */)?.[0]}
            <s>{was.trimStart()}</s>
          </span>
        </span>
        {row('mutant', now, { background: 'rgba(229, 53, 43, 0.38)' })}
        {row('', after)}
      </pre>
    </figure>
  );
};
const Mutant = ({ name, where, children, ...lines }: Change1 & { name: string; where: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '700px 1fr', gap: 56, alignItems: 'center' }}>
    <span>
      <span className="slide-sub" style={{ fontSize: 38 }}>
        {name}
      </span>
      <span style={{ display: 'block', margin: '8px 0 6px', fontSize: 24, lineHeight: 1.3, fontWeight: 600 }}>{where}</span>
      <span style={{ display: 'block', fontSize: 26, lineHeight: 1.35, color: 'var(--mut)' }}>{children}</span>
    </span>
    <Planted {...lines} />
  </div>
);
const MutationDiffs: Page = () => (
  <Slide
    title="What a planted bug looks like"
    lead="Three real mutants from last night. Each passed every test, until new tests caught them at 08:51."
    source={<Layer n={3}>opentide issue #2707 (nightly run 47460346599, cargo-mutants 27.1.0), killed by tests in PR #2722, excerpts, shortened</Layer>}
    gap={36}
  >
    <Rows style={{ ['--row' as string]: '14px' }}>
      <Mutant
        name="“or” becomes “and”"
        where="ES|QL parser, one word swapped"
        before="fn at_end(p: &mut Parser) -> bool {"
        was="    p.at_set(PIPE_OR_PAREN) || p.at_eof()"
        now="    p.at_set(PIPE_OR_PAREN) && p.at_eof()"
        after="}"
      >
        A command ends at a pipe or at the end of the query. The mutant needs both.
      </Mutant>
      <Mutant
        name="A check turned inside out"
        where="Proof gate, one character deleted"
        before="let problems = check(&pin, &manifest, &lock)?;"
        was="if !problems.is_empty() {"
        now="if problems.is_empty() {"
        after="    return Ok(false);"
      >
        Without the !, the gate lets a broken setup through and stops a good one.
      </Mutant>
      <Mutant
        name="“Everything is proved”"
        where="Proof gate, whole function replaced"
        before="fn verify(args: &VerifyArgs) -> Result<bool> {"
        was="    … 70 lines: read the pin, run Verus, report …"
        now="    Ok(true)"
        after="}"
      >
        70 lines that run Verus, replaced by one answer: yes. Nothing noticed.
      </Mutant>
    </Rows>
  </Slide>
);

// Last night's 1,709 mutants, one square each, in the order of the labels beside them.
const NIGHT = [1045, 1045 + 162, 1045 + 162 + 216, 1709];
const NIGHT_FILL = ['var(--data-1)', 'var(--foe)', 'var(--data-3)', 'var(--data-rest)'];
const Band = ({ y, value, children }: { y: number; value: string; children: string }) => (
  <At x={1040} y={y} w={688} size={30} style={{ lineHeight: '48px', display: 'grid', gridTemplateColumns: '130px 1fr', alignItems: 'baseline' }}>
    <b className="num" style={{ fontSize: 40, letterSpacing: '-0.035em' }}>
      {value}
    </b>
    <span>{children}</span>
  </At>
);
const MutationNight: Page = () => (
  <Slide
    title="Last night: 1,709 planted bugs"
    lead="Generated from the previous 24 hours of changes."
    source={<Layer n={3}>nightly run 47460346599, 2026-12-05, cargo-mutants 27.1.0</Layer>}
  >
    <svg width={990} height={630} viewBox="0 0 990 630" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0 }}>
      {Array.from({ length: 1709 }, (_, i) => (
        <rect key={`${i % 50}-${Math.floor(i / 50)}`} x={(i % 50) * 19.8} y={Math.floor(i / 50) * 18} width={16.5} height={14.5} rx={3} fill={NIGHT_FILL[NIGHT.findIndex((end) => i < end)]} />
      ))}
    </svg>
    <At x={1040} y={-6} w={688}>
      <Stat value="86.6%" label="of the bugs that ran were caught" size={208} />
    </At>
    <Band y={326} value="1,045">
      caught by a test
    </Band>
    <Band y={382} value="162">
      missed
    </Band>
    <Band y={446} value="216">
      rejected by the compiler
    </Band>
    <Band y={539} value="286">
      not reached in time
    </Band>
  </Slide>
);
const MorningAfter: Page = () => (
  <Slide title="By 09:15 the next morning, every blind spot had its new test" source={<Layer n={3}>nightly run 47460346599, 2026-12-05, issues #2700–#2709</Layer>}>
    <Rows style={{ ['--row' as string]: '34px' }}>
      <Big value="146">new blind spots, filed as 10 issues</Big>
      <Big value="8">agents fixing them in parallel</Big>
      <Big value="10 / 10">issues closed by 09:15</Big>
    </Rows>
  </Slide>
);

// Smart inputs: each query keeps a valid shape so it gets deep into the parser, and the fuzzer bends
// the outlined parts. Illustrative.
const Bent = ({ children }: { children: string }) => (
  <span style={{ color: 'var(--sun)', boxShadow: '0 0 0 2px var(--sun)', borderRadius: 4, padding: '3px 6px', margin: '0 4px' }}>{children}</span>
);
const Hostile = ({ lang, why, children }: { lang: string; why: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '1190px 1fr', height: 96, alignItems: 'center' }}>
    <span className="mono" style={{ display: 'grid', gridTemplateColumns: '116px 1fr', padding: '0 36px', fontSize: 26, whiteSpace: 'pre', color: 'var(--code-ink)' }}>
      <span style={{ color: 'var(--code-mut)' }}>{lang}</span>
      <span>{children}</span>
    </span>
    <span style={{ paddingLeft: 48, fontSize: 30, fontWeight: 600, letterSpacing: '-0.02em' }}>{why}</span>
  </div>
);
const Fuzzing: Page = () => (
  <Slide
    title="Every night, the parsers face hostile input"
    lead="Smart input keeps each query's shape valid, so it gets deep into the parser, then bends the parts that stress it."
    source={<Layer n={4}>opentide/fuzz/ (20 targets, saved crashes), .github/workflows/engine-fuzz.yml. The inputs are illustrative.</Layer>}
    gap={40}
  >
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1190, height: '100%', background: 'var(--code)', borderRadius: 'var(--slide-r)' }} />
      <div style={{ position: 'relative' }}>
        <Hostile lang="kql" why="Nesting depth">
          DeviceProcessEvents | where <Bent>{'(((((((((((((((((((((((('}</Bent> Pid {'>'} 0
        </Hostile>
        <Hostile lang="spl" why="Null bytes, divide by zero">
          index=* | stats count by <Bent>"%00%00%00"</Bent> | eval x=<Bent>1/0</Bent>
        </Hostile>
        <Hostile lang="kql" why="Fake letters, broken grammar">
          SecurityEvent | where Account == <Bent>{'"\u0410dm\u0456n"'}</Bent> <Bent>and and or</Bent>
        </Hostile>
        <Hostile lang="es|ql" why="Number overflow">
          FROM logs | WHERE bytes {'>'} <Bent>99999999999999999999999999999</Bent>
        </Hostile>
        <Hostile lang="yaml" why="Unclosed brackets, path traversal">
          {'rule: { name: '}
          <Bent>[[[[[[[[[[[[</Bent>, uuid: <Bent>../../../etc/passwd</Bent>
          {' }'}
        </Hostile>
        <Hostile lang="eql" why="Recursion">
          process where true <Bent>[ until [ until [ until [ until</Bent>
        </Hostile>
      </div>
    </div>
  </Slide>
);
const FuzzRace: Page = () => (
  <Slide
    title="We put a known crash back in and let both hunt"
    source={<Layer n={4}>epic #2759 (the race, measured Dec 2026; the plan), issue #2272, .github/workflows/engine-fuzz.yml</Layer>}
  >
    <div style={{ display: 'grid', gap: 60 }}>
      <Beam name="Blind random input" note="1.9 million tries, 40 minutes" width={940} value="missed it" tone="foe" />
      <Beam name="Smart query generator" note="a 60-line prototype" width={6} value="4 seconds" />
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '340px 500px 1fr', gap: 64, marginTop: 112 }}>
      <Stat value="20" label="fuzz targets" size={148} style={{ borderTop: '3px solid var(--ink)', paddingTop: 36 }} />
      <Stat value={<span style={{ whiteSpace: 'nowrap' }}>10 min</span>} label="each, nightly" size={148} style={{ borderTop: '3px solid var(--ink)', paddingTop: 36 }} />
      <div style={{ borderTop: '3px solid var(--ink)', paddingTop: 36 }}>
        <p className="slide-sub" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          Next, epic #2759 <Status>Planned</Status>
        </p>
        <p style={{ marginTop: 24, lineHeight: 1.4 }}>Smart generators for every language, 42 targets, and the changed code fuzzed before merge.</p>
      </div>
    </div>
  </Slide>
);

const BUDGET = 1300; // the width of 100% of the budget
const Cost = ({ y, of, tone = '', verdict, children }: { y: number; of: number; tone?: string; verdict?: ReactNode; children: ReactNode }) => (
  <>
    <At x={0} y={y} size={30}>
      {children}
    </At>
    <i className={`bar ${tone}`} style={{ position: 'absolute', left: 0, top: y + 50, width: BUDGET * of }} />
    <At x={1450} y={y + 56} w={278} align="right">
      {verdict}
    </At>
  </>
);
const Budgets: Page = () => (
  <Slide
    title="Slow code fails the build, like wrong code"
    lead="Every hot path has a ceiling on the work it may do. Go over it, and the change does not merge."
    source={<Layer n={5}>opentide/tests/bench/ (instructions.toml), ADR 0014. KQL, full analysis of its test queries. The two changes are illustrative.</Layer>}
  >
    <Cost y={0} of={1} tone="d3">
      Budget: <b className="num">12,749,756</b> CPU instructions
    </Cost>
    <Cost y={140} of={1.01} verdict={<Status tone="full">Merges</Status>}>
      A change that costs <b>1% more</b>
    </Cost>
    <Cost y={280} of={1.06} tone="foe" verdict={<Status tone="fail">Blocked</Status>}>
      A change that costs <b>6% more</b>
    </Cost>
    <Arrow points={[[BUDGET * 1.03, 20], [BUDGET * 1.03, 412]]} dashed head={false} />
    <At x={BUDGET * 1.03 + 18} y={2} size={30}>
      <b>+3%, the ceiling</b>
    </At>
    <Panel style={{ position: 'absolute', left: 0, right: 0, top: 462, display: 'grid', gridTemplateColumns: '480px 1fr', gap: 56, alignItems: 'center', padding: '40px 48px' }}>
      <span className="slide-sub">Why count instructions, not seconds</span>
      <span style={{ lineHeight: 1.4 }}>
        Two runs of the same code never take the same time. They do the same instructions, so a <b>3% slowdown can't hide</b>.
      </span>
    </Panel>
  </Slide>
);
const Ceilings: Page = () => (
  <Slide title="A ceiling on every cost" source={<Layer n={5}>opentide/tests/bench/ (instructions.toml, budgets.toml, sizes.toml, verus.toml, lsp-cold-start.toml), PR #1805, xtask throughput</Layer>}>
    <Table head={['What is counted', 'Ceiling', 'Checked']} cols={['56%', '24%', '20%']} pad={21} size={32}>
      <tr>
        <td>CPU instructions, 13 languages</td>
        <td>
          <b>± 3%</b>
        </td>
        <td>Every change</td>
      </tr>
      <tr>
        <td>Memory requests, same passes</td>
        <td>
          <b>± 2 calls</b>
        </td>
        <td>Every change</td>
      </tr>
      <tr>
        <td>Proof time, 26 crates</td>
        <td>
          <b>× 2 max</b>
        </td>
        <td>Every change</td>
      </tr>
      <tr>
        <td>Time and peak memory, 20 commands</td>
        <td>
          <b>+10%</b>
        </td>
        <td>Nightly</td>
      </tr>
      <tr>
        <td>Download size, 12 release files</td>
        <td>
          <b>Max bytes</b>
        </td>
        <td>Each release</td>
      </tr>
    </Table>
    <Panel style={{ marginTop: 48, display: 'grid', gridTemplateColumns: '300px 1fr', gap: 56, alignItems: 'center', padding: '32px 48px' }}>
      <span className="num" style={{ fontSize: 128, fontWeight: 620, lineHeight: 1, letterSpacing: '-0.055em' }}>
        24×
      </span>
      <span style={{ lineHeight: 1.4 }}>
        A true story, November 2026: crafted names made one query <b>24× slower</b> to read, a way to freeze an editor. Now 1.02×, and a test that counts the work keeps it
        there.
      </span>
    </Panel>
  </Slide>
);

const RustStep: Page = () => (
  <Slide
    title="Rust was one step change"
    lead="Python to Rust, in 1.0, on the same 1,100-object workspace."
    source={<Layer n={5}>opentide/CHANGELOG.md (1.0.0). Python figures: tests/bench/budgets.toml, the 0.23.0 baseline on CI's runner</Layer>}
  >
    <Rows style={{ ['--row' as string]: '36px' }}>
      <Change what="Check it all" was="Python" now="Rust" before="2.7 s" after="0.43 s" of={15.8} by="6×" />
      <Change what="Memory for that" was="Python" now="Rust" before="190 MiB" after="50 MiB" of={26.3} by="3.8×" />
      <Change what="Write its docs" was="Python" now="Rust" before="11.6 s" after="0.5 s" of={4.3} by="23×" />
    </Rows>
  </Slide>
);
const Release = ({ date, version, rust, children }: { date: string; version: string; rust?: boolean; children: ReactNode }) => (
  <div>
    <div style={{ borderTop: `16px solid var(${rust ? '--data-1' : '--data-3'})`, paddingTop: 14, fontSize: 30, lineHeight: 1.2, letterSpacing: '-0.02em' }}>
      <b>{version}</b>, {date}
    </div>
    <div style={{ marginTop: 16, display: 'grid', gap: 15 }}>{children}</div>
  </div>
);
const Gain = ({ by, what, children }: { by: string; what: string; children: string }) => (
  <div>
    <div className="num" style={{ fontSize: 48, fontWeight: 640, lineHeight: 1, letterSpacing: '-0.045em' }}>
      {by}
    </div>
    <div style={{ marginTop: 6, fontSize: 26, fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.02em' }}>{what}</div>
    <div className="num" style={{ fontSize: 24, lineHeight: 1.3, color: 'var(--mut)' }}>
      {children}
    </div>
  </div>
);
const Faster: Page = () => (
  <Slide
    title="Faster every release, not just once"
    lead="Before Rust and since, nearly every release took time off somewhere."
    gap={36}
    source={<Layer n={5}>opentide/CHANGELOG.md (0.14.0, 0.14.1, 0.18.0, 0.21.0, 1.0.0, 1.2.0)</Layer>}
  >
    <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', marginBottom: 14, columnGap: 24 }}>
      <span className="slide-sub">Python, 9 Sep → 25 Nov</span>
      <span className="slide-sub" style={{ paddingLeft: 14 }}>
        Rust, 25 Nov → 5 Dec
      </span>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', columnGap: 24 }}>
      <Release version="0.14" date="14 Oct">
        <Gain by="68×" what="Docs, exports">
          1,497 objects
        </Gain>
        <Gain by="700×+" what="265-object docs">
          722 s → under 1 s
        </Gain>
      </Release>
      <Release version="0.18" date="27 Oct">
        <Gain by="33×" what="Start-up">
          1 s → 30 ms
        </Gain>
        <Gain by="3–4×" what="Big check">
          8–12 → 2–3 s
        </Gain>
      </Release>
      <Release version="0.21" date="3 Nov">
        <Gain by="69×" what="SPL query">
          9.6 → 0.14 ms
        </Gain>
      </Release>
      <Release version="1.0" date="25 Nov" rust>
        <Gain by="90×" what="A huge YARA rule">
          2.7 s → 0.03 s
        </Gain>
        <Gain by="90×" what="Hover, 30 joins">
          72 → 0.8 s, debug build
        </Gain>
        <Gain by="41×" what="Crafted names">
          2.06 → 0.05 s
        </Gain>
        <Gain by="32×" what="Short KQL query">
          292 → 9 µs
        </Gain>
      </Release>
      <Release version="1.2" date="3 Dec" rust>
        <Gain by="90×" what="SPL, 8k stages">
          9 → 0.1 s
        </Gain>
        <Gain by="84×" what="ES|QL escapes">
          674 → 8 ms
        </Gain>
        <Gain by="1.7×" what="Typing, 5k rules">
          48 → 29 ms
        </Gain>
      </Release>
    </div>
  </Slide>
);

const clock = (hour: number) => 500 + (hour - 1) * 148; // px of an hour
const ROW = 58;
const Hour = ({ at, children }: { at: number; children: string }) => (
  <>
    <i style={{ position: 'absolute', left: clock(at), top: 44, width: 2, height: 8 * ROW + 8, background: 'var(--line)' }} />
    <At x={clock(at) - 60} y={0} w={120} align="center" style={{ color: 'var(--mut)' }}>
      <span className="num">{children}</span>
    </At>
  </>
);
const Job = ({ row, name, from, to, tone = '', children }: { row: number; name: string; from: number; to: number; tone?: string; children: string }) => (
  <>
    <At x={0} y={58 + row * ROW} size={28} style={{ fontWeight: 600, letterSpacing: '-0.02em' }}>
      {name}
    </At>
    <i className={`bar ${tone}`} style={{ position: 'absolute', left: clock(from), top: 56 + row * ROW, width: clock(to) - clock(from), height: 42 }} />
    <At x={clock(to) + 14} y={60 + row * ROW} style={{ background: 'var(--bg)', padding: '0 6px' }}>
      {children}
    </At>
  </>
);
const Nightly: Page = () => (
  <Slide
    title="While the team sleeps, 99 jobs go hunting"
    lead="The checks too slow for every change run every night, on every operating system. By morning their findings are issues, and agents are fixing them."
    source={<Layer n={6}>.github/workflows/nightly.yml (from ci.yml, 01:11 UTC), engine-fuzz.yml, coverage.yml, bench.yml, oracle.yml</Layer>}
    gap={40}
  >
    <Hour at={1}>01:00</Hour>
    <Hour at={3}>03:00</Hour>
    <Hour at={5}>05:00</Hour>
    <Hour at={7}>07:00</Hour>
    <Hour at={9}>09:00</Hour>
    <Job row={0} name="All tests on macOS and Windows" from={1.2} to={1.9}>
      Tests
    </Job>
    <Job row={1} name="Coverage floor of every crate" from={1.2} to={2}>
      Tests and coverage
    </Job>
    <Job row={2} name="Budgets: time, memory, drift" from={1.2} to={1.8}>
      Budgets
    </Job>
    <Job row={3} name="Against the vendors' own parsers" from={1.2} to={2.1}>
      Same answer as the vendor
    </Job>
    <Job row={4} name="10,000 editor sessions replayed" from={1.3} to={2}>
      Language server
    </Job>
    <Job row={5} name="Fuzzing: 20 targets" from={1.3} to={2.6}>
      Fuzzing, 10 min a target
    </Job>
    <Job row={6} name="Mutation testing, 12 machines" from={1.4} to={3.9}>
      Mutation testing
    </Job>
    <Job row={7} name="Findings fixed by agents" from={7} to={9.25} tone="hot">
      {''}
    </Job>
    <At x={clock(7) - 300} y={60 + 7 * ROW} w={280} align="right" style={{ fontWeight: 600 }}>
      All closed by 09:15
    </At>
    <At x={0} y={544} style={{ color: 'var(--mut)' }}>
      Times UTC, approximate. Last night's run, 5 Dec 2026.
    </At>
  </Slide>
);

// ── Layer seven: formal proof ────────────────────────────────────────────────
const DividerProof: Page = () => <Divider title="Layer seven: formal proof" lead="Every input, by math." />;

const Tick = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={17} fill="var(--data-1)" />
    <path d="M-7 0.5 L-2 5.5 L7 -5" fill="none" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const Miss = () => (
  <g transform="translate(576 250)">
    <circle r={26} fill="#fff" stroke="var(--foe)" strokeWidth={5} />
    <path d="M-9 -9 L9 9 M9 -9 L-9 9" stroke="var(--foe)" strokeWidth={5} strokeLinecap="round" />
  </g>
);
const VerusIdea: Page = () => (
  <Slide
    title="Tests check examples. Proofs check every input."
    lead="For the core logic we write a mathematical proof next to the code. A checker called Verus re‑proves it on every change, for every possible input."
    source={<Layer n={7}>opentide/docs/internal/proofs.md, cargo xtask verify, .agents/skills/verus</Layer>}
    gap={44}
  >
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64 }}>
      <div style={{ position: 'relative' }}>
        <p style={{ marginBottom: 20, fontSize: 28 }}>
          <b className="slide-sub">A test suite</b>&ensp;thousands of chosen points
        </p>
        <svg width={832} height={390} viewBox="0 0 832 390" aria-hidden="true" style={{ display: 'block' }}>
          <rect x={2} y={2} width={828} height={386} rx={16} fill="none" stroke="var(--line)" strokeWidth={4} />
          <Tick x={96} y={76} />
          <Tick x={224} y={130} />
          <Tick x={352} y={65} />
          <Tick x={501} y={108} />
          <Tick x={682} y={76} />
          <Tick x={746} y={170} />
          <Tick x={128} y={227} />
          <Tick x={277} y={270} />
          <Tick x={426} y={200} />
          <Tick x={608} y={150} />
          <Tick x={760} y={330} />
          <Tick x={160} y={336} />
          <Tick x={352} y={346} />
          <Tick x={480} y={330} />
          <Miss />
        </svg>
        <At x={616} y={285} size={26} style={{ color: 'var(--foe-text)', fontWeight: 600 }}>
          the bug sits
          <br />
          between them
        </At>
      </div>
      <div style={{ position: 'relative' }}>
        <p style={{ marginBottom: 20, fontSize: 28 }}>
          <b className="slide-sub">A proof</b>&ensp;the whole space, at once
        </p>
        <svg width={832} height={390} viewBox="0 0 832 390" aria-hidden="true" style={{ display: 'block' }}>
          <rect width={832} height={390} rx={16} fill="var(--data-rest)" />
          <Miss />
        </svg>
        <At x={40} y={106} size={30} style={{ fontWeight: 600 }}>
          For every input: result ≤ length
        </At>
        <At x={616} y={285} size={26} style={{ color: 'var(--foe-text)', fontWeight: 600 }}>
          the proof won't
          <br />
          go through
        </At>
      </div>
    </div>
    <p style={{ marginTop: 32, fontSize: 30, lineHeight: 1.4 }}>
      <b>0 runtime cost.</b> Proofs are checked at build time and erased from the program: users get the guarantee, not the overhead.
    </p>
  </Slide>
);

const VerusPromise: Page = () => (
  <Slide
    title="A promise, written next to the code"
    lead="Every log, report and recording opentide writes passes through one function that hides secrets. Its contract says what it must do for every possible input."
    source={<Layer n={7}>opentide/crates/opentide-core/src/mask.rs (scrub, #2632), used by the redactor, opentide share, connectors and recordings</Layer>}
    mainStyle={{ display: 'grid', gridTemplateColumns: '1040px 1fr', gap: 64 }}
  >
    <Code
      lang="rust"
      title="crates/opentide-core/src/mask.rs"
      tag="excerpt, comments added"
      size={26}
      leading={1.68}
      mark="ensures"
      code={`pub fn scrub(text: &[u8], secrets: &[&[u8]], mask: &[u8])
    -> (out: Vec<u8>)
    ensures
        // text that holds no secret comes back unchanged
        !has_occurrence(text@, sv(secrets))
            ==> out@ == text@,
        // no secret is left in what opentide writes
        !made_of_mask(sv(secrets), mask@)
            ==> !has_occurrence(out@, sv(secrets)),
{ … }`}
    />
    <Rows style={{ alignSelf: 'start' }}>
      <Row
        head={
          <>
            <M>ensures</M>
          </>
        }
      >
        What the function guarantees back. Verus must prove it holds for <b>every</b> text and list of secrets.
      </Row>
      <Row head="The old code">Replaced secrets one by one. Two overlapping secrets could leave part of a password in clear.</Row>
      <Row head="Now">A leak like that would make the proof fail, and the build with it.</Row>
    </Rows>
  </Slide>
);

const VerusHow: Page = () => (
  <Slide
    title="How Verus checks a proof"
    lead="This runs on every change in CI, in about three and a half minutes, in parallel with the tests."
    source={<Layer n={7}>.agents/skills/verus, docs/internal/proofs.md, cargo xtask verify</Layer>}
  >
    <Step x={0} y={205} w={340} h={220} name="Code + contract">
      Rust, with what it promises
    </Step>
    <Arrow points={[[340, 315], [430, 315]]} />
    <Step x={430} y={205} w={320} h={220} name="Verus" kind="main">
      turns each promise into logic
    </Step>
    <Arrow points={[[750, 315], [840, 315]]} />
    <Step x={840} y={205} w={320} h={220} name="Z3 solver">
      checks it for every input
    </Step>
    <Arrow points={[[1160, 315], [1224, 315], [1224, 145], [1288, 145]]} />
    <Arrow points={[[1160, 315], [1224, 315], [1224, 485], [1288, 485]]} />
    <Step x={1288} y={40} w={440} name="Proved" kind="main">
      proof erased, normal build
    </Step>
    <Step x={1288} y={380} w={440} name="Not proved" kind="foe">
      build fails on the clause
    </Step>
  </Slide>
);
const VerusWords: Page = () => (
  <Slide
    title="A small real function, and its contract"
    source={<Layer n={7}>opentide/crates/opentide-core/src/mask.rs (matches_here)</Layer>}
    mainStyle={{ display: 'grid', gridTemplateColumns: '1140px 1fr', gap: 64 }}
  >
    <Code
      lang="rust"
      title="crates/opentide-core/src/mask.rs"
      tag="excerpt"
      size={24}
      leading={1.55}
      inset={36}
      code={`/// Whether \`pat\` occurs in \`s\` at \`i\`.
fn matches_here(s: &[u8], pat: &[u8], i: usize) -> (r: bool)
    requires
        i <= s.len(),
    ensures
        r == (pat@.len() <= s@.len() - i
              && s@.subrange(i as int, (i + pat.len()) as int) == pat@),
{
    …
    while k < pat.len()
        invariant
            forall|j: int| 0 <= j < k ==> s@[i as int + j] == pat@[j],
        decreases pat.len() - k,
    { … }
}`}
    />
    <Rows style={{ alignSelf: 'start', ['--row' as string]: '30px' }}>
      <Row head={<M>requires</M>}>what the caller must promise</Row>
      <Row head={<M>ensures</M>}>what the function promises back</Row>
      <Row head={<M>invariant</M>}>true on every turn of the loop</Row>
      <Row head={<M>decreases</M>}>the loop always ends: no hang</Row>
    </Rows>
  </Slide>
);

const Z3 = 'opentide-core/src/duration.rs (elastic_seconds, #2607). Verus: integers as Int plus range facts';
const VerusAsk: Page = () => (
  <Slide
    title="Inside Z3: cases, then arithmetic"
    lead="Verus writes the code and the broken promise as equations."
    source={<Layer n={7}>{Z3}, query simplified</Layer>}
    gap={40}
    mainStyle={{ display: 'grid', gridTemplateColumns: '900px 1fr', gap: 72 }}
  >
    <Code
      lang="smt"
      title="What Verus asks Z3"
      tag="simplified"
      size={24}
      leading={1.42}
      mark="(check-sat)"
      code={`(declare-const seconds Int)
(declare-const x Int)
(declare-const r Result)

; a u128 holds 0 to 2^128 - 1
(assert (<= 0 seconds U128_MAX))

; the code: one if, two paths
(assert (= r (ite (> seconds MAX)
                  (Err TooLong)
                  (Ok seconds))))

; the promise, negated
(assert (= r (Ok x)))
(assert (> x MAX))
(check-sat)`}
    />
    <Rows style={{ alignSelf: 'start', ['--row' as string]: '21px' }}>
      <Row head="A fact from the type">a u128 holds zero to two to the 128 minus one</Row>
      <Row head="The code, written as an equation">
        <M>r</M> is <M>Err</M> if seconds is above <M>MAX</M>, otherwise <M>Ok</M> of seconds
      </Row>
      <Row head="The promise, turned around">
        <M>r</M> is <M>Ok</M> of <M>x</M>, and <M>x</M> is above <M>MAX</M>
      </Row>
      <Row head="Then one command">Can all of these be true at once?</Row>
    </Rows>
  </Slide>
);

const Given = ({ from, children }: { from: string; children: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr', alignItems: 'baseline', padding: '13px 0', borderBottom: '2px solid var(--line)', fontSize: 28, lineHeight: 1.3 }}>
    <span className="mut">{from}</span>
    <M>{children}</M>
  </div>
);
const Case = ({ x, name, code, promise, why, children }: { x: number; name: string; code: string; promise: string; why: string; children: ReactNode }) => (
  <div style={{ position: 'absolute', left: x, top: 150, width: 816 }}>
    <div className="node" style={{ height: 76, padding: '0 32px', fontSize: 34 }}>
      {name}
    </div>
    <div style={{ marginTop: 10 }}>
      <Given from="The code">{code}</Given>
      <Given from="The promise">{promise}</Given>
    </div>
    <div style={{ position: 'relative', height: 178 }}>{children}</div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 24, fontSize: 28 }}>
      <Status tone="full">Case closed</Status>
      {why}
    </div>
  </div>
);
const VerusCases: Page = () => (
  <Slide
    title="Every case closed: “unsat”. No input breaks the promise."
    lead="Z3 splits the equations into cases and tries to close each one."
    source={<Layer n={7}>{Z3}</Layer>}
    gap={32}
  >
    <Node x={414} y={0} w={900} h={84} kind="main" style={{ alignItems: 'center', padding: 0 }}>
      <span>
        <M>check-sat</M>: can every assert hold at once?
      </span>
    </Node>
    <Arrow points={[[864, 84], [864, 116], [408, 116], [408, 150]]} />
    <Arrow points={[[864, 84], [864, 116], [1320, 116], [1320, 150]]} />
    <Case x={0} name="Case 1: seconds > MAX" code="r = Err(TooLong)" promise="r = Ok(x)" why="Data types: Err is never Ok">
      <At x={0} y={48} w={816} align="center" size={72} style={{ lineHeight: 1 }}>
        <span className="mono" style={{ fontWeight: 600 }}>
          Err ≠ Ok
        </span>
      </At>
    </Case>
    <Case x={912} name="Case 2: seconds ≤ MAX" code="r = Ok(seconds), so x = seconds" promise="x > MAX" why="Arithmetic: no x is in both">
      <svg width={816} height={178} viewBox="0 0 816 178" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0 }}>
        <rect x={0} y={62} width={400} height={36} rx={8} fill="var(--data-1)" />
        <rect x={416} y={62} width={400} height={36} rx={8} fill="var(--data-3)" />
        <path d="M0 116 H816 M408 106 V126" stroke="var(--ink)" strokeWidth={3} />
      </svg>
      <At x={0} y={20}>
        <M>x ≤ MAX</M>
      </At>
      <At x={616} y={20} w={200} align="right">
        <M>x {'>'} MAX</M>
      </At>
      <At x={308} y={126} w={200} align="center">
        <M>MAX</M>
      </At>
    </Case>
  </Slide>
);
const VerusBreak: Page = () => (
  <Slide title="Drop the if: one case, and the ranges overlap" tag="Illustrative" source={<Layer n={7}>{Z3}</Layer>}>
    <svg width={1728} height={360} viewBox="0 0 1728 360" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0 }}>
      <rect x={400} y={2} width={1100} height={288} rx={8} fill="none" stroke="var(--foe)" strokeWidth={4} strokeDasharray="12 10" />
      <rect x={400} y={62} width={1328} height={64} rx={8} fill="var(--data-3)" />
      <rect x={0} y={150} width={1500} height={64} rx={8} fill="var(--data-1)" />
      <path d="M0 290 H1728 M400 276 V304 M1500 276 V304" stroke="var(--ink)" strokeWidth={4} />
      <circle cx={416} cy={290} r={13} fill="var(--foe)" />
    </svg>
    <At x={424} y={74} size={28}>
      <M>seconds {'>'} MAX</M>
    </At>
    <At x={24} y={162} size={28} style={{ color: 'var(--on)' }}>
      <M>seconds ≤ U128_MAX</M>
    </At>
    <At x={440} y={234} size={28} style={{ color: 'var(--foe-text)' }}>
      <M>MAX + 1</M>
    </At>
    <At x={300} y={312} w={200} align="center" size={28}>
      <M>MAX</M>
    </At>
    <At x={1400} y={312} w={200} align="center" size={28}>
      <M>U128_MAX</M>
    </At>
    <Rows style={{ position: 'absolute', left: 0, right: 0, top: 404, ['--row' as string]: '21px' }}>
      <Row beside="520px 1fr" head="Z3 answers “sat”, with values">
        <M style={{ fontSize: 30, color: 'var(--ink)' }}>seconds = MAX + 1</M>
      </Row>
      <Row beside="520px 1fr" head="Counter-example">
        <M style={{ fontSize: 44, fontWeight: 700, color: 'var(--foe-text)' }}>"9223372036854775808s"</M>
      </Row>
      <Row beside="520px 1fr" head="Verus">
        <span style={{ fontSize: 32, color: 'var(--ink)' }}>Postcondition not satisfied, build fails</span>
      </Row>
    </Rows>
  </Slide>
);

const VerusResults: Page = () => (
  <Slide
    title="57 real bugs, found by proving the code"
    lead={
      <>
        Two days, 26 crates, 97 proved areas. <b style={{ color: 'var(--ink)' }}>42 of the 57</b> surfaced only because a proof refused to go through. Every one is fixed, with a
        test.
      </>
    }
    source={<Layer n={7}>Verus sprint, epics #2587 and #2710 (4–5 Dec 2026), docs/internal/proofs.md</Layer>}
  >
    <div style={{ display: 'grid', gap: 34 }}>
      <Beam name="Silent wrong answers" note="a wrong result, and no error" width={1085} value="35" />
      <Beam name="Hangs and slowdowns" width={403} value="13" />
      <Beam name="Secrets and tenants" width={186} value="6" />
      <Beam name="Crashes" width={93} value="3" />
    </div>
  </Slide>
);
const Gone = ({ children }: { children: ReactNode }) => <div style={{ fontSize: 60, fontWeight: 600, lineHeight: 1.14, letterSpacing: '-0.045em' }}>{children}</div>;
const VerusImpossible: Page = () => (
  <Slide title="Three examples that are now proved impossible" source={<Layer n={7}>Verus sprint, epics #2587 and #2710 (4–5 Dec 2026), docs/internal/proofs.md</Layer>}>
    <Rows style={{ ['--row' as string]: '76px' }}>
      <Gone>A failed run could report success to your pipeline.</Gone>
      <Gone>
        A rule named <M>..</M> could aim an API call at another tenant's path.
      </Gone>
      <Gone>Overlapping secrets could leave part of a password in a log.</Gone>
    </Rows>
  </Slide>
);

// ── The agent writes, the layers decide ──────────────────────────────────────
const Agents: Page = () => (
  <Slide
    title="The agent writes. The layers decide."
    lead="Agents open most of our changes. No agent can merge past a red check, and no agent may weaken one."
    source="opentide/.agents/skills/orchestration, steward, review-checklist"
  >
    <Step x={0} y={130} w={320} h={260} kind="now" name="Builder agent">
      writes the change and its tests
    </Step>
    <Arrow points={[[320, 260], [390, 260]]} />
    <Step x={390} y={130} w={430} h={260} name="Skeptic agent">
      a second agent that did not write it tries to break it
    </Step>
    <Arrow points={[[820, 260], [890, 260]]} />
    <Panel style={{ position: 'absolute', left: 890, top: 16, width: 470, height: 488, padding: '36px 36px 0' }}>
      <p className="slide-label" style={{ marginBottom: 20, fontSize: 30 }}>
        Gates on every pull request
      </p>
      <Rows style={{ fontSize: 28, ['--row' as string]: '21px', lineHeight: 1.3 }}>
        <div>Safe Rust, strict lints</div>
        <div>Tests, coverage, saved crashes</div>
        <div>Speed and memory budgets</div>
        <div>Proofs re-checked</div>
      </Rows>
    </Panel>
    <Arrow points={[[1360, 260], [1440, 260]]} />
    <Step x={1440} y={130} w={288} h={260} kind="main" name="Merge">
      a person owns every release
    </Step>
    <p style={{ position: 'absolute', left: 0, top: 548, fontSize: 28, lineHeight: 1.4, color: 'var(--mut)' }}>
      Mutation testing and fuzzing run at night; what they find comes back as an issue.
    </p>
  </Slide>
);
const HouseRule: Page = () => (
  <Slide
    title="“Never weaken, skip or xfail a test, or loosen a gate.”"
    lead="House rule R-5"
    source="opentide/.agents/skills/orchestration, steward, review-checklist, epic #790 (Unified Core)"
    gap={64}
  >
    <Rows style={{ ['--row' as string]: '84px' }}>
      <Big value="197">
        <b>changes merged in 6 days</b>
        <br />
        <span className="mut">the move to one Rust core</span>
      </Big>
      <Big value="136">
        <b>problems raised by skeptic agents</b>
        <br />
        <span className="mut">126 fixed before merge</span>
      </Big>
    </Rows>
  </Slide>
);

const Tile = ({ value, label, layer }: { value: string; label: string; layer: string }) => (
  <Stat value={value} label={label} note={layer} size={124} style={{ borderTop: '3px solid var(--ink)', paddingTop: 36, height: 340 }} />
);
const Numbers: Page = () => (
  <Slide title="Seven layers, by the numbers" source="opentide repository, 5 Dec 2026, CHANGELOG.md, nightly run 47460346599, Verus epics #2587, #2710">
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', columnGap: 48, rowGap: 32 }}>
      <Tile value="0" label="lines of unsafe code" layer="Safe Rust" />
      <Tile value="7,808" label="automated tests on every change" layer="Tests and coverage" />
      <Tile value="1,047" label="test blind spots found and closed" layer="Mutation testing" />
      <Tile value="20" label="fuzz targets, every night" layer="Fuzzing" />
      <Tile value="± 3%" label="CPU instructions allowed per change" layer="Budgets" />
      <Tile value="99" label="heavy jobs, every night" layer="Nightly heavy checks" />
      <Tile value="2,047" label="proved guarantees in the code" layer="Formal proof" />
      <Tile value="57" label="real bugs found by proving" layer="Formal proof" />
    </div>
  </Slide>
);

const End: Page = () => <Close title="Agents write the code. The build keeps it right." links={['opentide.org', 'github.com/opentidehq/opentide']} />;

export const meta: SlideMeta = {
  title: 'opentide — fast by agents, bulletproof by construction',
  createdAt: '2026-12-05T15:49:12.679Z',
  theme: 'opentide',
};

export const notes: (string | undefined)[] = [
  // Opening
  `Agents now write most of our code. People ask the obvious question: if a machine writes it that fast, how do you know it's right?
This talk is the answer, and the answer is in the title: bulletproof by construction. Not because we are careful, and not because anyone reviews every line, but because the build and the development system will not let a wrong change through. Seven layers, stacked so that each catches what the one before it missed, and the numbers that show it works.`,
  // Speed
  `Start with the pace. In November we merged 1,269 changes, about 42 a day. In the summer it was ten a month.
That's 55 releases since 9 September, and 1.0 shipped on 25 November.
Speed is the easy part. Anyone can merge fast. The work is staying right at this pace.`,
  // Growth
  `This is the chart that matters. The blue bars are the size of the codebase: 92 thousand lines in September, 731 thousand today, eight times more.
The red bars are bugs reported per ten thousand lines each month: 8.7 in September, 1.4 in October, 1.0 in November. Nine times lower.
More code usually means more bugs. Here the rate falls while the code grows. And when a bug is reported, the median time to a fix is about eight hours.
The last red bar is December so far: 17 bug reports in five days, 0.23 per ten thousand lines. It is only five days, so read it as a direction, not a result; most of those 17 were found by our own proof work on the 4th, not by users.
(Method, if asked: lines of Rust and Python in git, excluding vendored and generated code; issues labelled bug opened each month, December counted the same way from the 1st to the 5th.)`,
  // Seven
  `How we do it. Picture every change falling through seven layers, like water through stacked sieves. The red dots are bugs, each resting on the layer that stopped it. Each layer is designed to catch a different kind of mistake, and each catches what the one above it missed.
Safe Rust stops whole families of bugs at compile time. Tests run every line. Mutation testing checks that the tests actually test. Fuzzing throws garbage at the code. Budgets stop code that got slower or heavier. The nightly runs the slow, heavy checks. And formal proof covers every possible input of the core logic.
One layer at a time.`,
  // DividerRust
  `Layer one is the language.`,
  // RustRules
  `Why is Rust so much sturdier? Because its designers made a series of decisions that turn whole families of mistakes into compile errors.
Ownership: every value has exactly one owner and is freed exactly once, without a garbage collector. Borrowing: many readers or one writer, never both, and that rule is checked across threads, so data races don't compile.
There is no null: a value that might be missing is an Option, and the code must say what happens when it's empty. Errors are values, not exceptions flying past you.`,
  // RustBuild
  `A match must handle every case. Data is immutable unless the code says otherwise. And behaviour is composed from traits instead of inherited down a class tree.
Each of these is a review comment the compiler makes on every line, every time. And all seven are checked when the code is built, so they cost nothing when it runs.`,
  // Compiler
  `Here's what that looks like. These are real errors from the Rust compiler we pin, on three classic bugs.
First: we ask for the owner of a host, which might not exist, and use it anyway. In many languages that's a crash at three in the morning. Here it doesn't build.`,
  // Threads
  `Second: two threads add to the same list at once. That's a data race, the hardest kind of bug to reproduce. Rust refuses it.`,
  // Unhandled
  `Third: a new rule status, Deprecated, that one function forgot. The compiler names the missing case.
And for agents this is gold: an exact message, a line number, often the fix, seconds after the mistake.`,
  // DataObjects
  `The second half of soundness is how we structure the code. We call it Data-Oriented Programming: design the data first, keep it plain and separate from the code, never change it in place, and lay it out the way it is read.
Here's a real example. Every rule file opentide reads becomes a tree. This one has seven nodes: a name, and two tags.
This is the object way, which is how opentide held trees until a design decision last week. Every node is its own object somewhere in memory, and each one points to its children. To read the tree, you follow pointers around. To change it, you change the objects in place.`,
  // DataArena
  `And this is the data way, today. The same seven nodes are seven plain records, side by side in one buffer. A record doesn't point anywhere: the map says "my children are entries zero to three" in a second buffer of ids, and all the text sits back to back in a third. Three buffers per file, built once, never changed: a changed tree is a new tree.`,
  // DataNumbers
  `It pays off in numbers, measured on 1,100 rule files: from 155,747 memory allocations to about 3,300, from 18 to 11 megabytes, and a large file loads in under half a second instead of 0.7.
And because it is plain data, Verus can prove things about it: every child's id is lower than its parent's, so a tree can never loop, and every range stays in bounds.`,
  // SafeRust
  `And a bonus from the same choice of language. Microsoft and Google both found that about seventy percent of their serious security bugs are memory errors.
Rust's compiler refuses to build code with those errors, as long as you stay in its safe subset. We forbid the escape hatch, the unsafe keyword, in every crate, and the build enforces it.
We're in good company: the NSA and CISA urge memory-safe languages, and Android, Windows, Linux, AWS and Cloudflare already ship Rust in some of their most sensitive code.`,
  // Move
  `In November we moved the whole product from Python to one Rust core. 17 days, done largely by agents.
202 thousand lines of Python deleted in one change. The dashed line is that change, on 13 November.`,
  // Migration
  `The way we did it: old and new ran side by side on 1,660 recorded behaviour cases, and every difference had to be explained. Many of those differences were bugs in the old Python.
The result: 255 bug fixes shipped in 1.0.0, according to the changelog. The test count went from 778 to almost 4,000 during the move, and it's over 7,000 now.`,
  // DividerChecks
  `Now the five layers that run on every change and every night: tests and coverage, mutation testing, fuzzing, budgets and the nightly heavy checks.`,
  // Coverage
  `Layer two: tests. Over seven thousand automated tests run on every change, plus nearly two thousand snapshots that compare output exactly.
We aim for 95 percent and more of lines covered. Every part of the code has a floor, 90 percent for the core, and a change that drops below it cannot merge. The floors only ever go up.
But coverage has a blind spot, which is the next layer.`,
  // MutationIdea
  `Coverage tells you a line ran. It doesn't tell you anything checked the result.
So we test the tests. A tool plants small bugs on purpose: flips a greater-than, deletes a line. Then it runs the whole suite. If a test fails, good. If everything still passes, we have a blind spot.`,
  // MutationFirst
  `True story: on the first run, one planted bug deleted the entire function that hides secrets in shared output, and every command-line test still passed. The first run found 901 blind spots; we wrote 712 new tests and the rest were proven harmless. Scores went from about 81 percent to between 94 and 100.`,
  // MutationDiffs
  `Here is what a planted bug actually looks like. Three real ones from last night, in code merged the day before.
First: one word. A command ends at a pipe or at the end of the query; the mutant says "and". Second: one character. Delete an exclamation mark, and the check that guards our proof gate is turned inside out. Third: the whole function that runs our proofs, seventy lines, replaced by "yes, everything is proved".
Each of them built, and every existing test passed. That is a blind spot. By 08:51 an agent had added the tests that catch all three.`,
  // MutationNight
  `This is last night. Every square is one planted bug, 1,709 of them, generated from the previous 24 hours of changes.
Blue: caught. Red: missed. 86.6 percent caught. Below them, what the compiler rejected and what the night did not reach in time.`,
  // MorningAfter
  `The missed ones became 146 new blind spots in 10 issues. Eight agents worked on them in parallel, and all ten issues were closed by 9:15 in the morning.`,
  // Fuzzing
  `Layer four: fuzzing. A fuzzer feeds the parsers absurd, broken and hostile input, looking for a crash or a hang before an attacker finds one.
The trick is smart input. Purely random junk is thrown out at the first character, so it never tests anything deep. Each line here keeps the shape of a real query, a real table, a real pipe, a real operator, so the parser takes it seriously. The outlined parts are what the fuzzer bends: nesting twenty levels deep, null bytes, letters that only look like "Admin" (two of them are Cyrillic), a number too big for any type, brackets that never close, a path that climbs out of the folder.`,
  // FuzzRace
  `Does it matter? We put a known crash back in and let both hunt. Blind random input missed it after 1.9 million tries. A 60-line prototype that writes realistic queries found it in four seconds.
Today 20 targets are fuzzed for ten minutes each, every night, and every crash ever found is replayed by the normal tests on every change. The plan, epic 2759, adds smart generators for every language, 42 targets, and fuzzing of the changed code before merge.`,
  // Budgets
  `Layer five: budgets. Slow code is a defect too, so we treat it like one. Every hot path has a budget: how much work it may do.
We count work the way an accountant counts money. Not in seconds, which change from one run to the next, but in exact CPU instructions and calls for memory, which don't. The same code does exactly the same work, so a 3 percent slowdown cannot hide in the noise.`,
  // Ceilings
  `On every change: instructions within 3 percent for each of 13 languages, memory calls within two, and the time each proof takes. Every night: the time and peak memory of 20 commands, the editor's start-up, and slow creep. At each release: the download size of every file.
True story: names crafted to collide made one query take 24 times longer to read, a way to freeze someone's editor. Fixed to 1.02 times, and a test that counts the work keeps it fixed.`,
  // RustStep
  `Budgets stop us getting slower. This is what happened at the same time: we kept getting faster.
This is the same workspace of 1,100 objects, the old Python against the Rust core: the whole check six times faster in a quarter of the memory, the documentation twenty-three times faster.`,
  // Faster
  `This is the changelog as a timeline, left to right from October to December. Big gains came before Rust, in Python: documents and exports 68 times faster, start-up from a second to 30 milliseconds, the query checker 69 times faster per query.
Then Rust, on 25 November, and every language checked faster again: a huge YARA rule ninety times, a crafted query that used to freeze an editor, forty times. And it hasn't stopped. The 1.2 release, two days ago, took more off: odd queries ninety times faster, and typing in a 5,000-rule workspace 40 percent snappier. The point is the row of dates: this happens at every release.
(If asked: Python figures are the 0.23.0 baseline measured on CI's runner; Rust figures are from the 1.0.0 and 1.2.0 changelog entries. The nested-join hover figure was measured in a debug build.)`,
  // Nightly
  `Layer six is the nightly. The checks too slow to run on every change run every night: 99 jobs.
Every test on macOS and Windows, the coverage floors, the time and memory budgets, comparisons against the vendors' own parsers, ten thousand replayed editor sessions, ten minutes of fuzzing on each of the 20 targets, and mutation testing on twelve machines. Most of the layers you've seen come back here, at full strength.
By morning, findings are issues, and agents are fixing them before the team has had coffee.`,
  // DividerProof
  `Layer seven is the strongest.`,
  // VerusIdea
  `Tests check examples, chosen points. A bug can sit between them.
A proof checks every input at once. For the core logic, the code that computes positions, limits, routing and redaction, we write a mathematical proof next to the code, and a checker called Verus re-proves it on every change.
If even one input breaks the rule, the proof won't go through. And proofs cost nothing at run time: they are erased from the program.`,
  // VerusPromise
  `This is what a proof looks like in practice. Everything opentide writes, logs, reports, recordings, passes through one function that hides secrets.
Next to the code is its contract. The ensures clause is the promise: text with no secret comes back unchanged, and no secret is left in what we write. Verus must prove that for every possible text and every list of secrets, of any length.
The old code replaced secrets one at a time, and two overlapping secrets could leave part of a password in clear. With the proof in place, that bug can't come back: the build would fail.`,
  // VerusHow
  `How does the checking work? We write ordinary Rust plus its contract. Verus turns each promise into logic formulas, and Z3, a solver from Microsoft Research, checks them for all inputs at once. If everything is proved, the proof code is erased and we get a normal Rust build. If not, the build fails and points at the clause that doesn't hold.
This runs on every change in CI, in about three and a half minutes, in parallel with the tests.`,
  // VerusWords
  `This is a small real function from the same file. Requires: what the caller must promise. Ensures: what the function promises back. Invariant: something true on every turn of the loop. Decreases: a quantity that shrinks every turn, which proves the loop ends. That last one is how the proofs found thirteen hangs.`,
  // VerusAsk
  `What does Z3 actually compute? On the left is the question Verus sends it, simplified. Three unknowns: seconds, x and the result r. A fact from the type: a u128 holds zero to two to the 128 minus one. The code, written as an equation: r is Err if seconds is above MAX, otherwise Ok of seconds. And the promise, turned around: r is Ok of x, and x is above MAX. Then one command: check-sat. Can all of these be true at once?`,
  // VerusCases
  `Z3 doesn't try inputs. The "if" gives it two cases, and it checks each with a specialised solver, called a theory.
Case one, seconds above MAX: the code says r is Err, the question says r is Ok. Err is never Ok. That case is closed by the theory of data types.
Case two, seconds at most MAX: r is Ok of seconds, so x equals seconds. Now look at the number line: x at most MAX, and x above MAX. Two ranges that don't overlap. Closed by arithmetic.
Every case closed: Z3 answers "unsat". No input can break the promise.`,
  // VerusBreak
  `Now delete the if. There's one case, and the ranges overlap: anything above MAX and below the u128 limit. Z3 answers "sat" and hands back values from the overlap, MAX plus one. That's the counter-example, a duration of 9,223,372,036,854,775,808 seconds, and Verus fails the build.`,
  // VerusResults
  `In two days of agent-driven work, 4 and 5 December, we proved 97 areas across 26 crates.
That work found 57 real bugs. 42 of them were found only because a proof refused to go through. Most were silent wrong answers: a wrong result and no error, the worst kind.`,
  // VerusImpossible
  `Three examples that are now proved impossible: a failed run reporting success; a rule id of dot-dot aiming an API call at another tenant's path; and overlapping secrets leaving part of a password in a log.`,
  // Agents
  `Where do agents fit? A builder agent writes the change and its tests. A second, skeptic agent that didn't write it tries to break it. Then the gates every pull request must pass: safe Rust and the lints, the tests with their coverage floors and every saved crash, the speed and memory budgets, and the proofs. Mutation testing and fuzzing are too slow for that; they run at night, and what they find comes back as an issue for the next agent. A person owns every release.`,
  // HouseRule
  `During the move to Rust, skeptic agents raised 136 problems, and 126 were fixed before merge.
And one rule no agent may break: never weaken, skip or loosen a test or a gate. The layers only get tighter.`,
  // Numbers
  `The whole story on one page.
Zero lines of unsafe code. Over 7,800 automated tests. More than a thousand test blind spots found and closed. Twenty parsers and surfaces fuzzed every night. A budget that allows a change to cost at most 3 percent more CPU instructions. 99 nightly jobs. Over two thousand guarantees proved for every input. 57 real bugs found by proving.`,
  // End
  `Agents write the code. The build keeps it right: seven layers that a change has to pass, whoever wrote it.
That's what we mean by correct by construction, and it's how we grow fast and get more reliable at the same time. On screen, the threats from the first slide are caught. Thank you.`,
];

export default [
  Opening,
  Speed,
  Growth,
  Seven,
  DividerRust,
  RustRules,
  RustBuild,
  Compiler,
  Threads,
  Unhandled,
  DataObjects,
  DataArena,
  DataNumbers,
  SafeRust,
  Move,
  Migration,
  DividerChecks,
  Coverage,
  MutationIdea,
  MutationFirst,
  MutationDiffs,
  MutationNight,
  MorningAfter,
  Fuzzing,
  FuzzRace,
  Budgets,
  Ceilings,
  RustStep,
  Faster,
  Nightly,
  DividerProof,
  VerusIdea,
  VerusPromise,
  VerusHow,
  VerusWords,
  VerusAsk,
  VerusCases,
  VerusBreak,
  VerusResults,
  VerusImpossible,
  Agents,
  HouseRule,
  Numbers,
  End,
] satisfies Page[];
