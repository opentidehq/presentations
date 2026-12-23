import { type DesignSystem, type Page, type SlideMeta, Step, Steps } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';
import crowdstrike from '@assets/platforms/crowdstrike.svg';
import datadog from '@assets/platforms/datadog.svg';
import defender from '@assets/platforms/defender.svg';
import elastic from '@assets/platforms/elastic.svg';
import googleSecops from '@assets/platforms/google-secops.svg';
import sentinel from '@assets/platforms/sentinel.svg';
import sentinelone from '@assets/platforms/sentinelone.svg';
import splunk from '@assets/platforms/splunk.svg';
import { Arrow, At, Close, Code, Cover, Divider, LoopWays, M, morphing, Node, Panel, Prompt, Row, Rows, Slide, Stat, Status, Table } from '../../kit';

// opentide horizon: the roadmap past 1.4.1 (December 2026). Orchestrator, tests, query contracts,
// a benchmark, opentide server, CTI exchange, an open EDR. Backtesting and alert budgets were on it
// until 1.4.0 shipped them: their pages show the released command, run on an example tenant.
// What is planned carries an outlined tag (Next, Then, Exploring) at the end of its title. Commands,
// files and outputs that do not exist yet are tagged Illustrative on the figure. "In 1.4.1" is real.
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

// ── Shared by several pages ──────────────────────────────────────────────────
type Horizon = 'shipped' | 'next' | 'then' | 'exploring';
const HORIZON: Record<Horizon, string> = { shipped: 'In 1.4.1', next: 'Next', then: 'Then', exploring: 'Exploring' };
/** Where a thing stands: filled when it ships today, outlined when it is planned. */
const Hz = ({ h }: { h: Horizon }) => <Status tone={h === 'shipped' ? 'full' : undefined}>{HORIZON[h]}</Status>;
/** The same outlined tag, on black. */
const Illustrative = () => <Status style={{ borderColor: 'var(--code-mut)', color: 'var(--code-ink)' }}>Illustrative</Status>;
const OnCode = ({ children }: { children: ReactNode }) => <Status style={{ background: '#ffffff', borderColor: '#ffffff', color: '#000000' }}>{children}</Status>;
/** The last line of a planned page: what already runs today. */
const Today = ({ children }: { children: ReactNode }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 24, fontSize: 28, lineHeight: 1.35 }}>
    <Hz h="shipped" />
    <span>{children}</span>
  </div>
);

// ── Opening ──────────────────────────────────────────────────────────────────
const Opening: Page = () => (
  <Cover
    size={148}
    title={
      <>
        The architecture of <span className="sun-t">detection engineering</span>
      </>
    }
    lead="What we build next on opentide: an orchestrator that searches every platform, proof before production, a benchmark that measures AI at detection engineering, and an ecosystem that speaks one spec."
    meta="Roadmap, December 2026, after opentide 1.4.1"
  />
);

const Count = ({ value, label, children }: { value: string; label: string; children: ReactNode }) => (
  <div style={{ borderTop: '3px solid var(--ink)', paddingTop: 52, display: 'flex', flexDirection: 'column' }}>
    <span style={{ fontSize: 260, fontWeight: 620, lineHeight: 0.86, letterSpacing: '-0.06em', marginLeft: -10 }}>
      {value}
    </span>
    <span className="slide-sub" style={{ marginTop: 48 }}>
      {label}
    </span>
    <span style={{ marginTop: 14, fontSize: 32, lineHeight: 1.35, color: 'var(--mut)', textWrap: 'balance' }}>{children}</span>
  </div>
);
const Foundation: Page = () => (
  <Slide
    title="Everything on this roadmap stands on 1.4.1"
    lead="One Rust core since 1.0.0, on 25 November 2026, and four feature releases in the month after. Now we build on it."
    source="pypi.org/project/opentide, opentide.org/docs/cli, opentide.org/docs/mcp/tools, run against opentide 1.4.1"
    gap={72}
    mainStyle={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', columnGap: 48, alignItems: 'start' }}
  >
    <Count value="14" label="platforms">
      Deploy, validate, document
    </Count>
    <Count value="12" label="query languages">
      Checked offline, as you type
    </Count>
    <Count value="12" label="MCP tools">
      An agent’s hands on the engine
    </Count>
    <Count value="1" label="Rust core">
      CLI, MCP, LSP, TUI, Wasm
    </Count>
  </Slide>
);

const Unlock = ({ cmd, to, children }: { cmd: string; to: string; children: ReactNode }) => (
  <tr>
    <td>
      <M>{cmd}</M>
    </td>
    <td>{children}</td>
    <td>
      <b style={{ fontSize: 32, letterSpacing: '-0.02em' }}>{to}</b>
    </td>
  </tr>
);
const Unlocks: Page = () => (
  <Slide title="What already ships, and what it unlocks" source="opentide.org/docs/cli, opentide.org/docs/mcp/tools, run against opentide 1.4.1">
    <Table head={['In 1.4.1', 'What it does', 'Unlocks']} cols={['38%', '37%', '25%']} pad={30}>
      <Unlock cmd="opentide query --tenant all" to="Orchestrator">
        One query on every tenant of a platform
      </Unlock>
      <Unlock cmd="opentide backtest --changed" to="Benchmark">
        A rule’s alerts on real history, against a budget
      </Unlock>
      <Unlock cmd="visibility.toml, language server" to="Synthetic logs">
        Datasets, columns and types the engine knows
      </Unlock>
      <Unlock cmd="opentide serve, opentide mcp start" to="opentide server">
        A warm engine behind a protocol
      </Unlock>
      <Unlock cmd="validate --json, 12 languages" to="Query contracts">
        Every query parsed offline, no tenant needed
      </Unlock>
      <Unlock cmd="opentide share, to MISP" to="OpenCTI, STIX, TAXII">
        Detections published as intelligence
      </Unlock>
    </Table>
  </Slide>
);

// Machine speed: where people stand, today and where opentide is going.
const MachineSpeed: Page = () => (
  <Slide title="Detection at machine speed. People above the loop." source="opentide.org/docs/usage/workflows/ci-cd, opentide 1.4.1; above the loop is the direction, not shipped">
    <LoopWays />
  </Slide>
);

const Direction = ({ verb, line, children }: { verb: string; line: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '324px repeat(4, minmax(0, 1fr))', columnGap: 28, height: 146, alignItems: 'center' }}>
    <span>
      <span className="slide-sub" style={{ display: 'block' }}>
        {verb}
      </span>
      <span style={{ display: 'block', marginTop: 4, fontSize: 26, color: 'var(--mut)' }}>{line}</span>
    </span>
    {children}
  </div>
);
const Bet = ({ name, h, tag, wide, children }: { name: string; h: Horizon; /** In place of the horizon's own words. */ tag?: string; /** The words run over two columns. */ wide?: boolean; children: ReactNode }) => (
  <span style={{ gridColumn: wide ? 'span 2' : undefined }}>
    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: 322, fontSize: 30, fontWeight: 600, letterSpacing: '-0.025em', whiteSpace: 'nowrap' }}>
      {name}
      {tag ? <Status tone="full">{tag}</Status> : <Hz h={h} />}
    </span>
    <span style={{ display: 'block', marginTop: 4, fontSize: 24, lineHeight: 1.3, color: 'var(--mut)' }}>{children}</span>
  </span>
);
const Base = ({ kind, y, name, children }: { kind?: 'main'; y: number; name: string; children: ReactNode }) => (
  <Node x={0} y={y} w={1728} h={68} kind={kind} style={{ display: 'grid', gridTemplateColumns: '324px 1fr', gap: 0, columnGap: 0, alignItems: 'center', padding: '0 32px' }}>
    <span style={{ fontSize: 36, letterSpacing: '-0.03em' }}>{name}</span>
    <span style={{ fontWeight: 500, fontSize: 28 }}>{children}</span>
  </Node>
);
const Map: Page = () => (
  <Slide title="Four directions, eight bets, and one has landed" source="opentide roadmap, December 2026, CHANGELOG.md (1.4.0), specifications/GOVERNANCE.md" gap={32}>
    <Rows style={{ ['--row' as string]: '0px' }}>
      <Direction verb="Sense" line="See across every platform">
        <Bet name="Orchestrator" h="next" wide>
          Federated search and signal aggregation, in Rust
        </Bet>
        <Bet name="Open EDR" h="exploring" wide>
          A lightweight Rust agent and a central server
        </Bet>
      </Direction>
      <Direction verb="Prove" line="Evidence before production">
        <Bet name="Test runner" h="next">
          Unit tests, logs injected through the pipeline
        </Bet>
        <Bet name="Backtesting" h="shipped" tag="In 1.4.0">
          History replayed, held to an alert budget
        </Bet>
        <Bet name="Contracts" h="then">
          What a query must detect, proved
        </Bet>
        <Bet name="opentide server" h="then">
          The whole workflow over MCP, no repository
        </Bet>
      </Direction>
      <Direction verb="Measure" line="Every model, one score">
        <Bet name="DE benchmark" h="next" wide>
          Real tasks, graded by the engine, no judge model
        </Bet>
      </Direction>
      <Direction verb="Share" line="Detections as intelligence">
        <Bet name="CTI exchange" h="then" wide>
          MISP today; OpenCTI, STIX 2.1, TAXII 2.1 later
        </Bet>
      </Direction>
    </Rows>
    <Base y={600} name="The engine">
      opentide 1.4.1, one Rust core: CLI, MCP, language server, SDKs
    </Base>
    <Base y={678} kind="main" name="The spec">
      Threat, objective, rule: an ontology and a taxonomy, versioned
    </Base>
  </Slide>
);

// ── Sense ────────────────────────────────────────────────────────────────────
const DividerSense: Page = () => (
  <Divider
    title="See across everything"
    lead="An orchestrator that searches every platform you run and aggregates what it finds into signals. Then, perhaps, a sensor of our own."
  />
);

const Source = ({ y, logo, children }: { y: number; logo: string; children: string }) => (
  <>
    <Node x={0} y={y} w={360} h={54} style={{ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', gap: 16, padding: '0 18px', borderRadius: 8 }}>
      <img src={logo} alt="" style={{ width: 34, height: 30, objectFit: 'contain' }} />
      <span className="mono" style={{ fontSize: 24, fontWeight: 500 }}>
        {children}
      </span>
    </Node>
    <Arrow points={[[360, y + 27], [412, y + 27]]} head={false} />
  </>
);
const Stage = ({ name, children }: { name: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', alignItems: 'center', height: 78, borderTop: '2px solid rgba(255, 255, 255, 0.26)' }}>
    <span style={{ fontSize: 32 }}>{name}</span>
    <span style={{ fontSize: 26, fontWeight: 400, letterSpacing: '-0.005em' }}>{children}</span>
  </div>
);
const Output = ({ y, now, name, children }: { y: number; now?: boolean; name: string; children: ReactNode }) => (
  <>
    <Arrow points={[[1314, y + 55], [1368, y + 55]]} />
    <Node x={1368} y={y} w={360} h={110} kind={now ? 'now' : undefined} style={{ padding: '0 26px' }}>
      {name}
      <small>{children}</small>
    </Node>
  </>
);
const Orchestrator: Page = () => (
  <Slide
    title="The orchestrator: one search, every platform"
    tag="Next"
    lead="A Rust service that schedules queries across every platform and tenant you connect, normalises the rows, and aggregates them into signals."
    source="opentide.org/docs/cli/query, opentide.org/docs/cli/backtest, crates/opentide-connectors, roadmap: orchestrator"
    gap={40}
  >
    <Source y={0} logo={sentinel}>
      sentinel
    </Source>
    <Source y={64} logo={defender}>
      microsoft_defender
    </Source>
    <Source y={128} logo={splunk}>
      splunk
    </Source>
    <Source y={192} logo={crowdstrike}>
      crowdstrike
    </Source>
    <Source y={256} logo={elastic}>
      elastic
    </Source>
    <Source y={320} logo={googleSecops}>
      google_secops
    </Source>
    <Source y={384} logo={datadog}>
      datadog
    </Source>
    <Source y={448} logo={sentinelone}>
      sentinel_one
    </Source>
    <Arrow points={[[412, 27], [412, 475]]} head={false} />
    <Arrow points={[[412, 251], [470, 251]]} />
    <Node x={470} y={0} w={790} h={502} kind="main" style={{ justifyContent: 'space-between', gap: 0, padding: '0 36px' }}>
      <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 104 }}>
        <span style={{ fontSize: 42, letterSpacing: '-0.035em' }}>opentide orchestrator</span>
        <small style={{ fontSize: 26 }}>Rust service</small>
      </span>
      <div>
        <Stage name="Schedule">Hunts, rules and backtests on a clock</Stage>
        <Stage name="Fan out">Every tenant in parallel, with retries</Stage>
        <Stage name="Normalise">Rows to host, user, IP, hash, process</Stage>
        <Stage name="Aggregate">Signals scored by entity and objective</Stage>
        <Stage name="Expose">Over MCP and an API, to agents and people</Stage>
      </div>
    </Node>
    <Arrow points={[[1260, 251], [1314, 251]]} head={false} />
    <Arrow points={[[1314, 55], [1314, 447]]} head={false} />
    <Output y={0} now name="Signals by entity">
      Scored, deduplicated
    </Output>
    <Output y={131} name="Hunting leads">
      To an analyst or an agent
    </Output>
    <Output y={261} name="Nightly backtests">
      Every rule, on a schedule
    </Output>
    <Output y={392} name="Coverage telemetry">
      Which objectives fire
    </Output>
    <Today>
      <M>opentide query --tenant all</M> on 12 platforms, <M>opentide backtest</M> on 11, one tenant connector under both
    </Today>
  </Slide>
);

// Hits over a day, 08:00 to 20:00. A lane is 96 high; the hours start at 350.
const HOUR = 1378 / 12;
const at = (hour: number) => 350 + (hour - 8) * HOUR;
const Lane = ({ y, name, hits }: { y: number; name: string; hits: number[] }) => (
  <>
    <div style={{ position: 'absolute', left: 0, right: 0, top: y + 94, height: 2, background: 'var(--line)' }} />
    <At x={0} y={y + 30} size={26}>
      <M>{name}</M>
    </At>
    {hits.map((hour) => (
      <Hit key={hour} x={at(hour)} y={y + 47} />
    ))}
  </>
);
/** A lane's line again, over the band. */
const LaneLine = ({ y }: { y: number }) => <div style={{ position: 'absolute', left: at(13.5) - 64, top: y, width: 128, height: 2, background: 'var(--line)' }} />;
/** The six hits that belong together, over their lanes. */
const Intrusion = () => (
  <>
    <Hit x={at(13.25)} y={111} threat />
    <Hit x={at(13.7)} y={111} threat />
    <Hit x={at(13.45)} y={207} threat />
    <Hit x={at(13.8)} y={207} threat />
    <Hit x={at(13.35)} y={303} threat />
    <Hit x={at(13.6)} y={399} threat />
  </>
);
/** The label that moves from the chart to the signal: the same words and colours on both pages. */
const Entity = ({ style }: { style?: CSSProperties }) => (
  <Status tone="caught" morph="entity" style={{ fontSize: 28, padding: '10px 16px', borderRadius: '4px 4px 4px 0', whiteSpace: 'nowrap', ...style }}>
    host:wks-0412, 40 min
  </Status>
);
const Hit = ({ x, y, threat }: { x: number; y: number; threat?: boolean }) => {
  const size = threat ? 34 : 22;
  return <i style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: '50%', background: threat ? 'var(--foe)' : 'var(--data-3)' }} />;
};
const Hour = ({ h, children, align = 'center' }: { h: number; children: string; align?: 'left' | 'center' | 'right' }) => (
  <At x={at(h) - (align === 'left' ? 0 : align === 'right' ? 120 : 60)} y={556} w={120} align={align} style={{ color: 'var(--mut)' }}>
    <span className="num">{children}</span>
  </At>
);
const Converge: Page = () => (
  <Slide
    title="Signals converge on an entity, not on a rule"
    tag="Illustrative"
    lead="Six weak hits on four platforms are noise one by one. Around one host in forty minutes, they are an intrusion."
    source="roadmap: orchestrator, signals and entities per opentide.org/docs/usage/concepts/object-model"
    gap={40}
  >
    <div style={{ position: 'absolute', left: 350, right: 0, top: 62, height: 2, background: 'var(--line)' }} />
    <Lane y={64} name="microsoft_defender" hits={[8.6, 10.9, 13.25, 13.7, 16.4, 18.8]} />
    <Lane y={160} name="sentinel" hits={[9.3, 11.8, 13.45, 13.8, 15.2, 19.1]} />
    <Lane y={256} name="crowdstrike" hits={[8.2, 12.1, 13.35, 17.6]} />
    <Lane y={352} name="splunk" hits={[10.2, 13.6, 14.9, 18.2]} />
    <Lane y={448} name="datadog" hits={[9.8, 12.6, 16.9, 19.5]} />
    <Steps>
      <Step>
        <Intrusion />
      </Step>
      <Step>
        <div style={{ position: 'absolute', left: at(13.5) - 64, top: 44, width: 128, height: 500, background: 'var(--data-rest)', borderRadius: '0 0 8px 8px' }} />
        <LaneLine y={62} />
        <LaneLine y={158} />
        <LaneLine y={254} />
        <LaneLine y={350} />
        <LaneLine y={446} />
        <Intrusion />
        <Entity style={{ position: 'absolute', left: at(13.5) - 64, top: 0 }} />
      </Step>
    </Steps>
    <Hour h={8} align="left">
      08:00
    </Hour>
    <Hour h={11}>11:00</Hour>
    <Hour h={14}>14:00</Hour>
    <Hour h={17}>17:00</Hour>
    <Hour h={20} align="right">
      20:00
    </Hour>
  </Slide>
);

const SIGNAL = `{
  "entity": "host:wks-0412",
  "window": "13:10–13:50",
  "platforms": 4,
  "hits": 6,
  "objectives": ["credential access",
                 "lateral movement"],
  "techniques": ["T1003.001", "T1021.002"],
  "score": 0.91,
  "next": "hunt lead"
}`;
const OneSignal: Page = () => (
  <Slide
    title="Six hits come out as one aggregated signal"
    tag="Next"
    source="roadmap: orchestrator, signals and entities per opentide.org/docs/usage/concepts/object-model"
    mainStyle={{ display: 'grid', gridTemplateColumns: '980px 1fr', gap: 80 }}
  >
    <div>
      <Entity style={{ display: 'inline-block', verticalAlign: 'top' }} />
      <Code lang="json" size={31} leading={1.62} title="Orchestrator output" tag={<Illustrative />} code={SIGNAL} style={{ height: 672, borderTopLeftRadius: 0 }} />
    </div>
    <Rows style={{ ['--row' as string]: '56px' }}>
      <Row head={<span className="slide-sub">One host, four platforms</span>}>No single rule sees that. The orchestrator does, because it normalises to entities.</Row>
      <Row head={<span className="slide-sub">Two objectives, two techniques</span>}>Every rule already knows its objective and its techniques.</Row>
      <Row head={<span className="slide-sub">A score, and a hunt lead</span>}>Every field comes from objects you already write.</Row>
    </Rows>
  </Slide>
);

Converge.transition = morphing;
OneSignal.transition = morphing;

const Sensor = ({ x, name, children }: { x: number; name: string; children: ReactNode }) => (
  <Node x={x} y={0} w={292} h={100} style={{ alignItems: 'center', padding: 0 }}>
    {name}
    <small>{children}</small>
  </Node>
);
const OpenEdr: Page = () => (
  <Slide
    title="An open EDR that is a pleasure to run"
    tag="Exploring"
    lead="A lightweight Rust agent and a central server, built so detections, tests and telemetry share one spec from day one."
    source="roadmap: open EDR (an opportunity under the opentide project), visibility.toml per opentide.org/docs/usage/configuration"
    gap={40}
  >
    <Sensor x={0} name="Windows">
      ETW
    </Sensor>
    <Sensor x={324} name="Linux">
      eBPF
    </Sensor>
    <Sensor x={648} name="macOS">
      Endpoint Security
    </Sensor>
    <Arrow points={[[146, 100], [146, 134], [794, 134], [794, 100]]} head={false} />
    <Arrow points={[[470, 100], [470, 174]]} />
    <Node x={170} y={174} w={600} h={104} kind="main" style={{ alignItems: 'center' }}>
      <span style={{ fontSize: 36 }}>Agent</span>
      <small>Rust, one static binary</small>
    </Node>
    <Arrow points={[[470, 278], [470, 334]]} />
    <Node x={170} y={334} w={600} h={104} kind="main" style={{ alignItems: 'center' }}>
      <span style={{ fontSize: 36 }}>Central server</span>
      <small>Policy, telemetry store, rule deploy</small>
    </Node>
    <Arrow points={[[470, 438], [470, 468], [225, 468], [225, 502]]} />
    <Arrow points={[[470, 438], [470, 468], [715, 468], [715, 502]]} />
    <Node x={0} y={502} w={450} h={100} style={{ alignItems: 'center' }}>
      opentide rules
      <small>Validated by the engine</small>
    </Node>
    <Node x={490} y={502} w={450} h={100} style={{ alignItems: 'center' }}>
      Orchestrator
      <small>Queried like any platform</small>
    </Node>
    <Rows style={{ position: 'absolute', left: 1030, top: 0, width: 698, ['--row' as string]: '19px' }}>
      <Row head="One static binary">Small, predictable, easy to audit and to ship.</Row>
      <Row head="Rules from the spec">The same chain of threat, objective and rule, checked by the same engine.</Row>
      <Row head="Telemetry with a schema">
        Declared in <M>visibility.toml</M>: tests and backtests work on day one.
      </Row>
      <Row head="Open by default">Open source, an open telemetry format, no lock-in.</Row>
    </Rows>
  </Slide>
);

// ── Prove ────────────────────────────────────────────────────────────────────
const DividerProve: Page = () => (
  <Divider
    title="Prove it before it ships"
    lead="Unit tests on logs an agent writes. Backtests and alert budgets, already in CI. Contracts that prove a query. One server for all of it."
  />
);

const Station = ({ x, name, kind, children }: { x: number; name: string; kind?: 'main'; children: ReactNode }) => (
  <Node x={x} y={0} w={300} h={150} kind={kind} style={{ alignItems: 'center', padding: 0 }}>
    <span style={{ fontSize: 40, letterSpacing: '-0.035em' }}>{name}</span>
    <small style={{ fontSize: 26 }}>{children}</small>
  </Node>
);
const Case = ({ name, events, alert }: { name: string; events: string; alert?: boolean }) => (
  <tr>
    <td>{name}</td>
    <td>
      <M>{events}</M>
    </td>
    <td>{alert ? <Status tone="full">alert</Status> : <Status>no_alert</Status>}</td>
  </tr>
);
const UnitTests: Page = () => (
  <Slide
    title="Detections get unit tests"
    tag="Next"
    lead="Each rule carries its cases: events that must fire it, events that must not. The runner injects them through the platform’s ingestion and checks the verdict."
    source="roadmap: test runner, the tests: block is a proposal"
    gap={44}
  >
    <Station x={0} name="Cases">
      <M style={{ fontSize: 24 }}>tests:</M> in the rule
    </Station>
    <Station x={357} name="Inject">
      Ingestion API
    </Station>
    <Station x={714} name="Platform">
      A test tenant
    </Station>
    <Station x={1071} name="Run">
      The rule’s query
    </Station>
    <Station x={1428} name="Assert" kind="main">
      <M style={{ fontSize: 24 }}>alert, no_alert</M>
    </Station>
    <Arrow points={[[300, 75], [357, 75]]} />
    <Arrow points={[[657, 75], [714, 75]]} />
    <Arrow points={[[1014, 75], [1071, 75]]} />
    <Arrow points={[[1371, 75], [1428, 75]]} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 206 }}>
      <Table head={['The cases of lsass-access', 'Events', 'Expect']} cols={['46%', '42%', '12%']} pad={29} size={34}>
        <Case name="procdump dumps lsass" events="tests/lsass/procdump.jsonl" alert />
        <Case name="comsvcs minidump via rundll32" events="tests/lsass/comsvcs.jsonl" alert />
        <Case name="defender scan reads lsass" events="tests/lsass/defender-scan.jsonl" />
      </Table>
    </div>
  </Slide>
);

const CASES = `metadata:
  schema: rule::1.1
techniques: [T1003.001]
tests:
  - name: procdump dumps lsass
    expect: alert
    events: tests/lsass/procdump.jsonl
  - name: comsvcs minidump via rundll32
    expect: alert
    events: tests/lsass/comsvcs.jsonl
  - name: defender scan reads lsass
    expect: no_alert
    events: tests/lsass/defender-scan.jsonl`;
const TEST_RUN = `$ opentide test --file objects/rules/lsass-access.yaml
inject  3 cases → DeviceProcessEvents · test tenant

  ✓ procdump dumps lsass           alert     1 row
  ✓ comsvcs minidump via rundll32  alert     1 row
  ✗ defender scan reads lsass      no_alert  1 row
      MsMpEng.exe opened lsass: a false positive

✗ 2 passed · 1 failed · exit 1

→ exclude the scanner, or expect it as a case
→ opentide backtest --file … · what the fix costs`;
const TestRun: Page = () => (
  <Slide title="A false positive, caught before review" tag="Next" source="roadmap: test runner, rule::1.1 per specifications/specs/objects/rule-1.1.md">
    <div style={{ display: 'grid', gridTemplateColumns: '736px 1fr', gap: 28 }}>
      <Code lang="yaml" size={25} leading={1.7} inset={32} title="objects/rules/lsass-access.yaml" tag={<Illustrative />} mark="defender scan reads lsass" code={CASES} style={{ height: 660 }} />
      <Code lang="cli" size={27} leading={1.7} inset={36} title="opentide test" tag={<Illustrative />} mark="defender scan reads lsass      no_alert  1 row" code={TEST_RUN} style={{ height: 660 }} />
    </div>
    <p style={{ marginTop: 20, fontSize: 32 }}>Defender’s own scan opens lsass, and the rule fires. The <M>tests:</M> block is a proposal: no RFC has fixed its shape yet.</p>
  </Slide>
);

const Input = ({ y, name, h, children }: { y: number; name: string; h?: Horizon; children: ReactNode }) => (
  <Node x={0} y={y} w={620} h={176} style={{ gap: 8, padding: '0 32px' }}>
    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontSize: 34 }}>{name}</span>
      {h && <Hz h={h} />}
    </span>
    <small style={{ fontSize: 26 }}>{children}</small>
  </Node>
);
const SynthLogs: Page = () => (
  <Slide
    title="Synthetic logs, written from the schema"
    tag="Next"
    lead="An agent that knows the dataset, its columns and their types writes the events a real sensor would emit. The engine checks them before injection."
    source="opentide.org/docs/usage/configuration (visibility.toml columns), opentide.org/docs/cli/lsp, roadmap: synthetic logs"
    gap={44}
  >
    <Input y={0} name="The dataset" h="shipped">
      <M style={{ fontSize: 24 }}>visibility.toml</M> declares it, with its typed columns.
    </Input>
    <Input y={204} name="The catalog" h="shipped">
      Every table, column and type the language server knows, with hover docs.
    </Input>
    <Input y={408} name="The objective’s signal">
      What behaviour to produce: a process that opens lsass with read access.
    </Input>
    <Arrow points={[[620, 88], [684, 88]]} head={false} />
    <Arrow points={[[620, 496], [684, 496]]} head={false} />
    <Arrow points={[[684, 88], [684, 496]]} head={false} />
    <Arrow points={[[620, 292], [748, 292]]} />
    <Node x={748} y={192} w={350} h={200} kind="now" style={{ alignItems: 'center', textAlign: 'center' }}>
      <span style={{ fontSize: 40, letterSpacing: '-0.035em' }}>The agent</span>
      <small style={{ fontSize: 26 }}>writes the events</small>
    </Node>
    <Arrow points={[[1098, 292], [1226, 292]]} />
    <Node x={1226} y={0} w={502} h={584} kind="main" style={{ justifyContent: 'flex-start', gap: 0, padding: '36px 36px 0' }}>
      <span style={{ fontSize: 40, letterSpacing: '-0.035em', marginBottom: 26 }}>The engine checks</span>
      <Check>Every column exists in the dataset</Check>
      <Check>Every value has its column’s type</Check>
      <Check>The rule fires on it, the near‑miss does not</Check>
    </Node>
  </Slide>
);
const Check = ({ children }: { children: ReactNode }) => (
  <span style={{ display: 'flex', alignItems: 'center', minHeight: 146, borderTop: '2px solid rgba(255, 255, 255, 0.26)', fontSize: 32, fontWeight: 500, lineHeight: 1.3 }}>{children}</span>
);

const DATASET = `[[logsources]]
name = "DeviceProcessEvents"
description = "Process creation, MDE"
system = "microsoft_defender"

[logsources.columns]
FileName = { type = "string" }
ProcessCommandLine = { type = "string" }`;
const EVENT = `{
  "Timestamp": "2026-12-03T13:12:44Z",
  "DeviceName": "wks-0412",
  "AccountName": "j.doe",
  "FileName": "procdump64.exe",
  "ProcessCommandLine":
    "procdump64.exe -ma lsass.exe l.dmp",
  "InitiatingProcessFileName": "cmd.exe"
}`;
const SynthEvent: Page = () => (
  <Slide title="The schema makes logs synthetic, not made up" tag="Next" source="opentide.org/docs/usage/configuration (visibility.toml columns), roadmap: synthetic logs">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
      <Code lang="toml" size={30} leading={1.75} title="visibility.toml" tag={<OnCode>In 1.4.1</OnCode>} mark={['ProcessCommandLine', 'FileName']} code={DATASET} style={{ height: 620 }} />
      <Code lang="json" size={30} leading={1.75} title="tests/lsass/procdump.jsonl" tag={<Illustrative />} mark={['"ProcessCommandLine":', '"FileName"']} code={EVENT} style={{ height: 620 }} />
    </div>
    <p style={{ marginTop: 32, fontSize: 32 }}>The agent writes the event a real sensor would emit, and the engine checks it before injection.</p>
  </Slide>
);

// `opentide backtest` 1.4.1 on an example tenant, 23 November to 22 December: the counts it printed
// in "daily". One alert is 15 high, a day 57.6 wide.
const DAYS = [4, 3, 5, 2, 4, 1, 0, 3, 4, 2, 5, 3, 0, 1, 4, 6, 30, 28, 8, 1, 0, 3, 2, 4, 3, 5, 1, 0, 2, 3];
const PEAK = 25;
const GROUND = 530;
const Since140 = 'In 1.4.0';
const Shipped140 = () => <Status tone="full">{Since140}</Status>;
const Backtest: Page = () => (
  <Slide
    title={
      <>
        Replay every rule on history before it ships
        <Shipped140 />
      </>
    }
    lead="A backtest runs the rule on the tenant it will deploy to and counts the alerts it would have raised. Nothing is written there."
    source="opentide.org/docs/cli/backtest, run against opentide 1.4.1 on an example tenant"
    gap={36}
  >
    <At x={0} y={0} size={28}>
      <b>Alerts a day</b>, lsass-access on <M style={{ fontSize: 26 }}>sentinel-prod</M>, <M style={{ fontSize: 26 }}>--window 30d</M>
    </At>
    {DAYS.map((alerts, day) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: one bar a day
      <Day key={day} day={day} alerts={alerts} />
    ))}
    <div style={{ position: 'absolute', left: 0, right: 0, top: GROUND, height: 3, background: 'var(--ink)' }} />
    <Arrow points={[[0, GROUND - PEAK * 15], [1728, GROUND - PEAK * 15]]} head={false} dashed width={3} />
    <At x={1328} y={GROUND - PEAK * 15 - 50} w={400} align="right" size={28}>
      <b>Budget, 25 on any day</b>
    </At>
    <Stat size={96} value="4.6" label="a day on average, budget 5" style={{ position: 'absolute', left: 0, top: 204 }} />
    <Stat size={96} value={<span className="foe-t">30</span>} label="on the busiest day" style={{ position: 'absolute', left: 480, top: 204 }} />
    <At x={1060} y={196} size={28} style={{ color: 'var(--foe-text)' }}>
      <b>After Patch Tuesday, 8 December</b>
      <br />
      <M style={{ fontSize: 26 }}>CcmExec.exe</M> opens lsass
    </At>
    <At x={0} y={GROUND + 14} style={{ color: 'var(--mut)' }}>
      23 Nov
    </At>
    <At x={15 * 57.6} y={GROUND + 14} style={{ color: 'var(--mut)' }}>
      8 Dec
    </At>
    <At x={1528} y={GROUND + 14} w={200} align="right" style={{ color: 'var(--mut)' }}>
      22 Dec
    </At>
  </Slide>
);
const Day = ({ day, alerts }: { day: number; alerts: number }) => {
  const over = alerts > PEAK;
  return (
    <>
      <i style={{ position: 'absolute', left: day * 57.6 + 4, top: GROUND - alerts * 15, width: 49, height: alerts * 15, borderRadius: '6px 6px 0 0', background: over ? 'var(--foe)' : 'var(--data-1)' }} />
      <At x={day * 57.6 + 4} y={GROUND - alerts * 15 - 35} w={49} align="center" style={{ color: over ? 'var(--foe-text)' : 'var(--ink)', fontWeight: over ? 640 : 400 }}>
        <span className="num">{alerts}</span>
      </At>
    </>
  );
};

const Replay = ({ y, name, of, value, over }: { y: number; name: string; of: number; value: string; over?: boolean }) => (
  <>
    <At x={0} y={y} size={28}>
      {name}
    </At>
    <i style={{ position: 'absolute', left: 0, top: y + 48, width: of * 21, height: 72, borderRadius: 8, background: over ? 'var(--foe)' : 'var(--data-1)' }} />
    <At x={of * 21 + 20} y={y + 56} size={40} style={{ fontWeight: 640, color: over ? 'var(--foe-text)' : undefined }}>
      {value}
    </At>
  </>
);
const EXCLUSION = `exclusions:
  - reason: ConfigMgr reads lsass to patch
    tenant: sentinel-prod
    query: |
      | where InitiatingProcessFileName
          !~ "CcmExec.exe"`;
const Exclusion: Page = () => (
  <Slide
    title={
      <>
        One exclusion, and the busiest day drops to 5
        <Shipped140 />
      </>
    }
    source="opentide.org/docs/cli/backtest, specs/platforms/sentinel-1.0.md, RFC 0025, run against opentide 1.4.1 on an example tenant"
    gap={44}
  >
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: 48 }}>
      <Stat size={88} value="30 days" label="replayed, on sentinel-prod" />
      <Stat size={88} value="137" label="alerts as drafted, 79 replayed" />
      <Stat size={88} value={<span className="foe-t">2 of 30</span>} label="days over budget, then none" />
    </div>
    <div style={{ position: 'absolute', left: 0, top: 206, width: 860, height: 400 }}>
      <At x={425} y={0} w={203} align="center" size={26}>
        <b>Budget, 25</b>
      </At>
      <Replay y={62} name="Busiest day, as drafted" of={30} value="30 alerts" over />
      <Replay y={226} name="Busiest day, replayed" of={5} value="5 alerts" />
      <div style={{ position: 'absolute', left: 25 * 21, top: 44, bottom: 0, width: 3, background: 'var(--ink)' }} />
    </div>
    <Prompt title="The agent adds to the rule" style={{ position: 'absolute', right: 0, top: 206, width: 800 }}>
      <Code lang="yaml" size={26} leading={1.6} inset={28} code={EXCLUSION} />
    </Prompt>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 24, fontSize: 28, lineHeight: 1.35 }}>
      <Hz h="next" />
      <span>Sentinel and Defender take exclusions today. Every platform, with an owner and an expiry, is planned for 1.6.0.</span>
    </div>
  </Slide>
);

const Layer3 = ({ x, name, file, children }: { x: number; name: string; file: string; children: ReactNode }) => (
  <Node x={x} y={0} w={372} h={330} style={{ justifyContent: 'flex-start', gap: 0, padding: '32px 30px' }}>
    <span style={{ fontSize: 40, letterSpacing: '-0.035em' }}>{name}</span>
    <M style={{ marginTop: 6, fontSize: 26, fontWeight: 500 }}>{file}</M>
    <small style={{ marginTop: 'auto', fontSize: 28, lineHeight: 1.35 }}>{children}</small>
  </Node>
);
const Budget: Page = () => (
  <Slide
    title={
      <>
        An alert budget, enforced in CI
        <Shipped140 />
      </>
    }
    lead="An agent can draft fifty rules a day. The budget says how many alerts each may raise, on each tenant. CI holds the line."
    source="opentide.org/docs/usage/concepts/alert-budgets, opentide.org/docs/usage/configuration (backtest.toml, bundled defaults)"
    gap={48}
  >
    <Layer3 x={0} name="The budget" file="[budget]">
      Every rule, on every tenant
    </Layer3>
    <Steps>
      <Step>
        <Arrow points={[[372, 165], [452, 165]]} />
        <Layer3 x={452} name="Overrides" file="[[overrides]]">
          A severity, a platform or a tenant gets its own limits
        </Layer3>
      </Step>
      <Step>
        <Arrow points={[[824, 165], [904, 165]]} />
        <Layer3 x={904} name="Exceptions" file="[[exceptions]]">
          One rule, with a reason, an owner and an expiry
        </Layer3>
      </Step>
      <Step>
        <Arrow points={[[1276, 165], [1356, 165]]} />
        <Node x={1356} y={0} w={372} h={330} kind="now" style={{ justifyContent: 'flex-start', gap: 0, padding: '32px 30px' }}>
          <span style={{ fontSize: 40, letterSpacing: '-0.035em' }}>The gate</span>
          <M style={{ marginTop: 6, fontSize: 26, fontWeight: 500 }}>breach = "error"</M>
          <small style={{ marginTop: 'auto', fontSize: 28, lineHeight: 1.35 }}>Over budget, the check on the pull request fails</small>
        </Node>
      </Step>
    </Steps>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 386, borderTop: '3px solid var(--ink)', paddingTop: 34, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: 48 }}>
      <Stat size={104} value="5" label="alerts a day, on average" />
      <Stat size={104} value="25" label="alerts on the busiest day" />
      <Stat size={104} value="14 days" label="replayed, unless you say more" />
    </div>
  </Slide>
);

const BUDGETS = `[budget]
daily_mean = 5
daily_peak = 25
breach = "error"       # the default, "warning", reports and fails nothing`;
const BACKTEST_RUN = `$ opentide backtest --changed --window 30d
rule                        tenant         status  alerts/day  peak  budget  base  fidelity
--------------------------  -------------  ------  ----------  ----  ------  ----  --------
LSASS access by dump tools  sentinel-prod  over           4.6   30*  5 / 25   new  replayed

error: 1 result over budget
$ echo $?
1`;
const BudgetRun: Page = () => (
  <Slide
    title={
      <>
        CI fails before anyone has to argue about it
        <Shipped140 />
      </>
    }
    source="opentide.org/docs/usage/workflows/ci-cd (backtest on pull requests), run against opentide 1.4.1 on an example tenant, trimmed"
  >
    <Code lang="toml" size={28} leading={1.45} title=".opentide/configurations/backtest.toml" code={BUDGETS} />
    <Code lang="cli" size={28} leading={1.42} title="The check on the pull request" mark="30*" code={BACKTEST_RUN} style={{ marginTop: 24 }} />
  </Slide>
);

const CONTRACT = `contract:
  spec:
    handler_written(e): e is Registry && …
    fodhelper(e): e is Process && …
    bypass: sequence(handler_written,
        fodhelper)
      .within(1h).by(host.name, user.name)
  ensures:
    - exact(bypass)`;
const PROOF = `sentinel  exact(bypass)    refuted  certified

  catches: 30 s apart in one run,
  but in different clock hours

  3590s  registry  host=h1 user=u1
                   event.type=change
  3620s  process   host=h1 user=u1
                   name=fodhelper.exe`;
const Contracts: Page = () => (
  <Slide
    title={
      <>
        A test covers one case.
        <br />A contract covers them all.
      </>
    }
    tag="Then"
    lead="A rule says what its query must detect. opentide proves it on every possible trace of events, or prints the shortest one that slips past."
    source="specifications/rfcs/0040-query-contracts.md, a draft, contract and output from the RFC, trimmed"
    gap={40}
  >
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
      <Code lang="yaml" size={27} leading={1.45} inset={36} title="In the rule, rule::2.1" tag={<Illustrative />} mark="exact(bypass)" code={CONTRACT} style={{ height: 466 }} />
      <Code lang="text" size={27} leading={1.45} inset={36} title="opentide prove" tag={<Illustrative />} code={PROOF} style={{ height: 466 }} />
    </div>
    <p style={{ marginTop: 24, fontSize: 30 }}>A public UAC bypass rule joins on the clock hour, so an attack that straddles the hour is missed. Planned for 2.0.0.</p>
  </Slide>
);

const Client = ({ y, children }: { y: number; children: string }) => (
  <>
    <Node x={0} y={y} w={320} h={98}>
      {children}
    </Node>
    <Arrow points={[[320, y + 49], [380, y + 49]]} head={false} />
  </>
);
const Part2 = ({ children }: { children: string }) => (
  <span style={{ display: 'flex', alignItems: 'center', height: 118, borderTop: '2px solid rgba(255, 255, 255, 0.26)', fontSize: 38, letterSpacing: '-0.03em' }}>{children}</span>
);
const Server: Page = () => (
  <Slide
    title="opentide server: the whole workflow over MCP"
    tag="Then"
    lead="No repository to clone, nothing to install. Any agent connects to one server that keeps the versions, runs every check, test and backtest, and asks a person to approve."
    source="opentide.org/docs/cli/serve, roadmap: opentide server"
    gap={40}
  >
    <At x={0} y={0} size={28}>
      <b>Any MCP client,</b> over HTTPS
    </At>
    <Client y={64}>Claude Code</Client>
    <Client y={198}>Copilot</Client>
    <Client y={332}>Cursor</Client>
    <Client y={466}>A SOC chat bot</Client>
    <Arrow points={[[380, 113], [380, 515]]} head={false} />
    <Arrow points={[[380, 314], [450, 314]]} />
    <Node x={450} y={64} w={800} h={500} kind="main" style={{ justifyContent: 'space-between', gap: 0, padding: '0 40px' }}>
      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 130 }}>
        <span style={{ fontSize: 48, letterSpacing: '-0.04em' }}>opentide server</span>
        <small style={{ fontSize: 26 }}>Same engine as the CLI</small>
      </span>
      <span style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 40 }}>
        <Part2>Versions</Part2>
        <Part2>Review</Part2>
        <Part2>Checks</Part2>
        <Part2>Simulation</Part2>
        <Part2>Backtesting</Part2>
        <Part2>Deploy</Part2>
      </span>
    </Node>
    <Arrow points={[[1250, 314], [1320, 314], [1320, 169], [1388, 169]]} />
    <Arrow points={[[1320, 314], [1320, 459], [1388, 459]]} dashed />
    <Node x={1388} y={84} w={340} h={170}>
      <span style={{ fontSize: 38, letterSpacing: '-0.03em' }}>14 platforms</span>
      <small style={{ fontSize: 28 }}>Deploy, query</small>
    </Node>
    <Node x={1388} y={374} w={340} h={170} kind="out">
      <span style={{ fontSize: 38, letterSpacing: '-0.03em' }}>A git mirror</span>
      <small style={{ fontSize: 28 }}>If you want one</small>
    </Node>
  </Slide>
);

const Service = ({ name, cmd, h, children }: { name: string; cmd: ReactNode; h: Horizon; children: ReactNode }) => (
  <tr>
    <td>{name}</td>
    <td>{children}</td>
    <td>{cmd}</td>
    <td>
      <Hz h={h} />
    </td>
  </tr>
);
const ServerParts: Page = () => (
  <Slide title="Same engine as the CLI, behind one protocol" tag="Then" source="opentide.org/docs/cli/serve, opentide.org/docs/cli/deploy, crates/opentide-workspace (MemoryFs), roadmap: opentide server" gap={48}>
    <Table head={['', 'What the server keeps or runs', 'Command', 'Command status']} cols={['19%', '45%', '22%', '14%']} pad={21} size={30}>
      <Service name="Versions" cmd="Git-compatible" h="then">
        Every change a revision, every revision a diff
      </Service>
      <Service name="Review" cmd={<M>review</M>} h="then">
        Proposals, comments, approvals
      </Service>
      <Service name="Checks" cmd={<M>validate, lint</M>} h="shipped">
        Schema, vocabularies, references, queries
      </Service>
      <Service name="Simulation" cmd={<M>test</M>} h="next">
        Unit tests and synthetic logs
      </Service>
      <Service name="Backtesting" cmd={<M>backtest</M>} h="shipped">
        History, alert budgets
      </Service>
      <Service name="Deploy" cmd={<M>deploy --dry-run</M>} h="shipped">
        Dry run, promotion, deployment state
      </Service>
    </Table>
    <Today>
      <M>opentide serve</M> keeps a workspace warm behind JSON-RPC. The workspace loads from disk or from memory.
    </Today>
  </Slide>
);

// ── Measure ──────────────────────────────────────────────────────────────────
const DividerMeasure: Page = () => (
  <Divider
    title="Measure every model"
    lead="A detection engineering benchmark: real tasks, graded by the engine instead of another model. Any model, any harness, one score."
  />
);

const Given = ({ name, children }: { name: string; children: ReactNode }) => (
  <span style={{ display: 'grid', gridTemplateColumns: '110px 1fr', fontSize: 26, fontWeight: 400, lineHeight: 1.55, letterSpacing: 0 }}>
    <span className="mut">{name}</span>
    <span>{children}</span>
  </span>
);
const Harness = ({ name, children }: { name: string; children: ReactNode }) => (
  <span style={{ background: '#ffffff', borderRadius: 8, padding: '20px 22px' }}>
    <span style={{ display: 'block' }}>{name}</span>
    <small>{children}</small>
  </span>
);
const Graded = ({ children }: { children: ReactNode }) => (
  <span style={{ display: 'flex', alignItems: 'center', height: 66, borderTop: '2px solid rgba(255, 255, 255, 0.26)', fontSize: 28, fontWeight: 500 }}>{children}</span>
);
const Bench: Page = () => (
  <Slide
    title="A benchmark for detection engineering"
    tag="Next"
    lead="Tasks taken from real detection work. Any model attempts them, and the engine grades every answer."
    source="roadmap: detection engineering benchmark"
    gap={48}
  >
    <Node x={0} y={0} w={560} h={580} style={{ justifyContent: 'flex-start', gap: 0, padding: '36px 36px' }}>
      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 40, letterSpacing: '-0.035em' }}>A task</span>
        <Status>Illustrative</Status>
      </span>
      <M style={{ marginTop: 14, fontSize: 24, fontWeight: 400 }}>tune/lsass-access-001</M>
      <span style={{ marginTop: 32, fontSize: 34, fontWeight: 560, lineHeight: 1.3 }}>
        “lsass-access raises 30 alerts on its busiest day. Bring it within budget without losing a true positive.”
      </span>
      <span style={{ marginTop: 'auto' }}>
        <Given name="Repo">
          <M style={{ fontSize: 24 }}>fixtures/soc-small</M>
        </Given>
        <Given name="History">30 days, one tenant</Given>
        <Given name="Budget">Mean 5, peak 25</Given>
      </span>
    </Node>
    <Arrow points={[[560, 290], [690, 290]]} />
    <At x={560} y={244} w={130} align="center">
      the task
    </At>
    <Node x={690} y={70} w={420} h={440} kind="now" style={{ gap: 18, padding: '0 22px' }}>
      <span style={{ padding: '0 10px' }}>
        <span style={{ display: 'block', fontSize: 48, letterSpacing: '-0.04em' }}>Any model</span>
        <small style={{ fontSize: 26 }}>The model under test</small>
      </span>
      <Harness name="Bare">The prompt and the files</Harness>
      <Harness name="With opentide MCP">12 tools, the language server</Harness>
    </Node>
    <Arrow points={[[1110, 290], [1240, 290]]} />
    <At x={1110} y={244} w={130} align="center">
      its answer
    </At>
    <Node x={1240} y={0} w={488} h={580} kind="main" style={{ justifyContent: 'space-between', gap: 0, padding: '36px 36px 32px' }}>
      <span>
        <span style={{ display: 'block', fontSize: 40, letterSpacing: '-0.035em' }}>Graded by the engine</span>
        <small style={{ display: 'block', marginTop: 8, fontSize: 26 }}>No judge model</small>
      </span>
      <span>
        <Graded>Schema, vocabularies</Graded>
        <Graded>Queries, 12 languages</Graded>
        <Graded>Unit tests, synthetic events</Graded>
        <Graded>Backtest against the budget</Graded>
        <Graded>Ground truth</Graded>
      </span>
    </Node>
  </Slide>
);

const Grader = ({ name, h, children }: { name: string; h: Horizon; children: ReactNode }) => (
  <tr>
    <td>{name}</td>
    <td>{children}</td>
    <td>
      <Hz h={h} />
    </td>
  </tr>
);
const Graders: Page = () => (
  <Slide title="No judge model: five graders, one score" tag="Next" source="graders per opentide.org/docs/cli/validate and docs/cli/backtest, roadmap: test">
    <Table head={['Grader', 'What runs it', 'Status']} cols={['44%', '42%', '14%']} pad={24} size={34}>
      <Grader name="Schema, vocabularies" h="shipped">
        <M>validate --strict</M>
      </Grader>
      <Grader name="Queries, 12 languages" h="shipped">
        <M>validate --check queries</M>
      </Grader>
      <Grader name="Unit tests, synthetic events" h="next">
        <M>test</M>
      </Grader>
      <Grader name="Backtest against the budget" h="shipped">
        <M>backtest</M>
      </Grader>
      <Grader name="Ground truth" h="next">
        <M>techniques, coverage</M>
      </Grader>
    </Table>
    <Panel tone="main" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 140, display: 'flex', alignItems: 'center', gap: 40, padding: '0 44px' }}>
      <span style={{ fontSize: 52, fontWeight: 620, letterSpacing: '-0.04em' }}>Score</span>
      <span style={{ fontSize: 38 }}>= graders passed ÷ graders run</span>
    </Panel>
  </Slide>
);

const Big = ({ name, children }: { name: string; children: ReactNode }) => (
  <Row beside="520px 1fr" head={<span className="slide-sub">{name}</span>}>
    <span style={{ fontSize: 38 }}>{children}</span>
  </Row>
);
const Principles: Page = () => (
  <Slide title="Deterministic, held out, pinned, open" tag="Next" source="roadmap: detection engineering benchmark">
    <Rows style={{ ['--row' as string]: '53px' }}>
      <Big name="No judge model">Verdicts come from the engine: deterministic, cheap, repeatable.</Big>
      <Big name="Held-out tasks">Built from real catalogues, with a private split nobody trains on.</Big>
      <Big name="Pinned">Engine version, fixtures and history are fixed in every task.</Big>
      <Big name="Open">Tasks, harness and scores are public. Anyone can submit a run.</Big>
    </Rows>
  </Slide>
);

const Task = ({ track, by, pass, children }: { track: string; by: string; pass: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '290px 1fr 520px', columnGap: 48, alignItems: 'center', height: 198 }}>
    <span className="slide-sub">{track}</span>
    <span style={{ fontSize: 34, lineHeight: 1.32, textWrap: 'balance' }}>“{children}”</span>
    <span>
      <M style={{ display: 'block', fontSize: 26, fontWeight: 600 }}>{by}</M>
      <span style={{ display: 'block', marginTop: 8, fontSize: 28, lineHeight: 1.35, color: 'var(--mut)' }}>{pass}</span>
    </span>
  </div>
);
const TaskHead = () => (
  <div style={{ display: 'grid', gridTemplateColumns: '290px 1fr 520px', columnGap: 48, paddingBottom: 14, borderBottom: '3px solid var(--ink)', fontSize: 26, fontWeight: 640 }}>
    <span>Track</span>
    <span>The task</span>
    <span>Graded by, and passes when</span>
  </div>
);
const TASK_SOURCE = 'roadmap: detection engineering benchmark, first task set, diagnostics per opentide.org/docs/cli/diagnostics';
const TasksOne: Page = () => (
  <Slide title="Six tasks every model should pass" tag="Next" lead="Leading examples from the first task set. The first three: intel to chain, translate, fix." source={TASK_SOURCE} gap={36}>
    <TaskHead />
    <Rows style={{ ['--row' as string]: '0px', borderTop: 0 }}>
      <Task track="Intel to chain" by="validate --strict, truth" pass="The chain is valid, maps to T1003.001, and the hidden tests fire.">
        Read this report on LSASS dumping with comsvcs.dll. Write the threat, the objective and the rule.
      </Task>
      <Task track="Translate" by="validate, test" pass="All three queries parse and agree on every test event.">
        Port this Sentinel rule to Splunk and Elastic.
      </Task>
      <Task track="Fix" by="validate --json" pass="Zero errors, no new findings, and the smallest diff.">
        Make this repository validate clean.
      </Task>
    </Rows>
  </Slide>
);
const TasksTwo: Page = () => (
  <Slide title="Written like a ticket, graded like a build" tag="Next" lead="The other three: tune, test, find the gap." source={TASK_SOURCE} gap={36}>
    <TaskHead />
    <Rows style={{ ['--row' as string]: '0px', borderTop: 0 }}>
      <Task track="Tune" by="backtest, test" pass="Within budget, and every alert case still fires.">
        lsass-access raises 30 alerts on its busiest day. Bring it within budget without losing a true positive.
      </Task>
      <Task track="Test" by="test, mutation" pass="The events are valid, and a mutated rule fails at least one of them.">
        Write three events that must fire this rule, and three near-misses that must not.
      </Task>
      <Task track="Find the gap" by="coverage, graph" pass="Exact match with the ground truth.">
        Which objectives in this catalogue have no rule on Linux?
      </Task>
    </Rows>
  </Slide>
);

const TASK = `[task]
id     = "tune/lsass-access-001"
track  = "tune"
engine = "1.4.1"
prompt = """
lsass-access raises 30 alerts on its busiest
day. Bring it within budget without losing
a true positive.
"""`;
const TASK_GRADE = `[given]
repo    = "fixtures/soc-small"
rule    = "objects/rules/lsass-access.yaml"
history = "30d"

[grade]
validate   = "strict"
tests      = "all"
daily_mean = 5
daily_peak = 25
max_diff   = 10`;
const TaskFile: Page = () => (
  <Slide
    title="One task, end to end"
    tag="Next"
    lead="The model gets the prompt and the fixtures. The engine has the last word."
    source="roadmap: detection engineering benchmark, the task format is illustrative"
    gap={44}
  >
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
      <Code lang="toml" size={26} leading={1.58} inset={36} title="tasks/tune/lsass-access-001.toml" tag={<Illustrative />} code={TASK} style={{ height: 570 }} />
      <Code lang="toml" size={26} leading={1.58} inset={36} title="The same file, continued" tag={<Illustrative />} mark="max_diff   = 10" code={TASK_GRADE} style={{ height: 570 }} />
    </div>
    <p style={{ marginTop: 28, fontSize: 32 }}>Every field maps to something the engine does.</p>
  </Slide>
);

const RUN = `$ opentide bench run --task tune/lsass-access-001 \\
    --harness mcp
→ model-a · harness mcp · 9 tool calls · 47 s

  ✓ validate --strict    0 findings
  ✓ tests                3 / 3 cases pass
  ✓ backtest             mean 2.6 · peak 5
  ✗ diff                 14 lines · max 10

✗ 3 of 4 graders · score 0.75
→ runs/2026-12-08/model-a/tune-lsass-access-001/`;
const TaskRun: Page = () => (
  <Slide
    title="A partial score with a reason, not a vibe"
    tag="Next"
    source="roadmap: detection engineering benchmark, the run output is illustrative"
    mainStyle={{ display: 'grid', gridTemplateColumns: '1080px 1fr', gap: 72 }}
  >
    <Code lang="cli" size={30} leading={1.82} title="opentide bench" tag={<Illustrative />} mark="diff                 14 lines · max 10" code={RUN} style={{ height: 726 }} />
    <div>
      <p className="slide-sub" style={{ marginBottom: 26 }}>
        Every run keeps
      </p>
      <Rows style={{ ['--row' as string]: '56px' }}>
        <Row head={<span style={{ fontSize: 38 }}>Its trace</span>}>Each tool call the model made, in order.</Row>
        <Row head={<span style={{ fontSize: 38 }}>Its diff</span>}>Exactly what it changed in the repository.</Row>
        <Row head={<span style={{ fontSize: 38 }}>Its verdicts</span>}>One per grader, straight from the engine.</Row>
      </Rows>
    </div>
  </Slide>
);

// Scores 0 to 1, on the four steps of the chart ramp.
const Score = ({ v, overall }: { v: number; overall?: boolean }) => {
  const step = v >= 0.75 ? 0 : v >= 0.5 ? 1 : v >= 0.35 ? 2 : 3;
  return (
    <span
      className="num"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: 98,
        borderRadius: 8,
        marginLeft: overall ? 16 : 0,
        background: ['var(--data-1)', 'var(--data-2)', 'var(--data-3)', 'var(--data-rest)'][step],
        color: step < 2 ? '#ffffff' : 'var(--ink)',
        fontSize: overall ? 40 : 32,
        fontWeight: overall ? 660 : 560,
      }}
    >
      {v.toFixed(2).replace(/^0/, '')}
    </span>
  );
};
const BOARD = { display: 'grid', gridTemplateColumns: '400px repeat(6, 1fr) 210px', columnGap: 8, alignItems: 'center' };
const Run = ({ name, harness, chain, translate, fix, tune, test, gap, overall }: { name: string; harness: string; chain: number; translate: number; fix: number; tune: number; test: number; gap: number; overall: number }) => (
  <div style={{ ...BOARD, marginTop: 8 }}>
    <span style={{ lineHeight: 1.2 }}>
      <span style={{ display: 'block', fontSize: 34, fontWeight: 620, letterSpacing: '-0.025em' }}>{name}</span>
      <span style={{ fontSize: 26, color: 'var(--mut)' }}>{harness}</span>
    </span>
    <Score v={chain} />
    <Score v={translate} />
    <Score v={fix} />
    <Score v={tune} />
    <Score v={test} />
    <Score v={gap} />
    <Score v={overall} overall />
  </div>
);
const Leaderboard: Page = () => (
  <Slide
    title="A leaderboard for detection engineering"
    tag="Then"
    lead="Scores per track, per model, per harness."
    source="roadmap: detection engineering benchmark, scores are illustrative, no runs published yet"
    gap={48}
  >
    <div style={{ ...BOARD, fontSize: 26, fontWeight: 640, textAlign: 'center', paddingBottom: 8 }}>
      <Status style={{ justifySelf: 'start' }}>Illustrative scores</Status>
      <span>Chain</span>
      <span>Translate</span>
      <span>Fix</span>
      <span>Tune</span>
      <span>Test</span>
      <span>Gap</span>
      <span style={{ marginLeft: 16 }}>Overall</span>
    </div>
    <Run name="Model A" harness="With opentide MCP" chain={0.82} translate={0.91} fix={0.97} tune={0.64} test={0.71} gap={0.93} overall={0.83} />
    <Run name="Model B" harness="With opentide MCP" chain={0.76} translate={0.88} fix={0.95} tune={0.58} test={0.66} gap={0.9} overall={0.79} />
    <Run name="Model A" harness="Bare" chain={0.41} translate={0.52} fix={0.38} tune={0.22} test={0.35} gap={0.47} overall={0.39} />
    <Run name="Model B" harness="Bare" chain={0.37} translate={0.49} fix={0.33} tune={0.18} test={0.3} gap={0.44} overall={0.35} />
    <div style={{ ...BOARD, marginTop: 24 }}>
      <span style={{ lineHeight: 1.2 }}>
        <span style={{ display: 'block', fontSize: 34, fontWeight: 620, letterSpacing: '-0.025em' }}>Your model</span>
        <span style={{ fontSize: 26, color: 'var(--mut)' }}>Any harness</span>
      </span>
      <span style={{ gridColumn: 'span 7', display: 'flex', alignItems: 'center', height: 98, padding: '0 36px', borderRadius: 8, background: 'var(--sun)' }}>
        <M style={{ fontSize: 30, fontWeight: 600 }}>opentide bench run --suite all --harness &lt;yours&gt;</M>
      </span>
    </div>
  </Slide>
);

const Overall = ({ name, of, value, bare }: { name: string; of: number; value: string; bare?: boolean }) => (
  <div style={{ marginTop: 14 }}>
    <span style={{ fontSize: 28, color: 'var(--mut)' }}>{name}</span>
    <span style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 6 }}>
      <i className={`bar ${bare ? 'd3' : ''}`} style={{ width: of * 800, height: 76 }} />
      <b className="num" style={{ fontSize: 44 }}>
        {value}
      </b>
    </span>
  </div>
);
const Uses: Page = () => (
  <Slide
    title="How much does the engine add to a model?"
    tag="Then"
    source="roadmap: detection engineering benchmark, scores are illustrative, no runs published yet"
    mainStyle={{ display: 'grid', gridTemplateColumns: '880px 1fr', gap: 88 }}
  >
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <p className="slide-sub">Model A, overall</p>
        <Status>Illustrative scores</Status>
      </div>
      <Overall name="With opentide MCP" of={0.83} value=".83" />
      <Overall name="Bare" of={0.39} value=".39" bare />
      <p className="slide-sub" style={{ marginTop: 52 }}>
        Model B, overall
      </p>
      <Overall name="With opentide MCP" of={0.79} value=".79" />
      <Overall name="Bare" of={0.35} value=".35" bare />
    </div>
    <div>
      <p className="slide-sub" style={{ marginBottom: 26 }}>
        What the scores are for
      </p>
      <Rows style={{ ['--row' as string]: '44px' }}>
        <Use>Choose the model your SOC runs on.</Use>
        <Use>Prove that a fine-tune is better.</Use>
        <Use>Catch a regression when a model updates.</Use>
        <Use>Publish a score anyone can rerun.</Use>
      </Rows>
    </div>
  </Slide>
);
const Use = ({ children }: { children: ReactNode }) => <div style={{ fontSize: 38, lineHeight: 1.25, letterSpacing: '-0.02em' }}>{children}</div>;

// ── Share ────────────────────────────────────────────────────────────────────
const DividerShare: Page = () => (
  <Divider
    title="Speak the CTI language"
    lead="Detections are intelligence. opentide already publishes them to MISP; OpenCTI, STIX 2.1 and TAXII 2.1 come later, in both directions."
  />
);

const Spoke = ({ x, y, name, h, children }: { x: number; y: number; name: string; h: Horizon; children: ReactNode }) => (
  <Node x={x} y={y} w={568} h={262} kind={h === 'shipped' ? undefined : 'out'} style={{ gap: 14, padding: '0 36px' }}>
    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontSize: 44, letterSpacing: '-0.035em' }}>{name}</span>
      <Hz h={h} />
    </span>
    <small style={{ fontSize: 26, lineHeight: 1.45 }}>{children}</small>
  </Node>
);
const Cti: Page = () => (
  <Slide
    title="One object, every CTI platform, and back"
    lead="A Tide object is a threat, an objective or a rule, with an ontology and a taxonomy: the shape CTI platforms lack for detections."
    source="opentide.org/docs/cli/share, specifications/rfcs/0005-sharing-system, roadmap: OpenCTI, STIX 2.1, TAXII 2.1"
    gap={44}
  >
    <Spoke x={0} y={0} name="MISP" h="shipped">
      <M style={{ fontSize: 24 }}>opentide share</M>, one Event per object
      <br />
      Upstream MISP object “opentide”
      <br />
      TLP ceiling per destination
    </Spoke>
    <Spoke x={0} y={322} name="OpenCTI" h="then">
      An <M style={{ fontSize: 24 }}>[[opencti]]</M> block in <M style={{ fontSize: 24 }}>sharing.toml</M>
      <br />
      Foreseen by RFC 0005
    </Spoke>
    <Spoke x={1160} y={0} name="STIX 2.1" h="then">
      Bundles that carry the object intact
      <br />
      ATT&amp;CK as attack-pattern refs
    </Spoke>
    <Spoke x={1160} y={322} name="TAXII 2.1" h="then">
      Collections to publish to
      <br />
      and to subscribe from
    </Spoke>
    <Node x={676} y={182} w={376} h={220} kind="main" style={{ alignItems: 'center', textAlign: 'center' }}>
      <span style={{ fontSize: 44, letterSpacing: '-0.035em' }}>A Tide object</span>
      <small>Out and back, identity kept</small>
    </Node>
    <Arrow points={[[676, 292], [622, 292], [622, 131], [568, 131]]} />
    <Arrow points={[[622, 292], [622, 453], [568, 453]]} dashed />
    <Arrow points={[[1052, 292], [1106, 292]]} head={false} />
    <Arrow points={[[1106, 292], [1106, 131], [1160, 131]]} dashed />
    <Arrow points={[[1106, 292], [1106, 453], [1160, 453]]} dashed />
  </Slide>
);

const OBJECT = `name: LSASS access by dump tools
metadata:
  schema: rule::1.1
  tlp: clear
techniques: [T1003.001]
detection_model: 0a4c1f52-…`;
const Sharing: Page = () => (
  <Slide
    title="Three principles from RFC 0005 carry over"
    source="opentide.org/docs/cli/share, specifications/rfcs/0005-sharing-system"
    mainStyle={{ display: 'grid', gridTemplateColumns: '800px 1fr', gap: 88 }}
  >
    <Code lang="yaml" size={36} leading={2.3} title="A Tide object" mark="tlp: clear" code={OBJECT} style={{ height: 726 }} />
    <Rows style={{ ['--row' as string]: '0px' }}>
      <Principle now="A document transport,">not a field mapper</Principle>
      <Principle now="TLP decides">what leaves</Principle>
      <Principle now="Sharing">is not deployment</Principle>
    </Rows>
  </Slide>
);
const Principle = ({ now, children }: { now: string; children: ReactNode }) => (
  <div style={{ height: 240, display: 'flex', flexDirection: 'column', justifyContent: 'center', fontSize: 60, lineHeight: 1.12, letterSpacing: '-0.045em' }}>
    <span style={{ fontWeight: 640 }}>{now}</span>
    <span className="mut">{children}</span>
  </div>
);

const Layer = ({ name, now, children }: { name: string; now: ReactNode; children?: ReactNode }) => (
  <tr>
    <td>
      <span style={{ fontSize: 36, letterSpacing: '-0.03em' }}>{name}</span>
    </td>
    <td>{now}</td>
    <td>{children}</td>
  </tr>
);
const Ecosystem: Page = () => (
  <Slide title="One spec. One engine. A whole tool chain." source="github.com/opentidehq, opentide.org/docs, roadmap, December 2026" gap={44}>
    <Table head={['', <Hz key="now" h="shipped" />, <Status key="next">On the roadmap</Status>]} cols={['17%', '51%', '32%']} pad={18} size={30}>
      <Layer name="Who" now="Detection engineers, analysts, Claude Code, Copilot, Cursor, any MCP client" />
      <Layer name="Interfaces" now="CLI, MCP, language server, VS Code, TUI, SDKs for Python, Rust and npm">
        opentide server
      </Layer>
      <Layer name="Engine" now="Validate, lint, query, backtest, deploy, share">
        Test, prove, bench
      </Layer>
      <Layer name="Runtime" now="14 platforms">
        <span style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          Orchestrator, open EDR
          <Hz h="exploring" />
        </span>
      </Layer>
      <Layer name="Exchange" now="MISP">
        OpenCTI, STIX 2.1, TAXII 2.1
      </Layer>
    </Table>
    <Panel tone="main" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 108, display: 'grid', gridTemplateColumns: '254px 1fr auto', alignItems: 'center', padding: '0 40px' }}>
      <span style={{ fontSize: 44, fontWeight: 620, letterSpacing: '-0.035em' }}>Spec</span>
      <span style={{ fontSize: 32, fontWeight: 560 }}>Threat, objective, rule, vocabularies, RFCs</span>
      <M style={{ fontSize: 26 }}>opentidehq/specifications</M>
    </Panel>
  </Slide>
);

// ── Close ────────────────────────────────────────────────────────────────────
const When = ({ name, sub, children }: { name: string; sub: string; children: ReactNode }) => (
  <div>
    <p style={{ fontSize: 60, fontWeight: 620, lineHeight: 1, letterSpacing: '-0.05em' }}>{name}</p>
    <p style={{ margin: '12px 0 26px', fontSize: 28, color: 'var(--mut)' }}>{sub}</p>
    <Rows style={{ ['--row' as string]: '18px' }}>{children}</Rows>
  </div>
);
const Item = ({ children }: { children: ReactNode }) => <div style={{ fontSize: 30, lineHeight: 1.3, letterSpacing: '-0.01em' }}>{children}</div>;
const Horizons: Page = () => (
  <Slide title="Now, next, then" source="pypi.org/project/opentide, CHANGELOG.md, RFCs 0025, 0039 and 0040 (drafts), roadmap, December 2026">
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: 64 }}>
      <When name="Now" sub="opentide 1.4.1, shipped">
        <Item>One Rust core: pip, cargo, npm</Item>
        <Item>14 platforms, 12 query languages</Item>
        <Item>Agentic DE: MCP, skills, LSP</Item>
        <Item>Query every tenant, share to MISP</Item>
        <Item>Backtesting and alert budgets</Item>
      </When>
      <When name="Next" sub="What we build first">
        <Item>1.5.0: Sigma and S1QL checked offline</Item>
        <Item>1.6.0: exclusions on every platform</Item>
        <Item>The orchestrator</Item>
        <Item>Test runner and synthetic logs</Item>
        <Item>The detection engineering benchmark</Item>
      </When>
      <When name="Then" sub="Once the engine can prove">
        <Item>2.0.0: query contracts, environments</Item>
        <Item>opentide server</Item>
        <Item>OpenCTI, STIX 2.1, TAXII 2.1</Item>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 30, lineHeight: 1.3 }}>
          An open EDR
          <Hz h="exploring" />
        </div>
      </When>
    </div>
    <Panel tone="sun" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 132, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 44px' }}>
      <span className="slide-sub">Every agent and model, measured against one spec</span>
      <span style={{ fontSize: 30 }}>Open tasks, open scores</span>
    </Panel>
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
    lead={
      <>
        opentide: the architecture of detection engineering.
        <br />
        Sense, prove, measure, share.
      </>
    }
    links={['opentide.org', 'github.com/opentidehq']}
  />
);

// ── Deck ─────────────────────────────────────────────────────────────────────
export const meta: SlideMeta = {
  title: 'opentide horizon — the architecture of detection engineering',
  createdAt: '2026-12-03T11:01:11.278Z',
  theme: 'opentide',
};

export const notes: (string | undefined)[] = [
  // Opening
  `This is where opentide goes after 1.4.1. Not a feature list: an architecture.
Four directions. Sense: see across every platform. Prove: evidence before anything reaches production. Measure: a benchmark that scores any model at detection engineering. Share: detections as intelligence.
Agentic detection engineering is not on this roadmap because it already ships: agents drive opentide today over MCP, with skills and the language server.
Behind the title: a current of events, with red threats loose in it. At the end of the deck they are caught.
Everything tagged "Illustrative" on these slides is a design, not shipped software. Next, Then and Exploring are plans. Everything tagged "In 1.4.1" or "In 1.4.0" is real and you can run it today.`,
  // Foundation
  `Start with what exists, because every bet stands on it.
One Rust core shipped with 1.0.0 on 25 November, on PyPI, crates.io and npm. 1.1.0, 1.2.0, 1.3.0 and 1.4.0 followed within the month, and 1.4.1 is the release of 19 December. Fourteen platforms. Twelve query languages the language server checks as you type. Twelve MCP tools. Agentic detection engineering already runs on this: agents draft, validate and deploy through the engine today.`,
  // Unlocks
  `Each roadmap item has a foundation already running.
opentide query on every tenant is the orchestrator's first move. Backtest replays a rule on its tenants and holds the count to a budget: a verdict on noise that a benchmark can grade. visibility.toml and the language server catalogs are what synthetic logs are made from. serve and the MCP server are the core of opentide server. Every query is already parsed offline in twelve languages, which is where query contracts start. And share to MISP is the base for OpenCTI, STIX and TAXII.
We are not starting from slides. We are extending an engine.`,
  `In the loop, a person approves every step, and the work moves when they get to it. The checks take minutes; the waiting takes days.
Click: opentide today. Agents write the change. On each pull request, validation, lint, the live query check, the backtest and the staging deploy run without anyone. Only the merge waits for a person, and after it the production deploy runs and reads each rule back from the tenant. A team that wants a second stop can add reviewers to its production environment.
Click: above the loop, which is where we are going, end to end. It does not ship today. A person sets the limits, such as the alert budget and who may deploy where, and only the exceptions come up. Everything on this roadmap serves that move: each thing the engine can prove is one less thing a person has to stop and check.`,
  // Map
  `Four directions, eight bets.
Sense: the orchestrator, and further out an open EDR.
Prove: a test runner, query contracts, and opentide server, which puts all of that behind MCP. Backtesting is the filled tag: it was a bet on this map, and it shipped in 1.4.0.
Measure: a detection engineering benchmark.
Share: CTI exchange beyond MISP.
Underneath all of it, the same two layers: the engine, and the spec. Threat, objective, rule; an ontology and a taxonomy, versioned. That is why eight bets can still be one product.`,
  // Divider sense
  `Chapter one: sense. Today opentide writes and deploys detections. Next it reads back what they find, across every platform.`,
  // Orchestrator
  `The orchestrator is a new Rust service, and it is the first thing we build.
Left: the platforms you already connect. Twelve of them have a query runner in 1.4.1, and eleven a backtest.
Middle: the stages. Schedule hunts, rules and backtests on a clock. Fan out to every tenant in parallel with retries. Normalise rows into entities: host, user, IP, hash, process. Aggregate them into signals scored by entity and objective. Expose them over MCP and an API.
Right: what comes out. Signals by entity in yellow, then hunting leads, nightly backtests, and coverage telemetry: which objectives actually fire.
The bottom line is what runs today: the connectors, the multi-tenant query and the backtest. A person or CI starts them. The orchestrator is the service that runs them continuously.`,
  // Converge
  `Why aggregation matters. Each dot is a hit from some rule on some platform. One by one, they are noise.
Click: six of them turn red. They are the same host, on four platforms: Defender, Sentinel, CrowdStrike, Splunk.
Click: the window. One host, wks-0412, forty minutes. No single rule sees that. The orchestrator does, and that is the yellow label: caught. It moves with us to the next page.`,
  // One signal
  `The same label, now on the signal it became. The orchestrator sees it because it normalises to entities and every rule already knows its objective and techniques.
This is the output: one signal, two objectives, two techniques, a score, and a hunt lead. Illustrative, but every field comes from objects you already write.`,
  // Open EDR
  `And a sensor of our own. This one is exploring, an opportunity under the opentide project, not a commitment.
The idea: a lightweight Rust agent, ETW on Windows, eBPF on Linux, Endpoint Security on macOS, and a central server for policy, telemetry and rule deployment.
What makes it different is the right-hand column. Rules come from the same spec. Telemetry has a schema declared in visibility.toml from day one, so tests, backtests and synthetic logs work immediately. And the orchestrator queries it like any other platform.`,
  // Divider prove
  `Chapter two: prove it before it ships. This is the chapter that keeps agentic detection engineering in check.`,
  // Unit tests
  `Detections get unit tests. A rule carries its cases: events that must fire it, events that must not.
The runner injects them through the platform's own ingestion into a test tenant, runs the rule's query, and asserts the verdict.`,
  // Test run
  `Look at the third case. Defender's own scan opening lsass fires the rule: a false positive, caught before review, not by an analyst at 3 a.m.
Illustrative: the command and the tests block are the design. The rest of the file is rule::1.1 as it is today. RFC 0012 is a draft of a new rule layout, and it has no tests block either, so the shape is still open for comments.`,
  // Synthetic logs
  `Who writes the test events? An agent. And this is close, because the inputs exist in 1.4.1.
One: visibility.toml declares the dataset and its typed columns. Two: the language server already knows every table, column and type it supports. Three: the objective's signal says what behaviour to produce.
The agent writes the event a real sensor would emit, and the engine checks it before injection: columns exist, types match, the rule fires and the near-miss does not.`,
  // Synthetic event
  `Here it is in files. Left, the dataset as you declare it in 1.4.1. Right, the event the agent writes from it. Follow the two marked columns, FileName and ProcessCommandLine, from the schema to the event.
That is the difference between synthetic logs and made-up logs: the schema.`,
  // Backtest
  `Unit tests tell you the rule can fire. Backtesting tells you how often it will. This one has shipped: opentide backtest, in 1.4.0.
It replays the rule on the tenant it will deploy to, with the platform's own schedule and grouping, over whole days. It counts alerts, not rows, and it writes nothing to the tenant.
Here: thirty days, 137 alerts, 4.6 a day on average. That is within the budget of 5. But the busiest day has 30, against 25.
The red bars are the two days after Patch Tuesday, 8 December: CcmExec opening lsass. An average hides a day like that. The peak does not.
The numbers are what opentide 1.4.1 printed for an example tenant.`,
  // Exclusion
  `The agent adds an exclusion to the rule's Sentinel block, for this tenant and with a reason, and runs the backtest again. The busiest day drops to 5, and 137 alerts become 79. This is a real run on the same example tenant.
Bottom line: Sentinel and Defender blocks take exclusions today. RFC 0025 is a draft that gives every platform the same short form, with an owner and an expiry. It is planned for 1.6.0.`,
  // Budget
  `This is the slide for anyone worried about agents flooding the SOC.
An agent can draft fifty rules a day. Your analysts cannot triage fifty noisy rules. So the limit becomes a file in the repository, backtest.toml, and it applies to each rule on each tenant.
Start from the budget. Click: overrides change it for a severity, a platform or a tenant, in file order. Click: an exception lifts it for one rule, with a reason, an owner and a date it ends. Click: the gate. With breach set to error, a rule over budget fails the check.
Below, the defaults that ship: 5 alerts a day on average, 25 on the busiest day, over 14 days.
A pull request cannot raise its own budget: CI reads the file from the base branch.`,
  // Budget run
  `Here it is in files. The mean is within budget, the peak is not, so CI fails, exit 1, before anyone has to argue about it. The star marks the limit that broke.
The bundled default only warns. One line, breach = error, turns the gate on. setup ci writes the step for you, one per platform that can backtest.
This is how agentic detection engineering stays in check: not by slowing agents down, but by giving them a budget they cannot exceed.`,
  // Contracts
  `Tests and backtests look at events you have. A contract looks at every trace of events there could be.
Left: a few lines in the rule say what the query must detect. Here, a registry write under the ms-settings handler, then fodhelper starting, same host and user, within an hour. The contract says exact: every bypass raises an alert, and every alert is a bypass.
Right: the RFC's own result for a public Azure Sentinel rule. It joins on the clock hour, so two events thirty seconds apart, either side of the hour, never alert. The prover prints that trace.
This is a draft, RFC 0040, planned for 2.0.0. Its first layer, one representation that every query lowers to, is RFC 0045, accepted on 23 December. None of it is in a release yet.`,
  // Server
  `opentide server closes the prove chapter, because it puts all of it behind one protocol.
Today you need a repository, a CLI and CI. Many teams, especially the ones that would benefit most, do not want that.
The server gives any MCP client the whole workflow: versions, review, checks, simulation, backtesting, deploy. Same engine as the CLI. A git mirror if you want one.`,
  // Server parts
  `Part by part. Checks, backtesting and deploy ship today, simulation comes next, versions and review come with the server.
The foundation exists: opentide serve keeps a workspace warm behind JSON-RPC, and the workspace can already load from memory instead of disk. The server is that engine with storage, identity and review around it.`,
  // Divider measure
  `Chapter three: measure. Agents already do detection engineering on opentide. The next question is which model does it well, and how you would know.`,
  // Bench
  `The benchmark, in one picture.
Left, a task. It reads like a ticket: lsass-access raises 30 alerts on its busiest day, bring it within budget without losing a true positive. It comes with fixtures: a small repository, thirty days of history, a budget.
Middle, the model under test. Any model, in two harnesses: bare, with only the prompt and the files, or with opentide's MCP tools and the language server.
Right, the graders. This is what makes it different from most AI benchmarks: no judge model. The engine grades.`,
  // Graders
  `Schema and vocabularies, queries in twelve languages, and since 1.4.0 the backtest: shipped. Unit tests come with chapter two, and ground truth comes with the tasks.
The score is simple: graders passed over graders run, per task, per track, per harness.`,
  // Principles
  `Four principles: deterministic, held out, pinned, open.
The verdicts come from the engine, a private split stays out of training, every task fixes its engine version, fixtures and history, and anyone can submit a run.`,
  // Tasks one
  `Six leading examples from the first task set, one per track. The first three.
Intel to chain: read a report on LSASS dumping with comsvcs, write threat, objective and rule. Graded by validate strict and by ground truth: the technique must be T1003.001, and hidden tests must fire.
Translate: port a Sentinel rule to Splunk and Elastic. All three must parse, and agree on every test event.
Fix: make a broken repository validate clean, with the smallest diff and no new findings.`,
  // Tasks two
  `Tune: the slide you saw in chapter two, as a task. Under budget, no lost true positive.
Test: write events that fire and near-misses that do not. We mutate the rule to check the tests actually test something.
Find the gap: a coverage question with one right answer.
Every one of these is graded by a command that exists or is on this roadmap. Nothing is graded by opinion.`,
  // Task file
  `One task end to end. Illustrative format, but every field maps to something the engine does.
The task file, in two halves: an id, a track, the engine version it is pinned to and the prompt; then the fixtures and the grade block, whose daily_mean and daily_peak are the two limits of backtest.toml. Remember the last line: a diff of ten lines at most.`,
  // Task run
  `A run. The model used nine tool calls. Validate is clean, tests pass, the backtest is under budget. But the diff is fourteen lines against a maximum of ten, so it scores 0.75.
That is the point: a partial score with a reason, not a vibe.
Every run keeps its trace, its diff and its verdicts, so anyone can replay it.`,
  // Leaderboard
  `And a leaderboard. These numbers are illustrative: no runs are published yet.
Rows are a model and a harness; columns are the six tracks. The darker the cell, the higher the score.
The yellow row is the invitation: run the suite on your model, with your harness.`,
  // Uses
  `The first question we expect it to answer is how much the engine adds: the same model with opentide's MCP tools against the same model bare. Illustrative scores again.
Four uses: choose the model your SOC runs on, prove a fine-tune is better, catch a regression when a vendor updates a model, and publish a score anyone can rerun.`,
  // Divider share
  `Chapter four: speak the CTI language. Detections are intelligence, and CTI platforms have no good shape for them. We do.`,
  // CTI
  `MISP is shipped: opentide share publishes one Event per object, carrying the upstream opentide MISP object, with a TLP ceiling per destination.
The dashed lines come later: OpenCTI, which RFC 0005 already foresaw as an [[opencti]] block. STIX 2.1 bundles that carry the object intact with ATT&CK as attack-pattern references. TAXII 2.1 collections, to publish and to subscribe.`,
  // Sharing
  `Three principles from RFC 0005 carry over: a document transport, not a field mapper; TLP decides what leaves; sharing is not deployment.
The ambition: opentide becomes the standard way detection content travels between organisations.`,
  // Ecosystem
  `Put together, this is the architecture. Left, what ships in 1.4.1. Right, what is on the roadmap.
Who: engineers, analysts and any MCP client. Interfaces: CLI, MCP, language server, VS Code, TUI, SDKs, and the server. Engine: validate, lint, query, backtest, deploy, share, plus test, prove and the benchmark. Runtime: fourteen platforms, the orchestrator, perhaps an EDR. Exchange: MISP, then OpenCTI, STIX and TAXII.
Underneath, one spec. That is what keeps an ecosystem this wide coherent.`,
  // Horizons
  `Now, next, then.
Now is shipped: the Rust core, the platforms and languages, agentic detection engineering over MCP with skills and the language server, query on every tenant, MISP, and since 1.4.0 backtesting with alert budgets.
Next is what we build first. Two releases are planned: 1.5.0, where Sigma and SentinelOne's S1QL are checked offline, and 1.6.0, with exclusions on every platform. The orchestrator, the test runner with synthetic logs, and the detection engineering benchmark have no release number yet.
Then, once the engine can prove what it ships: 2.0.0, planned with query contracts and environments, which are both draft RFCs; opentide server, the CTI standards, and an open EDR we are exploring.
North star: every agent and every model measured against one spec, with open tasks and open scores.`,
  // End
  `Agents write the queries. The spec keeps them aligned. The same current as on the cover, with its threats caught, in yellow.
opentide: the architecture of detection engineering. Sense, prove, measure, share. Thank you.`,
];

export default [
  Opening,
  Foundation,
  Unlocks,
  MachineSpeed,
  Map,
  // Sense
  DividerSense,
  Orchestrator,
  Converge,
  OneSignal,
  OpenEdr,
  // Prove
  DividerProve,
  UnitTests,
  TestRun,
  SynthLogs,
  SynthEvent,
  Backtest,
  Exclusion,
  Budget,
  BudgetRun,
  Contracts,
  Server,
  ServerParts,
  // Measure
  DividerMeasure,
  Bench,
  Graders,
  Principles,
  TasksOne,
  TasksTwo,
  TaskFile,
  TaskRun,
  Leaderboard,
  Uses,
  // Share
  DividerShare,
  Cti,
  Sharing,
  Ecosystem,
  // Close
  Horizons,
  End,
] satisfies Page[];
