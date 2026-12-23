import { type DesignSystem, type Page, type SlideMeta, useIsActivePage } from '@open-slide/core';
import { type CSSProperties, type ReactNode, useLayoutEffect, useState } from 'react';
import { Arrow, At, Close, Code, Cover, Divider, M, Node, Rows, Slide, Status, Table } from '../../kit';

// How opentide reads a detection query: tokens, a syntax tree, then analyzers. For a mixed, mostly
// non-engineering audience. Its look is the slide kit in kit/; the rules are in themes/opentide.md.
// Facts: opentidehq/opentide, branch integration/unified-core (the merged Cargo workspace under
// crates/, ADR 0004; pure-Rust parsing, ADR 0012 and epic #1219). Tree and error texts are real KQL
// parser output from there. Pages that answer the pointer have a still state that reads on its own.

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

// ── The sample query, its tokens and its tree ────────────────────────────────
// Token and node kinds are those of crates/opentide-kql's lexer and parser; captures are from
// highlights/spec.toml.
const QUERY = 'DeviceProcessEvents\n| where FileName =~ "lsass.exe"\n| project Timestamp, DeviceName';

type Cap = 'type' | 'operator.pipe' | 'keyword' | 'variable' | 'operator' | 'string' | 'punctuation.delimiter';
const CAP: Record<Cap, { paint: string; say: string }> = {
  type: { paint: 'xt', say: 'A table: where the rows come from.' },
  'operator.pipe': { paint: 'xp', say: 'A pipe: hand the rows to the next step.' },
  keyword: { paint: 'xk', say: 'An instruction KQL knows: filter, keep columns.' },
  variable: { paint: 'xc', say: 'A column name. Whether it exists is checked later.' },
  operator: { paint: 'xo', say: 'A comparison: equal, ignoring case.' },
  string: { paint: 'xs', say: 'A literal value, kept exactly as written.' },
  'punctuation.delimiter': { paint: '', say: 'A separator between two items.' },
};

type Tok = { text: string; start: number; end: number; kind: string; cap: Cap };
const TOKENS: Tok[] = [...QUERY.matchAll(/"[^"]*"|=~|\||,|\w+/g)].map(({ 0: text, index: start }) => {
  const [kind, cap]: [string, Cap] = text.startsWith('"')
    ? ['STRING', 'string']
    : text === '|'
      ? ['PIPE', 'operator.pipe']
      : text === '=~'
        ? ['CMP_OP', 'operator']
        : text === ','
          ? ['COMMA', 'punctuation.delimiter']
          : text === 'where' || text === 'project'
            ? [`${text.toUpperCase()}_KW`, 'keyword']
            : ['IDENT', start === 0 ? 'type' : 'variable'];
  return { text, start, end: start + text.length, kind, cap };
});

const LIT = 'rgba(255, 204, 0, 0.3)';

/** The query with its colours, character for character. `span` lights the bytes it covers. */
const Query = ({ span, onHover }: { span?: [number, number]; onHover?: (token: number | null) => void }) => {
  const lit = (start: number, end: number): CSSProperties => ({
    background: span && start >= span[0] && end <= span[1] ? LIT : 'transparent',
    transition: 'background 0.2s',
    padding: '0.12em 0',
  });
  return TOKENS.flatMap((token, i) => {
    const from = i ? TOKENS[i - 1].end : 0;
    return [
      <span key={`gap-${token.start}`} style={lit(from, token.start)}>
        {QUERY.slice(from, token.start)}
      </span>,
      <span
        key={token.start}
        className={CAP[token.cap].paint}
        style={{ ...lit(token.start, token.end), cursor: onHover && 'pointer' }}
        onMouseEnter={() => onHover?.(i)}
        onMouseLeave={() => onHover?.(null)}
      >
        {token.text}
      </span>,
    ];
  });
};

/** The kit's black surface, for code whose parts answer the pointer. */
const Screen = ({ title, tag, size, leading = 1.6, style, children }: { title?: string; tag?: string; size: number; leading?: number; style?: CSSProperties; children: ReactNode }) => (
  <figure className="code" style={style}>
    {title && (
      <figcaption>
        <span>{title}</span>
        <span>{tag}</span>
      </figcaption>
    )}
    <pre style={{ fontSize: size, lineHeight: leading }}>
      <code>{children}</code>
    </pre>
  </figure>
);

/** A numbered line of a file in an editor. */
const Line = ({ n, on, children }: { n: number; on?: boolean; children: ReactNode }) => (
  <span style={{ display: 'block', margin: '0 -40px', padding: '0 40px', background: on ? 'var(--code2)' : undefined }}>
    <span className="t-dim" style={{ display: 'inline-block', width: '2.2ch' }}>
      {n}
    </span>
    {children}
  </span>
);
const Key = ({ children }: { children: string }) => (
  <>
    <span className="xy">{children}</span>:
  </>
);

/** What an editor opens over the code: black, flat, a thin line around it. */
const Popup = ({ style, children }: { style?: CSSProperties; children: ReactNode }) => (
  <div
    className="mono"
    style={{ position: 'absolute', borderRadius: 'var(--k)', border: '2px solid var(--code-line)', background: 'var(--code)', color: 'var(--code-ink)', padding: '24px 32px', fontSize: 26, lineHeight: 1.6, whiteSpace: 'nowrap', ...style }}
  >
    {children}
  </div>
);

type TreeNode = { kind: string; depth: number; span: [number, number]; leaf?: string; say?: string; bad?: boolean };
const over = (first: number, last = first): [number, number] => [TOKENS[first].start, TOKENS[last].end];
const TREE: TreeNode[] = [
  { kind: 'SOURCE_FILE', depth: 0, span: over(0, 10), say: 'The whole file: every byte, spaces and line breaks included.' },
  { kind: 'QUERY', depth: 1, span: over(0, 10), say: 'One query, as opposed to a let statement or a control command.' },
  { kind: 'TABULAR_EXPRESSION', depth: 2, span: over(0, 10), say: 'A source of rows, then a chain of steps joined by pipes.' },
  { kind: 'TABULAR_SOURCE', depth: 3, span: over(0), say: 'Where the rows come from.' },
  { kind: 'TABLE_REF', depth: 4, span: over(0), leaf: 'DeviceProcessEvents', say: 'Named as a table, so the catalog can check it.' },
  { kind: 'WHERE_OPERATOR', depth: 3, span: over(2, 5), say: 'Step one, a filter: keep only the rows that match.' },
  { kind: 'COMPARISON_EXPR', depth: 4, span: over(3, 5), say: 'Left side, operator, right side.' },
  { kind: 'NAME_REF', depth: 5, span: over(3), leaf: 'FileName', say: 'A column read by the filter.' },
  { kind: 'LITERAL', depth: 5, span: over(5), leaf: '"lsass.exe"', say: 'The value it is compared with.' },
  { kind: 'PROJECT_OPERATOR', depth: 3, span: over(7, 10), say: 'Step two: keep only these columns.' },
  { kind: 'NAME_REF', depth: 4, span: over(8), leaf: 'Timestamp', say: 'A column the result keeps.' },
  { kind: 'NAME_REF', depth: 4, span: over(10), leaf: 'DeviceName', say: 'A column the result keeps.' },
];

/** The rows of a tree, each joined to its parent. */
const Tree = ({ nodes, row, indent = 52, selected, onHover }: { nodes: TreeNode[]; row: number; indent?: number; selected?: number; onHover?: (node: number | null) => void }) => {
  const box = row - 10;
  return (
    <div style={{ position: 'relative', height: nodes.length * row - 10 }}>
      <svg className="arrow" aria-hidden="true">
        {nodes.map((node, i) => {
          const parent = nodes.slice(0, i).reduce((found, other, at) => (other.depth < node.depth ? at : found), -1);
          if (parent < 0) return null;
          const x = nodes[parent].depth * indent + 24;
          return (
            <path
              key={`${node.kind}-${node.span[0]}`}
              d={`M${x} ${parent * row + box} V${i * row + box / 2} H${node.depth * indent}`}
              fill="none"
              stroke={node.bad ? 'var(--foe)' : 'var(--data-3)'}
              strokeWidth={3}
            />
          );
        })}
      </svg>
      {nodes.map((node, i) => (
        <Node
          key={`${node.kind}-${node.span[0]}`}
          x={node.depth * indent}
          y={i * row}
          w={0}
          h={box}
          kind={node.bad ? 'foe' : i === selected ? 'now' : undefined}
          style={{ width: 'max-content', padding: 0, borderRadius: 'var(--k)' }}
        >
          <span
            className="mono"
            onMouseEnter={() => onHover?.(i)}
            onMouseLeave={() => onHover?.(null)}
            style={{ display: 'flex', alignItems: 'center', gap: 18, height: '100%', padding: '0 20px', fontSize: 24, fontWeight: 500, whiteSpace: 'nowrap', cursor: onHover && 'pointer' }}
          >
            <span style={{ color: node.bad ? 'var(--foe-text)' : undefined }}>{node.kind}</span>
            {node.leaf && <b style={{ fontWeight: 700 }}>{node.leaf}</b>}
            <span style={{ color: i === selected ? 'inherit' : 'var(--mut)', fontWeight: 400 }}>
              {node.span[0]}..{node.span[1]}
            </span>
          </span>
        </Node>
      ))}
    </div>
  );
};

// ── Opening ──────────────────────────────────────────────────────────────────
const Opening: Page = () => (
  <Cover
    title={
      <>
        How opentide <span className="sun-t">reads</span> a query
      </>
    }
    lead="Inside the language server: a Rust engine that cuts every detection query into tokens, builds a syntax tree, and runs analyzers on it while you type."
    meta="Deep dive: language server, unified core, Rust"
  />
);

// The filter types itself once when the page opens. Everywhere a page must be still (thumbnails, PDF,
// screenshots, reduced motion) it is already typed.
const TYPED = '| where FileNam =~ "lsass.exe"';
const TYPO = TYPED.indexOf('FileNam');
const useTyping = (length: number) => {
  const active = useIsActivePage();
  const [typed, setTyped] = useState(length);
  useLayoutEffect(() => {
    if (!active || navigator.webdriver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let count = 0;
    setTyped(0);
    const timer = setInterval(() => {
      count += 1;
      setTyped(count);
      if (count >= length) clearInterval(timer);
    }, 65);
    return () => {
      clearInterval(timer);
      setTyped(length);
    };
  }, [active, length]);
  return typed;
};
const AsYouType: Page = () => {
  const typed = useTyping(TYPED.length);
  const [hover, setHover] = useState(false);
  const done = typed >= TYPED.length;
  const text = (from: number, to?: number) => TYPED.slice(from, Math.max(from, Math.min(to ?? typed, typed)));
  return (
    <Slide title="Every keystroke, checked" source="opentidehq/opentide, crates/opentide-kql/src/schema.rs, kql_unknown_column" mainStyle={{ display: 'grid', gridTemplateColumns: '500px 1fr', gap: 84 }}>
      <div>
        <p className="slide-lead">Between your editor and your detections sits a small, fast program: the language server.</p>
        <p className="slide-lead" style={{ marginTop: 36 }}>
          It reads the query the way the platform will, and tells you what is wrong before anything runs.
        </p>
      </div>
      <div style={{ position: 'relative' }}>
        <Screen title="objects/rules/lsass-process-access.yaml" tag="opentide-lsp" size={34} leading={1.72} style={{ height: 726 }}>
          <Line n={1}>
            <Key>name</Key> <span className="xs">LSASS process access</span>
          </Line>
          <Line n={2}>
            <Key>configurations</Key>
          </Line>
          <Line n={3}>
            {'  '}
            <Key>defender_for_endpoint</Key>
          </Line>
          <Line n={4}>
            {'    '}
            <Key>query</Key> |
          </Line>
          <Line n={5}>
            {'      '}
            <span className="xt">DeviceProcessEvents</span>
          </Line>
          <Line n={6} on>
            {'      '}
            <span className="xp">{text(0, 1)}</span>
            <span className="xk">{text(1, TYPO)}</span>
            <span
              className="xc"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              style={{ cursor: 'help', background: hover ? 'rgba(255, 98, 98, 0.28)' : undefined, textDecoration: done ? 'underline wavy #ff6262 3px' : undefined, textUnderlineOffset: 7, textDecorationSkipInk: 'none' }}
            >
              {text(TYPO, TYPO + 7)}
            </span>
            <span className="xo">{text(TYPO + 7, TYPO + 11)}</span>
            <span className="xs">{text(TYPO + 11)}</span>
            {!done && <span style={{ display: 'inline-block', width: 3, height: '1.1em', background: 'var(--code-ink)', verticalAlign: '-0.2em' }} />}
          </Line>
          <Line n={7}>
            {'      '}
            <span className="xp">|</span> <span className="xk">project</span> <span className="xc">Timestamp</span>, <span className="xc">DeviceName</span>
          </Line>
        </Screen>
        <Popup style={{ left: 218, top: 520, opacity: done ? 1 : 0, transition: 'opacity 0.42s cubic-bezier(0.16, 1, 0.3, 1)' }}>
          <span className="t-err">error</span> <span className="t-bad">kql_unknown_column</span>
          <br />
          'FileNam' is not a column of DeviceProcessEvents
          <br />
          <span className="t-dim">Near miss of a catalog column:</span> <span className="xc">FileName</span>
        </Popup>
      </div>
    </Slide>
  );
};

const Language = ({ children }: { children: string }) => (
  <div className="slide-sub" style={{ display: 'flex', alignItems: 'center', fontSize: 52, borderBottom: '2px solid var(--line)' }}>
    {children}
  </div>
);
const Languages: Page = () => (
  <Slide
    title="Eleven query languages and Tide YAML, one engine"
    lead="The editor gets diagnostics, hover, completion, semantic tokens and go to definition."
    source="opentidehq/opentide, epic #1219"
  >
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridAutoRows: 152, columnGap: 64, borderTop: '3px solid var(--ink)' }}>
      <Language>KQL</Language>
      <Language>SPL</Language>
      <Language>ES|QL</Language>
      <Language>EQL</Language>
      <Language>Kibana KQL</Language>
      <Language>Lucene</Language>
      <Language>Falco</Language>
      <Language>CQL</Language>
      <Language>YARA</Language>
      <Language>YARA-L</Language>
      <Language>Exabeam</Language>
      <Language>Tide YAML</Language>
    </div>
  </Slide>
);

const STAGES = [
  { title: 'Text', what: 'Edits from the editor', say: 'You type. The editor sends only what changed.', detail: 'Incremental sync: each keystroke arrives as a small edit, positions counted in UTF-16 the way editors count them.' },
  { title: 'Tokens', what: 'Kind and byte span', say: 'The text is cut into words the language knows.', detail: 'A lexer written in Rust (logos) tags every piece: identifier, keyword, string, pipe. Each keeps its exact start and end byte.' },
  { title: 'Syntax tree', what: 'rowan, hand-written', say: 'Words are grouped by what belongs to what.', detail: 'A hand-written Rust parser nests the tokens into a lossless tree: this filter belongs to that step of that query. Half-typed text still makes a tree.' },
  { title: 'Analyzers', what: 'Catalogs and checks', say: 'Checks ask questions of the tree.', detail: 'Does the table exist on this platform? Is this column real? Is the filter in the right place? Each answer is a named diagnostic.' },
  { title: 'Answers', what: 'Diagnostics, hover', say: 'Red lines, hovers and suggestions in your editor.', detail: 'Every finding carries a code, a severity and the exact range, so the editor underlines the right characters.' },
];
const Pipeline: Page = () => {
  const [hover, setHover] = useState<number | null>(null);
  const current = hover ?? 0;
  return (
    <Slide title="From keystroke to red line" lead="The same pipeline runs for every language. Hover a step." source="opentidehq/opentide, docs/engine/ARCHITECTURE.md, ADR 0012">
      {STAGES.map((stage, i) => (
        <Node key={stage.title} x={i * 357} y={0} w={300} h={370} kind={i === current ? 'now' : undefined} style={{ padding: 0 }}>
          <div onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} style={{ height: '100%', padding: '36px 28px', cursor: 'pointer' }}>
            <span style={{ display: 'block', fontSize: 44, letterSpacing: '-0.035em' }}>{stage.title}</span>
            <small style={{ display: 'block', marginTop: 10 }}>{stage.what}</small>
            <span style={{ display: 'block', marginTop: 34, fontSize: 30, fontWeight: 400, lineHeight: 1.36, letterSpacing: '-0.01em' }}>{stage.say}</span>
          </div>
        </Node>
      ))}
      <Arrow points={[[300, 185], [357, 185]]} />
      <Arrow points={[[657, 185], [714, 185]]} />
      <Arrow points={[[1014, 185], [1071, 185]]} />
      <Arrow points={[[1371, 185], [1428, 185]]} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 426, borderTop: '3px solid var(--ink)', paddingTop: 36, display: 'grid', gridTemplateColumns: '357px 1fr', alignItems: 'baseline' }}>
        <span className="slide-sub">{STAGES[current].title}</span>
        <p style={{ fontSize: 38, lineHeight: 1.4, letterSpacing: '-0.012em' }}>{STAGES[current].detail}</p>
      </div>
    </Slide>
  );
};

// ── Tokens ───────────────────────────────────────────────────────────────────
const DividerTokens: Page = () => (
  <Divider title="Cut the text into tokens" lead="Before it can understand anything, the engine has to know where each word starts, where it ends, and what kind of word it is." />
);

const Lexer: Page = () => {
  const [hover, setHover] = useState<number | null>(null);
  const current = hover ?? 5;
  const token = TOKENS[current];
  return (
    <Slide
      title="One pass, left to right"
      lead="The lexer reads the query once and tags every piece with a kind and its exact position. Spaces and line breaks become tokens too, so no byte is lost. Hover a token."
      source="crates/opentide-kql/src/{lexer,highlight}.rs, highlights/spec.toml, integration/unified-core"
      gap={44}
    >
      <Screen title="The query, 83 bytes" size={42} leading={1.75} style={{ position: 'absolute', left: 0, top: 0, width: 960, height: 354 }}>
        <Query span={[token.start, token.end]} onHover={setHover} />
      </Screen>
      <div style={{ position: 'absolute', left: 1024, top: 0, width: 704 }}>
        <p className="mono" style={{ fontSize: 48, fontWeight: 700, lineHeight: 1.2, whiteSpace: 'nowrap' }}>
          {token.text}
        </p>
        <p style={{ marginTop: 10, whiteSpace: 'nowrap' }}>{CAP[token.cap].say}</p>
        <Rows style={{ marginTop: 26, ['--row' as string]: '12px' }}>
          <Fact name="Kind">{token.kind}</Fact>
          <Fact name="Bytes">
            {token.start}..{token.end}
          </Fact>
          <Fact name="Colour">@{token.cap}</Fact>
        </Rows>
      </div>
      <At x={0} y={394} size={28}>
        <b>The token stream</b>, whitespace tokens hidden
      </At>
      <div style={{ position: 'absolute', left: 0, top: 450, width: 1728, height: 150, display: 'flex', justifyContent: 'space-between' }}>
        {TOKENS.map((piece, i) => (
          <div
            key={piece.start}
            className="mono"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 12px', borderRadius: 'var(--k)', background: i === current ? 'var(--sun)' : 'var(--wash)', fontSize: 24, lineHeight: 1.45, letterSpacing: '-0.02em', whiteSpace: 'nowrap', cursor: 'pointer', transition: 'background 0.2s' }}
          >
            <b style={{ fontWeight: 700 }}>{piece.text}</b>
            <span>{piece.kind}</span>
            <span style={{ color: i === current ? 'inherit' : 'var(--mut)' }}>
              {piece.start}..{piece.end}
            </span>
          </div>
        ))}
      </div>
    </Slide>
  );
};
const Fact = ({ name, children }: { name: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', fontSize: 28, lineHeight: 1.4 }}>
    <span className="mut">{name}</span>
    <M>{children}</M>
  </div>
);

// ── Syntax tree ──────────────────────────────────────────────────────────────
const DividerTree: Page = () => (
  <Divider title="Group the tokens into a tree" lead={<span style={{ display: 'block', textWrap: 'balance' }}>Words alone are not meaning. The parser works out which word belongs to which step, the way you parse a sentence into subject and verb.</span>} />
);

const TreeBuild: Page = () => {
  const [hover, setHover] = useState<number | null>(null);
  const current = hover ?? 5;
  const node = TREE[current];
  return (
    <Slide title="Every token finds its parent" source="Real parser output, tokens folded into their nodes: crates/opentide-kql/src/parser, crates/opentide-parse, ADR 0012" mainStyle={{ display: 'grid', gridTemplateColumns: '720px 1fr', gap: 96 }}>
      <div>
        <p style={{ fontSize: 34, lineHeight: 1.42, color: 'var(--mut)' }}>
          A hand-written Rust parser follows the KQL grammar and nests each token inside the step it belongs to. Hover a node: the
          characters it covers light up.
        </p>
        <Screen title="The query" size={32} leading={1.75} style={{ marginTop: 44 }}>
          <Query span={node.span} />
        </Screen>
        <p className="mono" style={{ marginTop: 44, fontSize: 32, fontWeight: 700 }}>
          {node.kind}
        </p>
        <p style={{ marginTop: 10, fontSize: 34, lineHeight: 1.4, textWrap: 'balance' }}>{node.say}</p>
      </div>
      <Tree nodes={TREE} row={61} selected={current} onHover={setHover} />
    </Slide>
  );
};

const HALF: TreeNode[] = [
  { kind: 'TABULAR_EXPRESSION', depth: 0, span: [0, 39] },
  { kind: 'TABLE_REF', depth: 1, span: [0, 19], leaf: 'DeviceProcessEvents' },
  { kind: 'WHERE_OPERATOR', depth: 1, span: [22, 39] },
  { kind: 'COMPARISON_EXPR', depth: 2, span: [28, 39] },
  { kind: 'NAME_REF', depth: 3, span: [28, 36], leaf: 'FileName' },
  { kind: 'error', depth: 3, span: [39, 40], leaf: 'expected an expression', bad: true },
];
const WHOLE: TreeNode[] = [
  { kind: 'TABULAR_EXPRESSION', depth: 0, span: [0, 51] },
  { kind: 'TABLE_REF', depth: 1, span: [0, 19], leaf: 'DeviceProcessEvents' },
  { kind: 'WHERE_OPERATOR', depth: 1, span: [22, 51] },
  { kind: 'COMPARISON_EXPR', depth: 2, span: [28, 51] },
  { kind: 'NAME_REF', depth: 3, span: [28, 36], leaf: 'FileName' },
  { kind: 'LITERAL', depth: 3, span: [40, 51], leaf: '"lsass.exe"' },
];
const State = ({ state, code, nodes }: { state: ReactNode; code: string; nodes: TreeNode[] }) => (
  <div>
    <Code lang="kql" size={32} title="You are typing" tag={state} code={code} style={{ marginBottom: 32 }} />
    <Tree nodes={nodes} row={60} />
  </div>
);
const Recovery: Page = () => (
  <Slide
    title="Half-typed is still a tree"
    lead="Most of the time you are mid-sentence. The parser says what it expected, keeps everything else, and the checks never stop."
    source="Real KQL parser output, both states: crates/opentide-parse, crates/opentide-kql/src/parser"
    gap={44}
    mainStyle={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64 }}
  >
    <State state={<span className="t-bad">incomplete</span>} code={'DeviceProcessEvents\n| where FileName =~ '} nodes={HALF} />
    <State state={<span className="t-ok">complete</span>} code={'DeviceProcessEvents\n| where FileName =~ "lsass.exe"'} nodes={WHOLE} />
  </Slide>
);

const Contract = ({ name, children }: { name: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '620px 1fr', gap: 48, alignItems: 'baseline', padding: '58px 0' }}>
    <span className="slide-sub">{name}</span>
    <span style={{ lineHeight: 1.42 }}>{children}</span>
  </div>
);
const Expected: Page = () => (
  <Slide title="Each failure names what would fit" source="crates/opentide-parse, ADR 0012 decisions 4 and 5 (#1266, #1267, #1279)">
    <Code
      size={32}
      leading={1.75}
      title="Kibana KQL: a:1)"
      mark={'expected "or", "and", or end of input'}
      code={'before   near ")"\nnow      near ")"; expected "or", "and", or end of input'}
      style={{ marginBottom: 64 }}
    />
    <Rows style={{ ['--row' as string]: '0' }}>
      <Contract name="Depth with a contract">
        At least as deep as before, up to 1,000 levels; past that, one TooDeep diagnostic. An or-chain stays one flat node.
      </Contract>
      <Contract name="Switched only on zero diffs">
        Old engine against new over every corpus file, its prefixes and mutations: no difference on valid input.
      </Contract>
    </Rows>
  </Slide>
);

// ── Analyzers ────────────────────────────────────────────────────────────────
const DividerAnalyzers: Page = () => (
  <Divider title="Ask the tree questions" lead="With the structure known, analyzers walk the tree and check it against what your platform really has. Each finding is a named code with an exact range." />
);

const ANALYZERS = [
  { name: 'Syntax', asks: 'Is the query well formed?', code: 'kql_parse_error', error: true, says: 'KQL syntax error' },
  { name: 'Tables', asks: 'Is the table real, and collected here?', code: 'kql_table_not_declared', error: true, says: "'{table}' is not a table the workspace declares for {platform} in visibility.toml" },
  { name: 'Columns', asks: 'Is every column real at this step?', code: 'kql_unknown_column', error: true, says: "'FileNam' is not a column of DeviceProcessEvents" },
  { name: 'Performance', asks: 'Does the query filter early?', code: 'kql_where_not_first', error: false, says: '`where` is not the first operator after the table reference; filter before later operators' },
  { name: 'Platform', asks: 'Is this allowed in a detection?', code: 'kql_control_command_unsupported', error: true, says: 'Control commands (.show, .create) are parsed so the engine can reject them.' },
  { name: 'Tide objects', asks: 'Does the rule point at a real objective?', code: 'invalid_ref', error: true, says: 'The rule names a UUID that no object in the workspace has.' },
];
const Analyzers: Page = () => {
  const [hover, setHover] = useState<number | null>(null);
  const current = hover ?? 2;
  const found = ANALYZERS[current];
  return (
    <Slide
      title="One tree, many questions"
      lead="Each analyzer asks the same tree one question. Every answer is a named code. Hover one."
      source="crates/opentide-core/src/lib.rs (codes::ALL, 303 codes), crates/opentide-kql/src/{schema,perf}.rs"
      gap={44}
    >
      <Node x={0} y={0} w={388} h={506} kind="main" style={{ justifyContent: 'space-between', padding: '30px 28px' }}>
        <span style={{ fontSize: 34 }}>The syntax tree</span>
        <span className="mono" style={{ fontSize: 24, fontWeight: 400, lineHeight: 1.62 }}>
          {TREE.slice(2).map((node) => (
            <span key={`${node.kind}-${node.span[0]}`} style={{ display: 'block', paddingLeft: (node.depth - 2) * 22 }}>
              {node.kind}
            </span>
          ))}
        </span>
      </Node>
      {ANALYZERS.map((item, i) => (
        <Node key={item.code} x={472} y={i * 86} w={1256} h={76} kind={i === current ? 'now' : undefined} style={{ padding: 0 }}>
          <div
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            style={{ height: '100%', padding: '0 28px', display: 'grid', gridTemplateColumns: '196px 1fr max-content', gap: 16, alignItems: 'center', cursor: 'pointer' }}
          >
            <span>{item.name}</span>
            <span style={{ fontSize: 27, fontWeight: 400, letterSpacing: '-0.012em' }}>{item.asks}</span>
            <span className="mono" style={{ fontSize: 24, fontWeight: 500 }}>
              {item.code}
            </span>
          </div>
        </Node>
      ))}
      <Arrow points={[[388, 38], [472, 38]]} />
      <Arrow points={[[388, 124], [472, 124]]} />
      <Arrow points={[[388, 210], [472, 210]]} />
      <Arrow points={[[388, 296], [472, 296]]} />
      <Arrow points={[[388, 382], [472, 382]]} />
      <Arrow points={[[388, 468], [472, 468]]} />
      <Popup style={{ left: 0, top: 530, width: 1728, borderRadius: 'var(--slide-r)', padding: '18px 38px' }}>
        <span className={found.error ? 't-err' : 't-warn'}>{found.error ? 'error' : 'warning'}</span> <span className={found.error ? 't-bad' : 't-warn'}>{found.code}</span>
        <br />
        {found.says}
      </Popup>
    </Slide>
  );
};

const Outcome = ({ code, ok, children }: { code: string; ok?: boolean; children: ReactNode }) => (
  <div style={{ padding: '34px 0' }}>
    <Status tone={ok ? 'full' : 'fail'}>
      <span className="mono" style={{ fontSize: 26 }}>
        {code}
      </span>
    </Status>
    <p style={{ marginTop: 18, fontSize: 36, lineHeight: 1.3, letterSpacing: '-0.015em' }}>{children}</p>
  </div>
);
const Tables: Page = () => (
  <Slide
    title="Checked against what the platform really has"
    lead="Table and column catalogs are compiled into the engine."
    source="data/catalogs/kql/defender/{tables,columns}.toml, crates/opentide-kql/src/schema.rs, CHANGELOG (943 Azure Monitor tables)"
    mainStyle={{ display: 'grid', gridTemplateColumns: '680px 1fr', gap: 112 }}
  >
    <div>
      <div className="slide-number">943</div>
      <p className="slide-lead" style={{ marginTop: 32, color: 'var(--ink)' }}>
        Azure Monitor tables in Sentinel’s catalog alone
      </p>
      <p style={{ marginTop: 56, color: 'var(--mut)', textWrap: 'balance' }}>
        Under Sentinel an unknown table is a warning, since a workspace may hold custom tables. Under Defender it is an error.
      </p>
    </div>
    <div>
      <p className="slide-sub" style={{ marginBottom: 24 }}>
        A table name, three outcomes
      </p>
      <Rows style={{ ['--row' as string]: '0' }}>
        <Outcome code="ok" ok>
          In the catalog and declared in <M>visibility.toml</M>
        </Outcome>
        <Outcome code="kql_table_not_declared">In the catalog, but not collected here</Outcome>
        <Outcome code="kql_unknown_table">Not a table opentide knows</Outcome>
      </Rows>
    </div>
  </Slide>
);

// A column typo against the documented columns: edit distance of 2 at most, whatever the case.
const COLUMNS = [
  'Timestamp', 'DeviceId', 'DeviceName', 'ActionType', 'FileName', 'FolderPath', 'ProcessId',
  'ProcessCommandLine', 'AccountName', 'AccountDomain', 'InitiatingProcessFileName', 'SHA256', 'MD5', 'FileSize',
];
const TYPOS = ['FileNam', 'filename', 'AccountNme', 'ProcesId', 'Hostname'];
const distance = (from: string, to: string) => {
  const a = from.toLowerCase();
  const b = to.toLowerCase();
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
};
const FARTHEST = Math.max(...TYPOS.flatMap((typo) => COLUMNS.map((column) => distance(typo, column))));
const Columns: Page = () => {
  const [typo, setTypo] = useState(TYPOS[0]);
  const scored = COLUMNS.map((column) => ({ column, edits: distance(typo, column) }));
  const near = scored.filter(({ edits }) => edits <= 2 && edits * 2 < typo.length).sort((a, b) => a.edits - b.edits)[0];
  return (
    <Slide
      title="Within two edits, the closest column is the fix"
      lead="Pick a typo and see the column check work."
      source="DeviceProcessEvents, 14 of 46 catalog columns: data/catalogs/kql/defender/columns.toml, crates/opentide-kql/src/schema.rs"
      gap={36}
    >
      <div style={{ display: 'flex', gap: 14 }}>
        {TYPOS.map((word) => (
          <button
            key={word}
            type="button"
            className="mono"
            onClick={() => setTypo(word)}
            onMouseEnter={() => setTypo(word)}
            style={{ cursor: 'pointer', font: '600 28px/1 var(--font-mono)', padding: '17px 24px', borderRadius: 'var(--k)', border: 0, background: word === typo ? 'var(--acc)' : 'var(--wash)', color: word === typo ? 'var(--on)' : 'var(--ink)', transition: 'background 0.2s, color 0.2s' }}
          >
            {word}
          </button>
        ))}
      </div>
      <p style={{ margin: '32px 0 14px', fontSize: 28 }}>
        <b>Edits from</b> <M>{typo}</M> <b>to each documented column</b>
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'repeat(7, 48px)', gridAutoFlow: 'column', columnGap: 80 }}>
        {scored.map(({ column, edits }) => {
          const fix = near?.column === column;
          return (
            <div key={column} style={{ display: 'grid', gridTemplateColumns: '376px 1fr', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: 24, fontWeight: fix ? 700 : 400 }}>
                {column}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <i className={`bar ${fix ? 'hot' : 'd3'}`} style={{ width: (edits / FARTHEST) * 372, height: 30, borderRadius: 'var(--s)', transition: 'width 0.42s cubic-bezier(0.16, 1, 0.3, 1)' }} />
                <b className="num" style={{ fontSize: 26 }}>
                  {edits}
                </b>
              </span>
            </div>
          );
        })}
      </div>
      <Popup style={{ left: 0, bottom: 0, width: 1728, borderRadius: 'var(--slide-r)', padding: '20px 38px', fontSize: 28 }}>
        {near ? (
          <>
            <span className="t-err">error</span> <span className="t-bad">kql_unknown_column</span>
            {'  '}near miss of <span className="xc">{near.column}</span>, offered as the fix
          </>
        ) : (
          <>
            <span className="t-warn">no report</span>
            {'  '}not close to any column, so the engine does not guess
          </>
        )}
      </Popup>
    </Slide>
  );
};

const Injection: Page = () => (
  <Slide
    title="Queries live inside YAML. So does the engine."
    lead="A rule’s query is a block of text in a YAML file. The engine lifts it out, strips the indent, analyses it, and maps every byte back, so the red line lands on the right character."
    source="docs/engine/ARCHITECTURE.md (injection table), crates/opentide-tide/src/injection.rs"
    gap={44}
  >
    <Screen title="The file" size={28} leading={1.64} style={{ position: 'absolute', left: 0, top: 0, width: 780, height: 452 }}>
      <Line n={1}>
        <Key>name</Key> <span className="xs">LSASS process access</span>
      </Line>
      <Line n={2}>
        <Key>configurations</Key>
      </Line>
      <Line n={3}>
        {'  '}
        <Key>defender_for_endpoint</Key>
      </Line>
      <Line n={4}>
        {'    '}
        <Key>query</Key> |
      </Line>
      <Line n={5}>
        {'      '}
        <span className="xt">DeviceProcessEvents</span>
      </Line>
      <Line n={6}>
        {'      '}
        <span className="xp">|</span> <span className="xk">where</span> <span className="xc" style={{ background: LIT, padding: '0.12em 0' }}>FileName</span> <span className="xo">=~</span> <span className="xs">"lsass.exe"</span>
      </Line>
      <Line n={7}>
        {'      '}
        <span className="xp">|</span> <span className="xk">project</span> <span className="xc">Timestamp</span>, <span className="xc">DeviceName</span>
      </Line>
    </Screen>
    <Screen title="The query: KQL, Defender profile" size={28} leading={1.64} style={{ position: 'absolute', left: 1088, top: 0, width: 640, height: 262 }}>
      <Query span={[28, 36]} />
    </Screen>
    <Arrow points={[[780, 131], [1088, 131]]} />
    <At x={780} y={82} w={290} align="center" size={26} style={{ fontWeight: 600 }}>
      Lifted out
    </At>
    <Node x={1088} y={296} w={640} h={156}>
      <small style={{ fontSize: 28 }}>In the query</small>
      <span className="mono" style={{ fontSize: 40 }}>
        bytes 28..36
      </span>
    </Node>
    <Arrow points={[[1088, 374], [780, 374]]} />
    <At x={798} y={325} w={290} align="center" size={26} style={{ fontWeight: 600 }}>
      Mapped back
    </At>
    <Node x={0} y={486} w={780} h={116} kind="now" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: '0 40px' }}>
      <small style={{ fontSize: 28 }}>In the file</small>
      <span className="mono" style={{ fontSize: 40 }}>
        line 6, col 15
      </span>
    </Node>
    <At x={844} y={486} w={884} size={27} style={{ color: 'var(--mut)', height: 116, display: 'flex', alignItems: 'center' }}>
      <span style={{ textWrap: 'balance' }}>
        The same works for SPL in <M>splunk.query</M>, ES|QL and EQL in <M>elastic.query</M>, Falco in <M>sysdig.condition</M>, folded or
        quoted scalars included.
      </span>
    </At>
  </Slide>
);

// ── Under the hood ───────────────────────────────────────────────────────────
const Timing = ({ value, of, tone, children }: { value: string; of: number; tone?: 'rest'; children: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '170px 1fr', alignItems: 'center', height: 58, fontSize: 28 }}>
    <span className={tone && 'mut'}>{children}</span>
    <span style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
      <i className={`bar ${tone ?? ''}`} style={{ width: of * 7.2, height: 44 }} />
      <b>{value}</b>
    </span>
  </div>
);
const Race = ({ what, times, before, after, of }: { what: string; times: string; before: string; after: string; of: number }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '620px 1fr', gap: 32, alignItems: 'center' }}>
    <div>
      <div className="num" style={{ fontSize: 76, fontWeight: 620, lineHeight: 1, letterSpacing: '-0.05em' }}>
        {times}
      </div>
      <div style={{ marginTop: 10, fontSize: 30, fontWeight: 600, letterSpacing: '-0.02em' }}>{what}</div>
    </div>
    <div>
      <Timing value={before} of={100} tone="rest">
        tree-sitter
      </Timing>
      <Timing value={after} of={of}>
        pure Rust
      </Timing>
    </div>
  </div>
);
const Speed: Page = () => (
  <Slide
    title="Pure Rust, and measured"
    lead="Every parser moves from a generated tree-sitter grammar to plain Rust. The Kibana KQL (kuery) pilot, tree-sitter against pure Rust:"
    source="ADR 0012 §3, epic #1219, kuery pilot c691c409"
    gap={40}
  >
    <Rows style={{ ['--row' as string]: '20px' }}>
      <Race what="Parse, median of 301 valid queries" times="1.9×" before="1.50 µs" after="0.77 µs" of={(0.77 / 1.5) * 100} />
      <Race what="Analyze, median of 301 valid queries" times="1.7×" before="10.8 µs" after="6.2 µs" of={(6.2 / 10.8) * 100} />
      <Race what="Analyze a 2,000-term OR chain" times="5.4×" before="10.9 ms" after="2.0 ms" of={(2 / 10.9) * 100} />
    </Rows>
    <p style={{ marginTop: 14, fontSize: 28, color: 'var(--mut)' }}>
      Differential over 12,475 inputs: zero differences on the 5,884 valid ones, identical verdicts on the broken ones.
    </p>
  </Slide>
);

const CHAIN = `/// \`operand (op operand)*\` as one node of \`kind\`
fn chain(p: &mut Parser<'_>, op: K, kind: K,
         operand: fn(&mut Parser<'_>)) {
    let m = p.start();
    operand(p);
    if !at(p, op) { m.abandon(p); return; }
    while at(p, op) { p.bump(); operand(p); }
    m.complete(p, kind.raw());
}`;
const Toolkit: Page = () => (
  <Slide title="One toolkit, no generated C" source="crates/opentide-kuery/src/parser.rs, ADR 0012" mainStyle={{ display: 'grid', gridTemplateColumns: '980px 1fr', gap: 88 }}>
    <Code lang="rust" size={29} leading={2.12} title="crates/opentide-kuery/src/parser.rs" tag="abridged" mark="m.complete(p, kind.raw());" code={CHAIN} />
    <Rows style={{ alignSelf: 'start', ['--row' as string]: '34px' }}>
      <Point name="Small functions">
        One function turns <M style={{ whiteSpace: 'nowrap' }}>a or b or c</M> into a single node.
      </Point>
      <Point name="One toolkit">logos lexers, rowan lossless trees, hand-written recursive descent and Pratt parsers on opentide-parse.</Point>
      <Point name="Typed trees from ungrammar">
        A <M>.ungram</M> file per language describes its tree; <M>cargo xtask codegen</M> writes the typed Rust accessors.
      </Point>
    </Rows>
  </Slide>
);
const Point = ({ name, children }: { name: ReactNode; children: ReactNode }) => (
  <div>
    <p className="slide-sub">{name}</p>
    <p style={{ marginTop: 12, fontSize: 30, lineHeight: 1.42, color: 'var(--mut)', textWrap: 'balance' }}>{children}</p>
  </div>
);

const Switched = ({ what, how, state, done }: { what: string; how: string; state: string; done?: boolean }) => (
  <tr>
    <td>{what}</td>
    <td>{how}</td>
    <td className="n">
      <Status tone={done ? 'full' : undefined}>{state}</Status>
    </td>
  </tr>
);
const Standing: Page = () => (
  <Slide
    title="Where the switch stands"
    lead="All eleven languages run on pure Rust, and tree-sitter is deleted. Merged on the integration/unified-core branch, not in a release yet."
    source="ADR 0012, epic #1219, #1231 (measurements), nightly run 43936053337 on integration/unified-core, 2026-11-16"
    gap={40}
  >
    <Table head={['Part', 'What it runs on', 'State']} cols={['32%', '50%', '18%']} right={[2]} pad={13} size={30}>
      <Switched what="Kibana KQL, Lucene" how="Hand-written parsers" state="Switched" done />
      <Switched what="KQL, ES|QL, SPL" how="Hand-written parsers, typed ASTs" state="Switched" done />
      <Switched what="EQL, CQL, YARA-L" how="Hand-written parsers, typed ASTs" state="Switched" done />
      <Switched what="Falco, Exabeam" how="Hand-written parsers" state="Switched" done />
      <Switched what="YARA" how="YARA-X’s own parser and CST" state="Switched" done />
      <Switched what="Browser build" how="−4.5% gzipped, clean build −22%" state="Measured" />
      <Switched what="Final nightly" how="99 of 99 jobs: fuzz, vendor oracles, 6 platforms" state="Passed" done />
    </Table>
  </Slide>
);

const Deleted: Page = () => (
  <Slide title="The final stage deleted tree-sitter" source="#1231, done, 2026-11-16" mainStyle={{ display: 'grid', gridTemplateColumns: '680px 1fr', gap: 112 }}>
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <div className="slide-number" style={{ fontSize: 240 }}>
          6.14
          <span style={{ fontSize: 96, letterSpacing: '-0.04em' }}> MB</span>
        </div>
        <p className="slide-lead" style={{ marginTop: 32, color: 'var(--ink)' }}>
          of generated <M>parser.c</M>
          <br />
          and <M>grammars/</M>
        </p>
      </div>
      <p style={{ color: 'var(--mut)', textWrap: 'balance' }}>
        Native builds still compile C through <M>ring</M> (TLS, crypto). That is a separate decision.
      </p>
    </div>
    <div>
      <p className="slide-sub" style={{ marginBottom: 24 }}>
        Gone with it
      </p>
      <Rows style={{ ['--row' as string]: '48px' }}>
        <Point name="The C toolchain for parsing">
          With Node and <M>tree-sitter-cli</M>
        </Point>
        <Point name="wasi-libc and 7 syscall shims">In the browser build</Point>
        <Point
          name={
            <>
              The <M>unsafe</M> FFI
            </>
          }
        >
          Of <M>opentide-syntax</M>
        </Point>
      </Rows>
    </div>
  </Slide>
);

const Host = ({ x, name, how, children }: { x: number; name: string; how: string; children: ReactNode }) => {
  const [on, setOn] = useState(false);
  return (
    <>
      <Arrow points={[[x + 204, 290], [x + 204, 364]]} />
      <Node x={x} y={364} w={408} h={238} kind={on ? 'now' : undefined} style={{ padding: 0 }}>
        <div onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)} style={{ height: '100%', padding: '32px 28px' }}>
          <span style={{ display: 'block', fontSize: 40, letterSpacing: '-0.035em' }}>{name}</span>
          <span className="mono" style={{ display: 'block', marginTop: 18, fontSize: 24, fontWeight: 600, whiteSpace: 'nowrap' }}>
            {how}
          </span>
          <small style={{ display: 'block', marginTop: 14, fontSize: 27, lineHeight: 1.38, textWrap: 'balance' }}>{children}</small>
        </div>
      </Node>
    </>
  );
};
const Hosts: Page = () => (
  <Slide
    title="One engine, everywhere you write detections"
    lead="One Cargo workspace in the opentide repository, one entry point. The same compiled engine answers in the terminal, the editor, the browser and CI."
    source="opentidehq/opentide, crates/AGENTS.md (crates and layers), ADR 0004 (language-server merged)"
    gap={44}
  >
    <Node x={0} y={0} w={1728} h={290} kind="main" style={{ display: 'grid', gridTemplateColumns: '600px 1fr', gap: 48, alignItems: 'center', padding: '0 44px' }}>
      <span>
        <small style={{ display: 'block', fontSize: 28 }}>The entry point</small>
        <span className="mono" style={{ display: 'block', marginTop: 12, fontSize: 50, letterSpacing: '-0.04em' }}>
          opentide-analysis
        </span>
      </span>
      <span className="mono" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '18px 20px', fontSize: 26, fontWeight: 400 }}>
        <span>core</span>
        <span>parse</span>
        <span>syntax</span>
        <span>highlight</span>
        <span>kql</span>
        <span>spl</span>
        <span>esql</span>
        <span>eql</span>
        <span>kuery</span>
        <span>lucene</span>
        <span>falco</span>
        <span>cql</span>
        <span>exabeam</span>
        <span>yara</span>
        <span>yaral</span>
        <span>ecs</span>
        <span>tide</span>
        <span>workspace</span>
        <b>analysis</b>
      </span>
    </Node>
    <Host x={0} name="opentide CLI" how="opentide lsp start">
      <M>pip install opentide</M> (PyO3, abi3 wheel)
    </Host>
    <Host x={440} name="Editors" how="opentide-lsp --stdio">
      VS Code, Neovim, Helix, Zed
    </Host>
    <Host x={880} name="Browser" how="opentide-wasm">
      In a Web Worker, no server at all
    </Host>
    <Host x={1320} name="CI and agents" how="opentide-lsp analyze">
      Takes a file, answers with plain JSON diagnostics
    </Host>
  </Slide>
);

const End: Page = () => (
  <Close
    title={
      <>
        Agents write the queries.
        <br />
        <span className="sun-t">The spec keeps them aligned.</span>
      </>
    }
    lead="Tokens, a tree, analyzers: the language server checks every query as it is written, by a person or by an agent."
    command="opentide lsp start"
    links={['opentide.org', 'github.com/opentidehq/opentide']}
  />
);

export const meta: SlideMeta = {
  title: 'opentide language server — how opentide reads a query',
  createdAt: '2026-11-05T07:52:59.431Z',
  theme: 'opentide',
};

export const notes: (string | undefined)[] = [
  // Cover
  `Fifteen minutes on the part of opentide nobody sees: the language server.
It is the program that reads every detection query, KQL, SPL, Elastic, Falco, and the YAML around them, and tells you what is wrong before anything runs.
Three ideas: tokens, a tree, analyzers. Then why it is fast.`,
  // AsYouType
  `Watch the editor. I type a filter and make a typo: FileNam instead of FileName.
Before I even finish, the line is underlined. Hover it: kql_unknown_column, and the engine offers FileName as the fix.
Nothing was sent to Defender. The engine knows the table's columns itself.`,
  // Languages
  `It does this for eleven query languages, plus the Tide YAML around them, with one engine.
What you saw was a diagnostic and a hover. The same program gives completion, semantic tokens and go to definition.`,
  // Pipeline
  `This is the whole story on one slide. Text comes in from the editor. It is cut into tokens. Tokens are grouped into a tree. Analyzers ask questions of that tree. Answers go back to the editor as red lines and hovers.
Hover a step to dwell on it: the text below follows. The next three chapters zoom into steps two, three and four.`,
  // DividerTokens
  `Chapter one: tokens. Think of it as finding the words in a sentence before you try to understand it.`,
  // Lexer
  `The lexer reads the query once, left to right. It is plain Rust, built on the logos crate. Each piece gets a kind: IDENT, the keyword WHERE_KW, a STRING, a PIPE.
Spaces and line breaks are tokens too: the tree keeps every byte, which is what lets us map positions back into YAML later.
And each piece keeps its exact position in bytes. DeviceProcessEvents is bytes 0 to 19. That position is what lets a red line land on the right characters later.
The colours you see in your editor come straight from these kinds. Hover any token, in the query or in the stream under it, to show its kind, its position and its colour.`,
  // DividerTree
  `Chapter two: the tree. Words alone do not tell you what the query means. Grouping them does.`,
  // TreeBuild
  `The parser follows the KQL grammar. The table goes under TABLE_REF. The filter is a WHERE_OPERATOR, and inside it a comparison: FileName, equals ignoring case, lsass.exe.
Hover a node: the characters it covers light up in the query on the left. That is how the engine knows FileName is read by the filter, not kept by project.
This tree is real output of the new KQL parser: hand-written recursive descent in Rust, on a shared toolkit called opentide-parse, building a lossless rowan tree, the same tree library rust-analyzer uses. A .ungram file per language describes the tree's shape, and codegen writes typed accessors from it.
It replaced the tree-sitter grammars and their generated C. That work is merged on the integration branch; more on its status at the end.`,
  // Recovery
  `In real life you are always mid-sentence. On the left the value is missing; on the right it has been typed. The parser does not give up: it reports "expected an expression" at that spot and keeps the rest of the tree.
So the table check and the column check still run while you type. Both states on screen are real parser output.`,
  // Expected
  `Errors now say what was expected. In Kibana KQL, a:1 followed by a stray parenthesis used to say only "near )"; now it says expected or, and, or end of input.
Depth has a contract: every language nests at least as deep as its old engine did, up to 1,000 levels, then one TooDeep diagnostic instead of a stack overflow. Long and/or chains are one flat node.
And no language switches until a differential test, old engine against new, over every corpus file, its prefixes and mutations, shows zero differences on valid input.`,
  // DividerAnalyzers
  `Chapter three: analyzers. Now that the structure is known, we can ask it questions.`,
  // Analyzers
  `One tree, many questions. Is it well formed? Does the table exist on this platform, and do we actually collect it? Is every column real at this point of the pipeline? Does the query filter early, which is a Microsoft best practice? Is it something a detection may contain at all? And for the YAML around it: does the rule point at a real objective?
Every answer is a named code. 303 of them across all languages. Same codes the opentide CLI reports, with exact ranges.`,
  // Catalog
  `The catalogs are compiled into the engine. Sentinel knows 943 Azure Monitor tables. Your workspace's visibility.toml says which ones you really collect, so a rule on a table you do not ingest is caught before it ships.`,
  // Columns
  `Now the column check. Pick a typo. The engine measures how far it is from each documented column. Within two edits, it reports the error and offers the closest column as the fix. Too far, and it does not guess.`,
  // Injection
  `Detections are YAML files, with the query inside. The engine finds the query by its path, lifts it out, removes the indentation, analyses it as KQL, and maps every byte back.
The marked word, FileName, is at bytes 28 to 36 in the query, which is line 6 in the file. That is why the red line is in the right place in the YAML.
Same for SPL, ES|QL, EQL and Falco blocks.`,
  // Speed
  `The parsers move from generated tree-sitter grammars to plain Rust. The pilot was Kibana KQL, and it was measured.
Parsing the median query: 1.50 microseconds down to 0.77. Analysing it: 10.8 down to 6.2. A 2,000-term OR chain: 10.9 milliseconds down to 2.0, because the chain is now one flat node.
Speed is a bonus, not the reason. The reasons are no generated C, error messages that say what was expected, and one parser pattern for every language.
The gate was a differential over 12,475 inputs: zero differences on the 5,884 valid ones, identical verdicts on the broken ones.`,
  // Toolkit
  `This is real pilot code, abridged: one function turns "a or b or c" into a single node. Every parser is built from small functions like this on the shared opentide-parse toolkit; ungrammar files describe the trees and cargo xtask codegen writes their typed accessors.`,
  // Status
  `Where it stands today, the 16th of November. Everything here is merged on the integration/unified-core branch, not released yet.
Every one of the eleven languages now runs on its own pure-Rust parser: Kibana KQL, Lucene, KQL, ES|QL, SPL, EQL, CQL, YARA-L, Falco and Exabeam on hand-written parsers, and YARA on YARA-X's own parser. Each switched only on zero differences against the old engine on valid input. The full nightly, with fuzzing, the vendor-parser oracles and six platforms, is green.`,
  // Deleted
  `The final stage then deleted tree-sitter: the generated C, the C toolchain for parsing, the browser build's libc shims and the unsafe FFI. The browser module is 4.5 percent smaller gzipped and builds 22 percent faster from clean; analysis speed is unchanged. Native builds still compile some C for TLS and crypto; that is a separate decision.`,
  // Hosts
  `The language server is no longer a separate repository. It merged into opentide with its history: one Cargo workspace, so there is no engine version to pin and keep in step.
One entry point, opentide-analysis. The same compiled engine runs inside the opentide Python package as opentide lsp start, as a standalone binary for VS Code, Neovim, Helix and Zed, as WebAssembly in a browser tab, and as a plain JSON command for CI and coding agents.
Hover each host if there is a question about one.`,
  // Close
  `The same current as on the cover, with the threats caught.
That is the language server: tokens, a tree, analyzers, in Rust, everywhere.
It is what lets agents write the queries while the spec keeps them aligned: every query, from a person or an agent, is checked as it is written.
Questions.`,
];

export default [
  Opening,
  AsYouType,
  Languages,
  Pipeline,
  DividerTokens,
  Lexer,
  DividerTree,
  TreeBuild,
  Recovery,
  Expected,
  DividerAnalyzers,
  Analyzers,
  Tables,
  Columns,
  Injection,
  Speed,
  Toolkit,
  Standing,
  Deleted,
  Hosts,
  End,
] satisfies Page[];
