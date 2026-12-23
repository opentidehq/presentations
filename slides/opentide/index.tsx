import { type DesignSystem, type Page, type SlideMeta, Step, Steps } from '@open-slide/core';
import type { ReactNode } from 'react';
import carbonBlack from '@assets/platforms/carbon-black.svg';
import crowdstrike from '@assets/platforms/crowdstrike.svg';
import defender from '@assets/platforms/defender.svg';
import harfanglab from '@assets/platforms/harfanglab.png';
import sentinel from '@assets/platforms/sentinel.svg';
import sentinelone from '@assets/platforms/sentinelone.svg';
import splunk from '@assets/platforms/splunk.svg';
import { Arrow, At, Close, Code, Cover, Divider, M, Mark, Node, Panel, Prompt, Row, Rows, Slide, Stat, Status, Table } from '../../kit';
import qrOpentide from './assets/qr-opentide-org.svg';

// The founding deck: the engine behind agentic detection engineering (October 2026).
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

// ── Opening ──────────────────────────────────────────────────────────────────
const Opening: Page = () => (
  <Cover
    size={148}
    title={
      <>
        The engine behind <span className="sun-t">agentic</span> detection engineering
      </>
    }
    lead="Spec-driven development for detection engineering: an ontology and a taxonomy, an engine you pin, and threat-aligned detections that ship fast."
    meta="opentide.org, October 2026"
  />
);

const Thesis: Page = () => (
  <Slide source="opentide.org" mainStyle={{ display: 'grid', gridTemplateColumns: '960px 1fr', gap: 112, alignItems: 'center' }}>
    <div>
      <p style={{ fontSize: 62, fontWeight: 600, lineHeight: 1.12, letterSpacing: '-0.042em' }}>
        opentide is spec-driven development for detection engineering: an ontology and a taxonomy that keep every detection
        threat-aligned, maintainable and fast to ship, with or without agents.
      </p>
      <p style={{ marginTop: 44, lineHeight: 1.45, color: 'var(--mut)' }}>
        Strict validation, a deployment pipeline, modern DevOps workflows and agent-native constructs, on an object graph that scales
        with you.
      </p>
    </div>
    <Rows>
      <Row head="Why it matters">The gap, five failure modes, new economics</Row>
      <Row head="What opentide is">Spec, object graph, engine, platforms</Row>
      <Row head="Why we re-released it">From submodule to CLI, built for agents</Row>
      <Row head="Agentic detection engineering">The loop, a worked example, guardrails</Row>
      <Row head="What comes next">Velocity, roadmap, north star</Row>
    </Rows>
  </Slide>
);

// ── Why it matters ───────────────────────────────────────────────────────────
const DividerWhy: Page = () => (
  <Divider title="Why it matters" lead="Intelligence moves faster than detection engineering can. And agents just changed what is scarce." />
);

const Gap: Page = () => (
  <Slide
    title="Intelligence outruns detection engineering"
    lead="The bottleneck was never the strategy. It was the capacity to execute it: read, model, write, tune, deploy, repeat."
    source="opentide at FIRST CTI 2026, European Commission CSOC"
    gap={44}
  >
    <svg width={1080} height={570} viewBox="0 0 1080 570" aria-hidden="true" style={{ display: 'block' }}>
      <path d="M4 520 C 340 506, 660 380, 1040 30 L1040 440 C 700 484, 380 512, 4 522 Z" fill="var(--data-rest)" />
      <path d="M4 522 C 380 512, 700 484, 1040 440" fill="none" stroke="var(--data-2)" strokeWidth={8} strokeLinecap="round" />
      <path d="M4 520 C 340 506, 660 380, 1040 30" fill="none" stroke="var(--data-1)" strokeWidth={8} strokeLinecap="round" />
      <path d="M2 0 V526 H1080" fill="none" stroke="var(--ink)" strokeWidth={3} />
    </svg>
    <At x={560} y={92} w={300} align="right" size={32} style={{ fontWeight: 600 }}>
      Intel volume
    </At>
    <At x={870} y={290} w={150} align="center">
      <Status tone="caught" style={{ fontSize: 30, padding: '12px 18px' }}>
        The gap
      </Status>
    </At>
    <At x={470} y={412} w={420} align="right" size={32} style={{ fontWeight: 600 }}>
      Engineering throughput
    </At>
    <At x={0} y={536} style={{ color: 'var(--mut)' }}>
      Time (the shape, not measured values)
    </At>
    <Rows style={{ position: 'absolute', left: 1190, top: 0, width: 538 }}>
      <Fact value="1,000s">intel items a month: advisories, CVEs, campaigns</Fact>
      <Fact value="hours">per TTP to read, model, write, tune and deploy</Fact>
      <Fact value="tens">production-ready detection rules a month</Fact>
    </Rows>
  </Slide>
);
const Fact = ({ value, children }: { value: string; children: ReactNode }) => (
  <div>
    <div className="num" style={{ fontSize: 80, fontWeight: 620, lineHeight: 1, letterSpacing: '-0.05em' }}>
      {value}
    </div>
    <div style={{ marginTop: 12, fontSize: 28, lineHeight: 1.35, color: 'var(--mut)' }}>{children}</div>
  </div>
);

const Failure = ({ name, children }: { name: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '620px 1fr', gap: 48, alignItems: 'baseline', padding: '29px 0', borderBottom: '2px solid var(--line)' }}>
    <span className="slide-sub">{name}</span>
    <span style={{ lineHeight: 1.38 }}>{children}</span>
  </div>
);
const FailureModes: Page = () => (
  <Slide title="Five ways detection engineering breaks at scale" source="opentide.org/docs/usage/why-opentide">
    <div style={{ borderTop: '3px solid var(--ink)' }}>
      <Steps>
        <Step>
          <Failure name="Content drift">Two engineers describe the same rule two ways. Reviews catch style, not correctness.</Failure>
        </Step>
        <Step>
          <Failure name="No thread from threat to rule">A rule exists, but why? Which threat, which objective, what breaks if it is deleted?</Failure>
        </Step>
        <Step>
          <Failure name="Multi-platform sprawl">One idea, re-implemented per SIEM and EDR. Cross-platform coverage is guesswork.</Failure>
        </Step>
        <Step>
          <Failure name="Copy-paste reuse">Submodules and forks couple repositories. Upgrades spread breaking changes silently.</Failure>
        </Step>
        <Step>
          <Failure name="Unsafe automation">Scripts and agents edit YAML with no schema and no quality gate.</Failure>
        </Step>
      </Steps>
    </div>
  </Slide>
);

// The squares of the heatmap everyone has shown: how dark each is, row by row.
const HEAT = ['0302113221', '2130311023', '3212023130', '1323102312', '0231323011', '2113012323'];
const SHADE = ['var(--data-rest)', 'var(--data-3)', 'var(--data-2)', 'var(--data-1)'];
const Heatmaps: Page = () => (
  <Slide
    title="Coverage is a graph, not a heatmap"
    lead="A technique heatmap flatters. A threat-informed graph says which threat, which signal, which rule, on which platform."
    source="opentide at FIRST CTI 2026, opentide.org/docs/specifications"
    mainStyle={{ display: 'grid', gridTemplateColumns: '590px 1fr', gap: 96 }}
  >
    <div>
      <p className="slide-sub" style={{ whiteSpace: 'nowrap' }}>
        “We cover 85% of ATT&amp;CK.”
      </p>
      <svg width={590} height={350} viewBox="0 0 590 350" aria-hidden="true" style={{ display: 'block', margin: '32px 0 28px' }}>
        {HEAT.flatMap((row, y) => [...row].map((shade, x) => <rect key={`${y}-${x}`} x={x * 60} y={y * 60} width={50} height={50} rx={6} fill={SHADE[Number(shade)]} />))}
      </svg>
      <p style={{ fontSize: 28, lineHeight: 1.4, color: 'var(--mut)' }}>For which threats? With which signals? On which platforms? Deployed where?</p>
    </div>
    <div>
      <Table head={['', 'ATT&CK heatmap', 'opentide graph']} cols={['23%', '27%', '50%']} pad={19}>
        <tr>
          <td>Granularity</td>
          <td className="mut">Technique</td>
          <td>Atomic threat vector</td>
        </tr>
        <tr>
          <td>Context</td>
          <td className="mut">Generic</td>
          <td>Surface and terrain</td>
        </tr>
        <tr>
          <td>Impact</td>
          <td className="mut">Implicit</td>
          <td>Severity, impact, leverage, viability</td>
        </tr>
        <tr>
          <td>Chaining</td>
          <td className="mut">None</td>
          <td>Threat to threat attack paths</td>
        </tr>
        <tr>
          <td>Intel link</td>
          <td className="mut">Manual</td>
          <td>Actors, sightings, references</td>
        </tr>
        <tr>
          <td>Detection</td>
          <td className="mut">Separate</td>
          <td>Objective to signals to rules</td>
        </tr>
      </Table>
    </div>
  </Slide>
);

const Effort = ({ label, of, value, hot }: { label: string; of: number; value: string; hot?: boolean }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', alignItems: 'center', marginTop: 18, fontSize: 28 }}>
    <span className="mut">{label}</span>
    <span style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
      <i className={`bar ${hot ? 'hot' : value ? '' : 'rest'}`} style={{ width: of }} />
      <b>{value}</b>
    </span>
  </div>
);
const Commodity: Page = () => (
  <Slide
    title="Agents made the query cheap. Not threat-aligned."
    source="opentide at CERT-EU AI workshop, June 2026"
    mainStyle={{ display: 'grid', gridTemplateColumns: '930px 1fr', gap: 96 }}
  >
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: 700 }}>
      <div>
        <p className="slide-sub">Writing a detection query</p>
        <Effort label="By hand" of={735} value="" />
        <Effort label="With agents" of={72} value="seconds" hot />
      </div>
      <div>
        <p className="slide-sub">Aligning and maintaining it</p>
        <Effort label="By hand" of={735} value="" />
        <Effort label="With agents" of={560} value="still hours" />
      </div>
      <p style={{ color: 'var(--mut)', maxWidth: 860 }}>
        Threat alignment, coverage and maintenance did not get cheaper with the text. A spec has to carry that work. That is what opentide
        is.
      </p>
    </div>
    <div>
      <p className="slide-sub" style={{ marginBottom: 24 }}>
        What becomes scarce
      </p>
      <Rows>
        <Row head="A spec">An ontology and a taxonomy for what a detection is.</Row>
        <Row head="Threat alignment">Every rule traces to an objective and a threat.</Row>
        <Row head="Quality gates">Strict validation in CI, for humans and agents alike.</Row>
        <Row head="Maintainability">One model across seven platforms, versioned in git.</Row>
      </Rows>
    </div>
  </Slide>
);
// ── What opentide is ─────────────────────────────────────────────────────────
const DividerWhat: Page = () => (
  <Divider title="What opentide is" lead="Spec-driven development for detection engineering: an ontology, a taxonomy, and an engine you pin." />
);

const Layer = ({ y, main, name, role, children }: { y: number; main?: boolean; name: string; role: string; children: ReactNode }) => (
  <Node x={0} y={y} w={1728} h={164} kind={main ? 'main' : undefined} style={{ display: 'grid', gridTemplateColumns: '560px 1fr', gap: 48, alignItems: 'center', padding: '0 44px' }}>
    <span>
      <span style={{ display: 'block', fontSize: 44, letterSpacing: '-0.035em', lineHeight: 1.1 }}>{name}</span>
      <small style={{ display: 'block', marginTop: 8, fontSize: 26 }}>{role}</small>
    </span>
    <span style={{ fontWeight: 400, fontSize: 28, lineHeight: 1.45, letterSpacing: '-0.005em' }}>{children}</span>
  </Node>
);
const SpecStack: Page = () => (
  <Slide title="Spec-driven development for detection engineering" source="opentide.org/blog/the-next-step-for-opentide, specifications/GOVERNANCE.md">
    <Layer y={0} name="specifications" role="The spec, normative, CC-BY-4.0">
      Ontology: <M>threat::1.0</M>, <M>objective::1.0</M>, <M>rule::1.1</M>
      <br />
      Taxonomy: 36 versioned vocabularies, fixtures, RFCs
    </Layer>
    <Arrow points={[[80, 164], [80, 232]]} />
    <At x={116} y={180} size={26}>
      Spec markdown to Pydantic models to JSON Schema, generated and never edited
    </At>
    <Layer y={232} main name="opentide" role="The engine you pin, EUPL-1.2">
      One package: CLI, Python SDK, MCP server, 7 platform adapters
      <br />
      Types and JSON Schema share one model, so they cannot drift
    </Layer>
    <Arrow points={[[80, 396], [80, 464]]} />
    <At x={116} y={412} size={26}>
      Validates, generates, deploys, documents
    </At>
    <Layer y={464} name="Your detection repo" role="The source of truth, yours, in git">
      <M>objects/</M> threats, objectives and rules as YAML
      <br />
      <M>.opentide/configurations</M>, your CI, your reviews, your history
    </Layer>
    <At x={0} y={664} w={1728} size={32}>
      The spec does not ship detections. The package does not hold your YAML. <b>Your repo stays the source of truth.</b>
    </At>
  </Slide>
);

const Kind = ({ x, kind, name, schema, question, fields }: { x: number; kind?: 'foe' | 'main'; name: string; schema: string; question: string; fields: string }) => (
  <Node x={x} y={0} w={480} h={430} kind={kind} style={{ justifyContent: 'flex-start', gap: 0, padding: '36px 36px 0' }}>
    <span style={{ fontSize: 60, letterSpacing: '-0.045em', lineHeight: 1 }}>{name}</span>
    <M style={{ marginTop: 14, fontSize: 24, fontWeight: 500 }}>{schema}</M>
    <span style={{ marginTop: 30, fontSize: 34, lineHeight: 1.22, minHeight: 84 }}>{question}</span>
    <small style={{ marginTop: 26, lineHeight: 1.45 }}>{fields}</small>
  </Node>
);
const ObjectModel: Page = () => (
  <Slide title="Three objects. Three questions." source="opentide.org/docs/usage/concepts/object-model">
    <Kind x={0} kind="foe" name="Threat" schema="threat::1.0" question="What do we defend against?" fields="Severity, impact, leverage, viability, terrain, surface, ATT&CK techniques, actors, chaining" />
    <Kind x={624} kind="main" name="Objective" schema="objective::1.0" question="What are we trying to detect?" fields="Priority, type, composition, the threats it covers, and signals with their methodology, entities and data" />
    <Kind x={1248} name="Rule" schema="rule::1.1" question="How do we detect it, on which platform?" fields="Status, severity, techniques, the objective it implements, and one configuration per platform" />
    <Arrow points={[[624, 150], [480, 150]]} />
    <Arrow points={[[1248, 150], [1104, 150]]} />
    <Arrow points={[[480, 290], [624, 290]]} dashed />
    <Arrow points={[[1104, 290], [1248, 290]]} dashed />
    <Key y={494} title="References point back">
      <M>rule.detection_model</M> names the objective, <M>objective.threats</M> names the threat.
    </Key>
    <Key y={612} dashed title="Coverage flows forward">
      Threats are covered by objectives, and objectives are implemented by rules.
    </Key>
  </Slide>
);
const Key = ({ y, dashed, title, children }: { y: number; dashed?: boolean; title: string; children: ReactNode }) => (
  <>
    <Arrow points={dashed ? [[0, y + 26], [120, y + 26]] : [[120, y + 26], [0, y + 26]]} dashed={dashed} />
    <At x={156} y={y} w={1572} size={30} style={{ display: 'grid', gridTemplateColumns: '410px 1fr', alignItems: 'baseline' }}>
      <b style={{ fontSize: 36, letterSpacing: '-0.025em' }}>{title}</b>
      <span>{children}</span>
    </At>
  </>
);

const THREAT_ID = 'aa36f6de-4cc8-…';
const OBJECTIVE_ID = 'f8817f95-c43e-…';
const YAML_THREAT = `name: Gunra ransomware intrusion
criticality: High
metadata:
  uuid: ${THREAT_ID}
  schema: threat::1.0
  tlp: clear
threat:
  severity: Significant incident
  impact: [Data Breach]
  viability: Likely
  surface:
    - Windows::Server
  mitre_attack: [T1190, T1003]
  killchain: Exploitation`;
const YAML_OBJECTIVE = `name: Credential access via LSASS
metadata:
  uuid: ${OBJECTIVE_ID}
  schema: objective::1.0
objective:
  priority: High
  type: Threat
  threats:
    - ${THREAT_ID}
  signals:
    - name: LSASS process access
      methodology: Behavioural
      entities:
        - Process
        - Hostname`;
const YAML_RULE = `name: LSASS memory access
metadata:
  uuid: c8f282eb-0286-…
  schema: rule::1.1
  reviewed: "2026-10-01"
status: STAGING
detection_model: ${OBJECTIVE_ID}
configurations:
  sentinel:
    query: |
      DeviceProcessEvents
      | where FileName =~ "lsass.exe"
  splunk:
    query: |
      \`sysmon\` EventCode=10`;
const YamlChain: Page = () => (
  <Slide title="One chain. Three files. Linked by UUID." source="specifications/fixtures/valid, opentide.org/docs/usage/concepts/object-model">
    <Code lang="yaml" size={24} leading={1.52} inset={28} mark={[THREAT_ID, OBJECTIVE_ID]} title="threats/gunra-ransomware…" code={YAML_THREAT} style={{ position: 'absolute', left: 0, top: 0, width: 528, height: 636 }} />
    <Code lang="yaml" size={24} leading={1.52} inset={28} mark={[THREAT_ID, OBJECTIVE_ID]} title="objectives/credential-access" code={YAML_OBJECTIVE} style={{ position: 'absolute', left: 552, top: 0, width: 540, height: 636 }} />
    <Code lang="yaml" size={24} leading={1.52} inset={28} mark={[THREAT_ID, OBJECTIVE_ID]} title="rules/lsass-memory-access" code={YAML_RULE} style={{ position: 'absolute', left: 1116, top: 0, width: 612, height: 636 }} />
    <At x={0} y={668} w={1728} size={28}>
      The objective names the threat, and the rule names the objective. Rename or move files freely: the links hold. These are excerpts.
    </At>
  </Slide>
);

const Signals: Page = () => (
  <Slide
    title="The signal is the unit of coverage"
    lead="Objectives decompose into signals, rules implement them, and gaps are visible, not guessed."
    source="opentide.org/docs/usage/concepts/object-model"
  >
    <Node x={564} y={0} w={600} h={120} kind="main">
      <span style={{ fontSize: 36 }}>Credential access via LSASS</span>
      <small>Objective f8817f95-c43e-…</small>
    </Node>
    <Arrow points={[[864, 120], [864, 208]]} />
    <Arrow points={[[864, 160], [260, 160], [260, 208]]} />
    <Arrow points={[[864, 160], [1468, 160], [1468, 208]]} />
    <Node x={0} y={208} w={520} h={130}>
      LSASS process access
    </Node>
    <Node x={604} y={208} w={520} h={130}>
      MiniDump of LSASS written to disk
    </Node>
    <Node x={1208} y={208} w={520} h={130} kind="foe">
      <span>
        <span className="mono">comsvcs.dll</span> MiniDump via <span className="mono">rundll32</span>
      </span>
    </Node>
    <Arrow points={[[260, 338], [260, 376], [124, 376], [124, 416]]} />
    <Arrow points={[[260, 338], [260, 376], [396, 376], [396, 416]]} />
    <Arrow points={[[864, 338], [864, 416]]} />
    <Node x={0} y={416} w={248} h={92} kind="out">
      Sentinel, KQL
    </Node>
    <Node x={272} y={416} w={248} h={92} kind="out">
      Splunk, SPL
    </Node>
    <Node x={734} y={416} w={260} h={92} kind="out">
      Defender, KQL
    </Node>
    <Arrow points={[[1468, 338], [1468, 416]]} dashed color="var(--foe)" />
    <At x={1208} y={432} w={520} align="center" size={30} style={{ color: 'var(--foe-text)', fontWeight: 600 }}>
      Gap: no rule implements this signal
    </At>
    <At x={0} y={560} w={1728} size={28}>
      <M>rule.detection_model</M> names an objective or one of its signals, since 0.10.
    </At>
  </Slide>
);

const COVERAGE = `coverage(technique="T1003")

{
  "technique": "T1003",
  "covered": true,
  "matched_techniques": ["T1003.001"],
  "rules": ["c8f282eb-0286-…",
            "6a1f3f4b-ac54-…"]
}

$ opentide info coverage --technique T1003`;
const CoverageWalk: Page = () => (
  <Slide title="Coverage is a walk of the graph" source="opentide.org/docs/mcp/tools" mainStyle={{ display: 'grid', gridTemplateColumns: '960px 1fr', gap: 96 }}>
    <div>
      <Code lang="json" size={30} leading={1.75} title="The MCP tool, and the same question from the CLI" mark={'"matched_techniques": ["T1003.001"]'} code={COVERAGE} />
    </div>
    <div>
      <p className="slide-sub" style={{ marginBottom: 24 }}>
        What the graph makes visible
      </p>
      <Rows style={{ ['--row' as string]: '34px' }}>
        <Row head="Orphan rule" beside="1fr auto">
          <Status tone="fail">Error</Status>
        </Row>
        <Row head="Dangling reference" beside="1fr auto">
          <Status tone="fail">Error</Status>
        </Row>
        <Row head="Duplicate UUID" beside="1fr auto">
          <Status tone="fail">Error</Status>
        </Row>
        <Row head="Circular chain" beside="1fr auto">
          <Status tone="fail">Error</Status>
        </Row>
        <Row head="Coverage island" beside="1fr auto">
          <Status>Valid, but a visible gap</Status>
        </Row>
      </Rows>
    </div>
  </Slide>
);

const Stage = ({ x, name, cmd, children }: { x: number; name: string; cmd: ReactNode; children: ReactNode }) => (
  <Node x={x} y={0} w={300} h={600} style={{ justifyContent: 'flex-start', padding: '40px 28px' }}>
    <span style={{ fontSize: 42, letterSpacing: '-0.035em' }}>{name}</span>
    <small style={{ marginTop: 22, fontSize: 30, lineHeight: 1.38 }}>{children}</small>
    <M style={{ marginTop: 'auto', fontSize: 26, lineHeight: 1.4, fontWeight: 600 }}>{cmd}</M>
  </Node>
);
const Lifecycle: Page = () => (
  <Slide title="One pipeline: author, generate, validate, deploy, document" source="opentide.org/docs/usage/how-it-works">
    <Stage x={0} name="Author" cmd="objects/*.yaml">
      Threats, objectives and rules as YAML, from generated templates.
    </Stage>
    <Stage x={357} name="Generate" cmd={<>opentide<br />generate</>}>
      Deterministic schemas, templates, vocabularies, snippets. Safe to commit.
    </Stage>
    <Stage x={714} name="Validate" cmd={<>opentide validate<br />--strict</>}>
      Schema, unique UUIDs, references, vocabularies. Exit 1 blocks the merge.
    </Stage>
    <Stage x={1071} name="Deploy" cmd={<>opentide<br />deploy</>}>
      Per platform and tenant. Staging first, promotion behind approval.
    </Stage>
    <Stage x={1428} name="Document" cmd={<>opentide<br />generate docs</>}>
      Wiki pages with chaining diagrams and ATT&amp;CK coverage.
    </Stage>
    <Arrow points={[[300, 300], [357, 300]]} />
    <Arrow points={[[657, 300], [714, 300]]} />
    <Arrow points={[[1014, 300], [1071, 300]]} />
    <Arrow points={[[1371, 300], [1428, 300]]} />
  </Slide>
);

const Lane = ({ x, y, w, kind, children }: { x: number; y: number; w: number; kind?: 'main' | 'now'; children: string }) => (
  <Node x={x} y={y} w={w} h={104} kind={kind} style={{ padding: 0, alignItems: 'center' }}>
    <span className="mono" style={{ fontSize: 24, whiteSpace: 'nowrap' }}>
      {children}
    </span>
  </Node>
);
const SameCommands: Page = () => (
  <Slide title="The commands you run on a laptop are the commands CI runs" source="opentide.org/docs/cli" gap={64}>
    <At x={0} y={0} size={36} style={{ fontWeight: 620, letterSpacing: '-0.025em' }}>
      Pull request
    </At>
    <Lane x={0} y={64} w={286}>validate --strict</Lane>
    <Lane x={342} y={64} w={236}>lint --strict</Lane>
    <Lane x={634} y={64} w={338}>validate query --live</Lane>
    <Lane x={1028} y={64} w={190}>generate</Lane>
    <Lane x={1274} y={64} w={454} kind="main">deploy --plan STAGING</Lane>
    <Arrow points={[[286, 116], [342, 116]]} />
    <Arrow points={[[578, 116], [634, 116]]} />
    <Arrow points={[[972, 116], [1028, 116]]} />
    <Arrow points={[[1218, 116], [1274, 116]]} />
    <Arrow points={[[1501, 168], [1501, 380]]} dashed />
    <At x={900} y={250} w={570} align="right" size={28} style={{ fontWeight: 600 }}>
      Protected environment, separate approval
    </At>
    <At x={0} y={308} size={36} style={{ fontWeight: 620, letterSpacing: '-0.025em' }}>
      Default branch
    </At>
    <Lane x={1274} y={380} w={454} kind="now">deploy --plan PRODUCTION</Lane>
    <Code lang="cli" size={28} code="$ opentide setup ci github" style={{ position: 'absolute', left: 0, top: 380, width: 620 }} />
    <At x={0} y={516} w={1100} size={32}>
      One command writes this pipeline for GitHub, GitLab or Azure, and pins the opentide version you run.
    </At>
  </Slide>
);

const Platform = ({ logo, name, id, lang, live }: { logo: string; name: string; id: string; lang?: string; live?: boolean }) => (
  <tr>
    <td>
      <span style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
        <img src={logo} alt="" style={{ width: 52, height: 40, objectFit: 'contain' }} />
        {name}
      </span>
    </td>
    <td>
      <M>{id}</M>
    </td>
    <td>{lang ?? <span className="mut">Not checked</span>}</td>
    <td>Yes</td>
    <td>
      {live ? (
        <Status tone="full">--live</Status>
      ) : (
        <Status tone="past">supported: false</Status>
      )}
    </td>
  </tr>
);
const Platforms: Page = () => (
  <Slide title="One model. Seven platforms. No rewrites." source="opentide.org/docs/usage/concepts/platforms" gap={44}>
    <Table head={['Platform', 'Name in the CLI', 'Query language', 'Deploy', 'Tenant query check']} cols={['31%', '25%', '17%', '10%', '17%']} pad={12}>
      <Platform logo={sentinel} name="Microsoft Sentinel" id="sentinel" lang="KQL" live />
      <Platform logo={defender} name="Defender for Endpoint" id="defender_for_endpoint" lang="KQL" live />
      <Platform logo={splunk} name="Splunk Enterprise Security" id="splunk" lang="SPL" live />
      <Platform logo={sentinelone} name="SentinelOne" id="sentinel_one" lang="S1QL" live />
      <Platform logo={carbonBlack} name="Carbon Black Cloud" id="carbon_black_cloud" lang="Lucene" live />
      <Platform logo={crowdstrike} name="CrowdStrike Falcon" id="crowdstrike" />
      <Platform logo={harfanglab} name="HarfangLab" id="harfanglab" />
    </Table>
    <p style={{ marginTop: 32, fontSize: 28, lineHeight: 1.45 }}>
      CrowdStrike and HarfangLab are <b>deploy-only today</b>, and flagged as such. Next: Elastic Security (RFC 0007, accepted), then
      Sysdig Secure and Falco (RFC 0004, draft).
    </p>
  </Slide>
);

const Door = ({ x, name, who, children }: { x: number; name: string; who: string; children: ReactNode }) => (
  <div style={{ position: 'absolute', left: x, top: 0, width: 560 }}>
    <p className="slide-sub">{name}</p>
    <p style={{ margin: '4px 0 22px', fontSize: 28, color: 'var(--mut)' }}>{who}</p>
    {children}
  </div>
);
const DOOR = { width: 560, height: 262 };
const ThreeDoors: Page = () => (
  <Slide
    title="Three doors, one engine"
    lead="The CLI, the Python SDK and the MCP server share one object model, one validator, one deployer."
    source="opentide.org/docs/usage/choosing-an-interface"
    gap={48}
  >
    <Door x={0} name="CLI" who="Humans and CI pipelines">
      <Code lang="cli" size={24} inset={28} mark="c8f282eb-…" style={DOOR} code={`$ opentide validate \\\n    --uuid c8f282eb-… --strict\n\n# exit 0 success\n# 1 error, 2 usage`} />
    </Door>
    <Door x={584} name="SDK" who="Python tools and tests">
      <Code lang="python" size={24} inset={28} mark="c8f282eb-…" style={DOOR} code={`from opentide import Opentide\n\nOpentide.initialise()\nrule = Opentide.Rules["c8f282eb-…"]\nresult = rule.validate()`} />
    </Door>
    <Door x={1168} name="MCP" who="AI agents in the editor">
      <Code lang="python" size={24} inset={28} mark="c8f282eb-…" style={DOOR} code={`validation_report(\n    uuid="c8f282eb-…"\n)\n\n# a structured issue list`} />
    </Door>
    <Arrow points={[[280, 382], [280, 452]]} />
    <Arrow points={[[864, 382], [864, 452]]} />
    <Arrow points={[[1448, 382], [1448, 452]]} />
    <Node x={0} y={452} w={1728} h={164} kind="main" style={{ padding: '0 44px', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontSize: 48, letterSpacing: '-0.04em' }}>opentide engine</span>
      <small style={{ fontSize: 28, textAlign: 'right' }}>
        Objects, validate, generate, deploy, document, 7 platform adapters
        <br />
        One package: <M>pip install opentide</M>
      </small>
    </Node>
  </Slide>
);

const Repo = ({ x, y, name, job, children }: { x: number; y: number; name: string; job: string; children: ReactNode }) => (
  <Node x={x} y={y} w={528} h={196} style={{ padding: '24px 30px' }}>
    <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', whiteSpace: 'nowrap' }}>
      <span style={{ fontSize: 34 }}>{name}</span>
      <small>{job}</small>
    </span>
    <small style={{ marginTop: 8, color: 'var(--ink)' }}>{children}</small>
  </Node>
);
const Ecosystem: Page = () => (
  <Slide title="Each repository has one job" source="github.com/opentidehq">
    <Repo x={0} y={0} name="library" job="The content">
      246 threats, 11 objectives, 8 rules
      <br />
      TLP:CLEAR, CC-BY-SA-4.0
    </Repo>
    <Repo x={600} y={0} name="specifications" job="The contract">
      Normative specs, 36 vocabularies, RFCs
      <br />
      CC-BY-4.0
    </Repo>
    <Repo x={1200} y={0} name="explorer" job="The UI">
      Browse threats, objectives, signals, rules and chains
    </Repo>
    <Repo x={0} y={530} name="skills" job="The agent brain">
      27 agent skills for Claude Code, Cursor, Codex, Copilot and Kiro
    </Repo>
    <Repo x={600} y={530} name="Your repository" job="Your content">
      Private objects, configurations and CI: the source of truth, in git
    </Repo>
    <Repo x={1200} y={530} name="opentide.org" job="The docs">
      Usage, CLI, MCP, SDK, specs, blog
    </Repo>
    <Node x={600} y={288} w={528} h={150} kind="main" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', gap: 26, padding: '0 40px' }}>
      <span data-theme="blue" className="hub">
        <Mark size={76} />
      </span>
      <span>
        <span style={{ display: 'block', fontSize: 48, letterSpacing: '-0.04em', lineHeight: 1 }}>opentide</span>
        <small style={{ display: 'block', marginTop: 8, fontSize: 26 }}>CLI, SDK, MCP</small>
      </span>
    </Node>
    <Node x={0} y={308} w={400} h={110} kind="out" style={{ padding: '0 30px' }}>
      language-server
      <small>Coming: KQL, SPL, Tide YAML</small>
    </Node>
    <Node x={1328} y={308} w={400} h={110} kind="out" style={{ padding: '0 30px' }}>
      vscode-extension
      <small>Coming: editor onboarding</small>
    </Node>
    <Arrow points={[[690, 288], [690, 242], [264, 242], [264, 196]]} />
    <Arrow points={[[864, 288], [864, 196]]} />
    <Arrow points={[[1038, 288], [1038, 242], [1464, 242], [1464, 196]]} />
    <Arrow points={[[690, 438], [690, 484], [264, 484], [264, 530]]} />
    <Arrow points={[[864, 438], [864, 530]]} />
    <Arrow points={[[1464, 530], [1464, 484], [1038, 484], [1038, 438]]} />
    <Arrow points={[[600, 363], [400, 363]]} dashed head={false} />
    <Arrow points={[[1128, 363], [1328, 363]]} dashed head={false} />
    <Edge x={420} y={204}>validates</Edge>
    <Edge x={880} y={249}>implements</Edge>
    <Edge x={1180} y={204}>builds</Edge>
    <Edge x={420} y={492}>installs</Edge>
    <Edge x={880} y={445}>runs against</Edge>
    <Edge x={1180} y={492}>documents</Edge>
  </Slide>
);
const Edge = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <At x={x} y={y} style={{ fontWeight: 600 }}>
    {children}
  </At>
);
// ── Why we re-released it ────────────────────────────────────────────────────
const DividerWhyNow: Page = () => (
  <Divider
    title="Why we re-released it"
    lead="Years in production as a git submodule. Now a versioned CLI on PyPI, with the ergonomics humans and agents both need."
  />
);

const Event = ({ date, title, now, children }: { date: string; title: string; now?: boolean; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '196px 1fr', gap: 28 }}>
    <span style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.35 }}>{date}</span>
    <span>
      <span style={{ display: 'inline-block', fontSize: 32, fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.02em', ...(now ? { background: 'var(--sun)', borderRadius: 4, padding: '4px 10px', margin: '-4px -10px' } : {}) }}>{title}</span>
      <span style={{ display: 'block', marginTop: 8, fontSize: 28, lineHeight: 1.35, color: 'var(--mut)' }}>{children}</span>
    </span>
  </div>
);
const Heritage: Page = () => (
  <Slide
    title="Battle-hardened before it was a package"
    source="CoreTide README, CoreTide#60, opentide at FIRST CTI 2026, pypi.org/project/opentide"
    mainStyle={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 96 }}
  >
    <div>
      <p className="slide-sub" style={{ marginBottom: 22 }}>
        Years in production: CoreTide
      </p>
      <Rows style={{ ['--row' as string]: '17px' }}>
        <Event date="2023" title="TIDeMEC, homegrown at the EC">
          Hack.lu. A detection engineering platform built inside the European Commission CSOC.
        </Event>
        <Event date="2024" title="The first opentide project">
          FIRST TC Amsterdam. CoreTIDE presented as the backbone of a family of tools.
        </Event>
        <Event date="Feb 2025" title="CoreTide on GitHub, EUPL-1.2">
          Published after more than two years in production.
        </Event>
        <Event date="Mar 2026" title="AgenTide, at FIRST CTI">
          6 agent pull requests, 30+ objects, about 15 minutes each.
        </Event>
      </Rows>
    </div>
    <div>
      <p className="slide-sub" style={{ marginBottom: 24 }}>
        The re-release: opentide
      </p>
      <Rows style={{ ['--row' as string]: '17px' }}>
        <Event date="13 Apr 2026" title="Project TideKit, CoreTide#60">
          The plan: turn CoreTide into a versioned Python package with a CLI.
        </Event>
        <Event date="16 Jun" title="Harness over query, at CERT-EU">
          The query is a commodity; harness and intent are the differentiator.
        </Event>
        <Event date="22 Jun" title="opentide, phases 0 to 9 on day one">
          Executed by an agent fleet, reviewed and merged the same day.
        </Event>
        <Event date="9 Sep, 7 Oct" title="0.1.0, then 0.11.0, on PyPI" now>
          Six repositories archived. 26 releases in four weeks.
        </Event>
      </Rows>
    </div>
  </Slide>
);

const Issue = ({ id, pain, children }: { id: string; pain: string; children: ReactNode }) => (
  <tr>
    <td>{pain}</td>
    <td>{children}</td>
    <td className="n mut">{id}</td>
  </tr>
);
const Backlog: Page = () => (
  <Slide title="Our own issue tracker made the case" source="github.com/opentidehq/CoreTide/issues, github.com/opentidehq/InitTide/issues" gap={44}>
    <Table head={['What hurt', 'What the issue says', 'Issue']} cols={['23%', '62%', '15%']} right={[2]} pad={14} size={28}>
      <Issue id="CoreTide#3" pain="Upgrades not pinned">
        “Looks like commit 9ef7a58 introduced a new bug.” Client CI pulled the engine at run time.
      </Issue>
      <Issue id="InitTide#5" pain="Fragile CI glue">
        “Includes tide_remote.yml from CoreTide … which in turn includes some more files.”
      </Issue>
      <Issue id="InitTide#12" pain="Day-one onboarding">
        The sample rule does not pass, “but it can be (understandably) confusing for newcomers”.
      </Issue>
      <Issue id="CoreTide#61" pain="Scripts only ran in CI">
        “python Orchestration/validate.py fails outside CI.”
      </Issue>
      <Issue id="CoreTide#65" pain="Schema drift">
        “Triple-maintenance data framework”: YAML metaschemas, dataclasses, manual conversion.
      </Issue>
      <Issue id="CoreTide#71" pain="No tests">
        “Zero unit tests: validation is entirely pipeline-driven.”
      </Issue>
    </Table>
    <p style={{ position: 'absolute', left: 0, bottom: 0, width: 1728, fontSize: 32, fontWeight: 600, lineHeight: 1.3, letterSpacing: '-0.02em' }}>
      “Consumed as a git submodule with <M>sys.path.append()</M> hacks, a 1,546-line monolith entry point.” CoreTide#60
    </p>
  </Slide>
);

const BEFORE = `import sys, git
sys.path.append(str(git.Repo(".",
  search_parent_directories=True).working_dir))
from Engines.modules.tide import DataTide
from Engines.modules.plugins import DeployTide

rule = DataTide.Models.mdr[uuid]
DeployTide.mdr["sentinel"].deploy(...)`;
const BEFORE_CLI = `$ git submodule update --init --recursive
$ python Orchestration/validate.py`;
const AFTER = `from opentide import Opentide

Opentide.initialise()
rule = Opentide.Rules[uuid]
rule.deploy("sentinel")`;
const AFTER_CLI = `$ pip install 'opentide==0.11.0'
$ opentide validate --strict
$ opentide deploy --platform sentinel --dry-run`;
const Submodule: Page = () => (
  <Slide title="The engine lived inside your repo. That had to change." gap={40} source="CoreTide#60, opentide.org/blog/the-next-step-for-opentide">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
      <div>
        <p className="slide-sub">CoreTide inside your repo</p>
        <p style={{ margin: '2px 0 18px', fontSize: 28, color: 'var(--mut)' }}>Before: a submodule, or cloned at CI time</p>
        <Code lang="python" size={24} leading={1.5} code={BEFORE} mark="sys.path.append" style={{ height: 354 }} />
        <Code lang="shell" size={24} leading={1.5} code={BEFORE_CLI} style={{ marginTop: 18, height: 170 }} />
      </div>
      <div>
        <p className="slide-sub">opentide as a package</p>
        <p style={{ margin: '2px 0 18px', fontSize: 28, color: 'var(--mut)' }}>After: pinned by version</p>
        <Code lang="python" size={24} leading={1.5} code={AFTER} style={{ height: 354 }} />
        <Code lang="cli" size={24} leading={1.5} code={AFTER_CLI} style={{ marginTop: 18, height: 170 }} />
      </div>
    </div>
  </Slide>
);

const Fix = ({ was, children }: { was: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 44px 1fr', gap: 44, alignItems: 'center' }}>
    <span style={{ fontSize: 34, lineHeight: 1.35, color: 'var(--mut)' }}>{was}</span>
    <span style={{ position: 'relative', height: 20 }}>
      <Arrow points={[[0, 10], [44, 10]]} />
    </span>
    <span style={{ fontSize: 44, fontWeight: 620, lineHeight: 1.2, letterSpacing: '-0.03em' }}>{children}</span>
  </div>
);
const ThreeFixes: Page = () => (
  <Slide title="Three pains, three fixes" source="CoreTide#3, CoreTide#61, InitTide#5">
    <Rows style={{ ['--row' as string]: '56px' }}>
      <Fix was="CI pulled the engine at run time. One upstream commit broke pipelines.">
        Pin <M>opentide==0.11.0</M>
      </Fix>
      <Fix was="Seven Orchestration scripts, no CLI, and they only ran in CI.">
        One entry point: <M>opentide</M>
      </Fix>
      <Fix was="CI glue through remote includes, broken by GitLab quirks.">
        <M>opentide setup ci</M> generates it
      </Fix>
    </Rows>
  </Slide>
);

const TideKit: Page = () => (
  <Slide
    title="The plan, written down in April: Project TideKit"
    lead="“A versioned Python package on PyPI with a CLI, MCP server, and clean API surface.”"
    source="CoreTide#60 (13 April 2026), CoreTide#67, opentide#28, #64, #104, #107"
    gap={40}
  >
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 96 }}>
      <Rows>
        <Row head="New repository, not a rewrite in place">Every pinned submodule and clone keeps working while instances migrate.</Row>
        <Row head="A registry, not an orchestrator">The SDK holds the objects. The CLI owns CI context and exit codes.</Row>
        <Row head="One entry point for everything">“Every operation … accessible from a single entry point.”</Row>
      </Rows>
      <Rows>
        <Row head="Platforms are repo config">Enabled per repository by setup, not picked at install time.</Row>
        <Row head="Onboarding is a command">
          <M>setup</M> replaces the template; CI is generated, not copied.
        </Row>
        <Row head="No generic migrate command">Migration is an agent prompt and a diff a human reviews.</Row>
      </Rows>
    </div>
    <Panel tone="sun" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '30px 40px', fontSize: 32 }}>
      Designed “to be executed by an autonomous agentic fleet”: <b>phases 0 to 9 merged on 22 June, the day the repository was created.</b>
    </Panel>
  </Slide>
);

const Ergo = ({ name, was, children }: { name: string; was: string; children: ReactNode }) => (
  <tr>
    <td>{name}</td>
    <td className="mut">{was}</td>
    <td>{children}</td>
  </tr>
);
const WhyCLI: Page = () => (
  <Slide
    title="One tool on your PATH, not scripts in your tree"
    lead="Why a CLI and not just a library: ergonomics is where adoption lives, for people and for agents."
    source="CoreTide#3, #60, #61, #68, InitTide#5, #12, opentide#28, #59, #64, #135, #139 to #142"
    gap={36}
  >
    <Table head={['', 'Submodule era', 'opentide CLI']} cols={['18%', '37%', '45%']} pad={12}>
      <Ergo name="Install" was="Clone, init the submodule, patch sys.path">
        <M>pip install opentide</M>, Python 3.10 to 3.14
      </Ergo>
      <Ergo name="Upgrade" was="CI pulled whatever the engine was today">
        Pin a version, read the CHANGELOG
      </Ergo>
      <Ergo name="Onboard" was="Copy a template; the sample rule failed">
        <M>opentide setup</M>: wizard or scripted flags
      </Ergo>
      <Ergo name="Operate" was="Seven scripts that only ran in CI">
        One command tree, <M>--help</M> in 0.2 s, completion
      </Ergo>
      <Ergo name="Automate" was="Remote CI includes, GitLab quirks">
        <M>setup ci</M> for GitHub, GitLab, Azure
      </Ergo>
      <Ergo name="Read results" was="Logs, plus a legacy exit code 19">
        <M>--json</M>, exit codes 0, 1 and 2, file and line
      </Ergo>
      <Ergo name="Run anywhere" was="Assumed a CI runner">
        Smoke-tested on Linux, macOS, Windows
      </Ergo>
      <Ergo name="Work with agents" was="Agents shell out and guess">
        MCP server and skills, wired by <M>setup</M>
      </Ergo>
    </Table>
  </Slide>
);

const Move = ({ y, from, was, to, coming, children }: { y: number; from: string; was: string; to: string; coming?: boolean; children: ReactNode }) => (
  <>
    <Node x={0} y={y} w={640} h={88} kind="out" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: '0 30px' }}>
      <span style={{ color: 'var(--mut)' }}>{from}</span>
      <small>{was}</small>
    </Node>
    <Arrow points={[[640, y + 44], [736, y + 44]]} />
    <Node x={736} y={y} w={992} h={88} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: '0 30px' }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        {to}
        {coming && <Status>Coming</Status>}
      </span>
      <small style={{ fontSize: 26, color: 'var(--ink)' }}>{children}</small>
    </Node>
  </>
);
const Archived: Page = () => (
  <Slide
    title="Six repositories archived. One coherent stack."
    lead="History stays. Pinned submodule SHAs keep resolving. New work goes into the package."
    source="github.com/opentidehq, archived 9 September 2026"
    gap={44}
  >
    <Move y={0} from="CoreTide" was="Engine as a submodule" to="opentide">
      CLI, SDK and MCP on PyPI
    </Move>
    <Move y={106} from="InitTide" was="Template repository" to="opentide setup">
      Repo, CI, MCP, skills
    </Move>
    <Move y={212} from="ShareTide" was="Shared public objects" to="library">
      246 threats, 11 objectives, 8 rules
    </Move>
    <Move y={318} from="WikiTide" was="Generated wiki dump" to="generate docs + explorer">
      Docs and an object UI
    </Move>
    <Move y={424} from="AgentTide" was="Agent skills" to="skills">
      27 skills, multi-harness
    </Move>
    <Move y={530} from="SyntaxTide" was="LSP experiment" to="language-server" coming>
      KQL, SPL, Tide YAML
    </Move>
  </Slide>
);

const Need = ({ need, was, children }: { need: string; was: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '500px 500px 1fr', gap: 40, alignItems: 'center', height: 108, borderBottom: '2px solid var(--line)', fontSize: 28, lineHeight: 1.32 }}>
    <span style={{ fontSize: 34, fontWeight: 620, letterSpacing: '-0.025em' }}>{need}</span>
    <span className="mut">{was}</span>
    <span>{children}</span>
  </div>
);
const AgentNeeds: Page = () => (
  <Slide
    title="An agent is only as good as the spec it is held to"
    lead="A submodule gave agents scripts to run. A package gives them a spec to follow."
    source="opentide.org/docs/usage/workflows/agentic-setup, opentide.org/docs/mcp"
    gap={40}
  >
    <div style={{ display: 'grid', gridTemplateColumns: '500px 500px 1fr', gap: 40, paddingBottom: 16, borderBottom: '3px solid var(--ink)', fontSize: 26, fontWeight: 640 }}>
      <span>What an agent needs</span>
      <span>Submodule era</span>
      <span>opentide 0.11</span>
    </div>
    <Steps>
      <Step>
        <Need need="A contract it can read" was="JSON Schemas generated in-tree; no separate spec">
          Normative specs, generated JSON Schema, 36 versioned vocabularies
        </Need>
      </Step>
      <Step>
        <Need need="Feedback it can act on" was="Scripts and logs to interpret">
          <span>
            <M>--json</M> results, exit codes, file and line findings
          </span>
        </Need>
      </Step>
      <Step>
        <Need need="Tools it can call" was="None: shell out to scripts">
          MCP: search, chaining, coverage, validation, dry-run deploy
        </Need>
      </Step>
      <Step>
        <Need need="Knowledge it can load" was="One AGENTS.md in a separate repo">
          <span>
            27 skills and AGENTS.md via <M>opentide setup skills</M>
          </span>
        </Need>
      </Step>
      <Step>
        <Need need="Gates it cannot skip" was="CI glue rewritten per instance">
          <span>
            <M>setup ci</M>: strict validate and lint, staging first, approved promotion
          </span>
        </Need>
      </Step>
    </Steps>
  </Slide>
);

const CONTRACT = `$ opentide --json validate query --platform crowdstrike
{
  "platform": "crowdstrike",
  "valid": null,
  "supported": false,
  "ok": false,
  "status": "failed",
  "message": "query validation not supported
              for crowdstrike"
}
$ echo $?
1`;
const CliContract: Page = () => (
  <Slide
    title="The CLI is the agent’s API"
    lead="Every command answers the same way, so pipelines and agents act on results, not prose."
    source="opentide.org/docs/cli, opentide.org/docs/cli/validate"
    mainStyle={{ display: 'grid', gridTemplateColumns: '1010px 1fr', gap: 64 }}
  >
    <Code lang="cli" size={28} leading={1.6} mark={'"supported": false'} code={CONTRACT} />
    <Rows>
      <Row head="One JSON document on stdout">
        <M>"ok"</M> true or false, a status, a message. Nothing else.
      </Row>
      <Row head="Diagnostics on stderr">Logs never prefix or corrupt the document.</Row>
      <Row head="Exit codes gate CI">0 success, 1 error, 2 usage. No parsing needed.</Row>
      <Row head="Explicit by design">Unsupported checks fail with a reason CI can gate on.</Row>
    </Rows>
  </Slide>
);

const SETUP = `$ pip install 'opentide[mcp]==0.11.0'
$ opentide setup --yes --platform sentinel \\
    --ci github
$ opentide setup mcp --claude-code --yes
$ opentide setup skills --yes --claude-code \\
    --install opentide-detection-rule`;
const TREE = `detection-repo/
├── objects/
│   ├── threats/  objectives/  rules/
├── .opentide/configurations/platforms/
│   └── sentinel.toml
├── .github/workflows/  # validate, deploy
├── .mcp.json           # the MCP server
├── CLAUDE.md           # the entry point
└── .claude/skills/
    └── opentide-detection-rule/`;
const SetupWires: Page = () => (
  <Slide title="One setup wires the repo for humans, CI and agents" source="opentide.org/docs/usage/repository-setup, opentide.org/docs/cli/setup" gap={48}>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
      <Code lang="cli" size={26} leading={1.72} title="What you run" code={SETUP} style={{ height: 552 }} />
      <Code lang="shell" size={26} leading={1.72} title="What you get" code={TREE} style={{ height: 552 }} />
    </div>
    <p style={{ marginTop: 40, fontSize: 32, lineHeight: 1.4 }}>
      Generated pipelines install the exact version you ran setup with: <M>opentide==0.11.0</M>. Upgrades arrive as a reviewed diff.
    </p>
  </Slide>
);
const SetupTargets: Page = () => (
  <Slide title="What setup can wire" source="opentide.org/docs/cli/setup">
    <Rows style={{ ['--row' as string]: '52px' }}>
      <Row beside="480px 1fr" head={<span className="slide-sub">CI</span>}>
        <span style={{ fontSize: 40 }}>GitHub, GitLab, Azure DevOps</span>
      </Row>
      <Row beside="480px 1fr" head={<span className="slide-sub">Platforms</span>}>
        <span style={{ fontSize: 40 }}>Seven adapters, enabled per repo</span>
      </Row>
      <Row beside="480px 1fr" head={<span className="slide-sub">MCP hosts</span>}>
        <span style={{ fontSize: 40 }}>VS Code, Cursor, Claude Code</span>
      </Row>
      <Row beside="480px 1fr" head={<span className="slide-sub">Skills targets</span>}>
        <span style={{ fontSize: 40 }}>Claude, Cursor, Copilot, .agents</span>
      </Row>
    </Rows>
  </Slide>
);
// ── Agentic detection engineering ────────────────────────────────────────────
const DividerAgents: Page = () => (
  <Divider title="Agentic detection engineering" lead="Agents draft. The engine checks. Humans decide what reaches production." />
);

const Tool = ({ x, y, name, children }: { x: number; y: number; name: string; children: ReactNode }) => (
  <Node x={x} y={y} w={368} h={112} style={{ background: '#ffffff', padding: '0 26px' }}>
    <span className="mono" style={{ whiteSpace: 'nowrap' }}>
      {name}
    </span>
    <small>{children}</small>
  </Node>
);
const Gate = ({ x, name, kind, children }: { x: number; name: string; kind?: 'main'; children: ReactNode }) => (
  <Node x={x} y={536} w={296} h={112} kind={kind} style={{ padding: '0 26px' }}>
    {name}
    <small>{children}</small>
  </Node>
);
const AgentLoop: Page = () => (
  <Slide title="The loop: agents draft, the engine checks, humans promote" source="opentide.org/docs/usage/workflows/agentic-setup" gap={44}>
    <Panel tone="sun" style={{ position: 'absolute', left: 0, top: 0, width: 1728, height: 420 }}>
      <At x={32} y={22} size={28}>
        <b>Agent zone.</b> Safe for agents: nothing here deploys
      </At>
    </Panel>
    <Tool x={32} y={84} name="brief">
      Advisory or ask
    </Tool>
    <Tool x={464} y={84} name="search()">
      MCP: what exists
    </Tool>
    <Tool x={896} y={84} name="get_chaining()">
      MCP: threat to rule
    </Tool>
    <Tool x={1328} y={84} name="draft YAML">
      Skills and templates
    </Tool>
    <Tool x={1328} y={276} name="validation_report()">
      MCP: concrete errors
    </Tool>
    <Tool x={896} y={276} name="validate query --live">
      CLI: checks the tenant
    </Tool>
    <Tool x={464} y={276} name="deploy_rule()">
      MCP: dry_run=true
    </Tool>
    <Tool x={32} y={276} name="pull request">
      The diff, for review
    </Tool>
    <Arrow points={[[400, 140], [464, 140]]} />
    <Arrow points={[[832, 140], [896, 140]]} />
    <Arrow points={[[1264, 140], [1328, 140]]} />
    <Arrow points={[[1420, 196], [1420, 276]]} />
    <Arrow points={[[1600, 276], [1600, 196]]} dashed />
    <At x={1100} y={220} w={296} align="right">
      If it fails, edit again
    </At>
    <Arrow points={[[1328, 332], [1264, 332]]} />
    <Arrow points={[[896, 332], [832, 332]]} />
    <Arrow points={[[464, 332], [400, 332]]} />
    <Arrow points={[[148, 388], [148, 536]]} />
    <At x={188} y={456} size={28}>
      <b>Human gates.</b> Every real deploy follows a human decision
    </At>
    <Gate x={0} name="Human review">
      Reads the diff
    </Gate>
    <Gate x={358} name="Merge">
      A maintainer
    </Gate>
    <Gate x={716} name="STAGING">
      CI, on merge
    </Gate>
    <Gate x={1074} name="Approval">
      Protected env
    </Gate>
    <Gate x={1432} name="PRODUCTION" kind="main">
      Live detections
    </Gate>
    <Arrow points={[[296, 592], [358, 592]]} />
    <Arrow points={[[654, 592], [716, 592]]} />
    <Arrow points={[[1012, 592], [1074, 592]]} />
    <Arrow points={[[1370, 592], [1432, 592]]} />
  </Slide>
);

const SESSION = `> open socprime: Gunra                                      → T1190 · T1003
> search(query="T1190")                                     → no threat yet
+ write objects/threats/gunra-ransomware-intrusion.yaml
> search(technique="T1003.001")                             → objective credential-access exists
> get_chaining(uuid="f8817f95-…")                           → no rule implements it
~ edit objects/objectives/credential-access.yaml            → threats += aa36f6de-…
+ write objects/rules/lsass-memory-access.yaml              → sentinel · splunk
> validation_report()                                       → 0 errors
> deploy_rule(uuid="c8f282eb-…", platform="sentinel",
              dry_run=true)                                 → action: dry-run`;
const WalkSession: Page = () => (
  <Slide title="From a SOC Prime threat report to a linked chain" source="socprime.com/active-threats, StopRansomware: Gunra (13 Aug 2026), CISA AA26-222A" gap={44}>
    <Prompt size={34} style={{ padding: '32px 40px' }}>
      Turn SOC Prime’s Threat of the Month, Gunra ransomware, into Sentinel and Splunk detections. Strict validation, staged deploy.
    </Prompt>
    <Code lang="python" size={26} leading={1.62} title="Agent session" tag="opentide MCP and skills" code={SESSION} style={{ marginTop: 28 }} />
  </Slide>
);

const WalkChain: Page = () => (
  <Slide title="One new threat, one updated objective, one new rule" source="StopRansomware: Gunra (13 Aug 2026), CISA AA26-222A" gap={110}>
    <Made x={0} kind="foe" what="Threat" state="New" name="Gunra ransomware intrusion">
      T1190, T1003
      <br />
      Windows::Server
    </Made>
    <Made x={624} kind="main" what="Objective" state="Updated" name="Credential access via LSASS">
      One more threat
      <br />
      aa36f6de-…
    </Made>
    <Made x={1248} what="Rule" state="New" name="LSASS memory access">
      KQL and SPL, rule::1.1
      <br />
      STAGING
    </Made>
    <Arrow points={[[624, 240], [480, 240]]} />
    <Arrow points={[[1248, 240], [1104, 240]]} />
  </Slide>
);
const Made = ({ x, kind, what, state, name, children }: { x: number; kind?: 'foe' | 'main'; what: string; state: string; name: string; children: ReactNode }) => (
  <Node x={x} y={0} w={480} h={480} kind={kind} style={{ justifyContent: 'flex-start', padding: '40px 40px 44px' }}>
    <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      {what}
      <span className="status" style={{ borderColor: 'currentColor', color: 'inherit' }}>
        {state}
      </span>
    </span>
    <span style={{ marginTop: 44, fontSize: 52, lineHeight: 1.06, letterSpacing: '-0.035em' }}>{name}</span>
    <small style={{ marginTop: 'auto', fontSize: 28 }}>{children}</small>
  </Node>
);

const WalkReview: Page = () => (
  <Slide
    title="Then it meets the same gates as any human change"
    source="opentide.org (interactive workflow demo)"
    gap={64}
    mainStyle={{ display: 'grid', gridTemplateColumns: '1fr 780px', gap: 80 }}
  >
    <div>
      <p style={{ fontSize: 28, color: 'var(--mut)' }}>Merge request !142, merged into main</p>
      <p style={{ marginTop: 18, fontSize: 60, fontWeight: 620, lineHeight: 1.06, letterSpacing: '-0.036em' }}>
        Detect LSASS credential dumping in Gunra ransomware intrusions
      </p>
      <p style={{ marginTop: 36, fontSize: 36, lineHeight: 1.4 }}>
        Agent-drafted from SOC Prime’s Gunra report: a new threat, the LSASS objective linked, a new rule for Sentinel and Splunk.
      </p>
      <p style={{ marginTop: 32, fontSize: 28, color: 'var(--mut)' }}>
        <M>feat/lsass-credential-access</M> into <M>main</M>
      </p>
      <div style={{ display: 'flex', gap: 14, marginTop: 36 }}>
        <Status>detection-content</Status>
        <Status>sentinel</Status>
        <Status>splunk</Status>
      </div>
    </div>
    <div>
      <Code
        lang="text"
        size={26}
        leading={2.1}
        inset={36}
        title="3 files changed"
        code={`+ threats/gunra-ransomware-intrusion.yaml\n~ objectives/credential-access.yaml\n+ rules/lsass-memory-access.yaml`}
      />
      <Panel tone="main" style={{ marginTop: 32, padding: '44px 40px' }}>
        <p className="slide-sub">SOC lead approved these changes</p>
        <p style={{ marginTop: 12, fontSize: 28, lineHeight: 1.4, color: 'var(--mut)' }}>The gates did not change because an agent wrote the YAML.</p>
      </Panel>
    </div>
  </Slide>
);

const Job = ({ name, time, off, children }: { name: string; time?: string; off?: boolean; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '420px 1fr 170px', gap: 32, alignItems: 'center' }}>
    <span style={{ fontSize: 38, fontWeight: 620, letterSpacing: '-0.03em', color: off ? 'var(--mut)' : undefined }}>{name}</span>
    <span style={{ fontSize: 28, lineHeight: 1.5 }}>{children}</span>
    <span style={{ justifySelf: 'end' }}>{off ? <Status tone="past">Not run</Status> : <Status tone="full">Passed {time}</Status>}</span>
  </div>
);
const WalkCI: Page = () => (
  <Slide title="This merge only reaches STAGING" source="opentide.org (interactive workflow demo), opentide.org/docs/usage/workflows/ci-cd" lead="The pipeline comes from opentide setup ci.">
    <Rows style={{ ['--row' as string]: '32px' }}>
      <Job name="Validate" time="48s">
        <M>opentide validate --strict</M>
        <br />
        <M>opentide validate query --live</M>, for sentinel and splunk
      </Job>
      <Job name="Generate" time="33s">
        <M>opentide generate</M>: schemas, exports, docs
      </Job>
      <Job name="Deploy to staging" time="1m 12s">
        <M>opentide deploy --plan STAGING</M>
        <br />
        [STAGING] LSASS memory access, on Microsoft Sentinel and Splunk ES
      </Job>
      <Job name="Deploy to production" off>
        Protected environment, separate approval
      </Job>
    </Rows>
  </Slide>
);

const Cap = ({ tools, note, tone, status }: { tools: string; note?: string; tone?: 'full' | 'past'; status: string }) => (
  <tr>
    <td>
      <M>{tools}</M>
    </td>
    <td className="mut">{note}</td>
    <td>
      <Status tone={tone}>{status}</Status>
    </td>
  </tr>
);
const Honesty: Page = () => (
  <Slide title="Agents build on what the gates return" source="opentide.org/docs/mcp, opentide.org/docs/cli/validate">
    <Table head={['MCP tool', 'What it answers', 'Status']} cols={['42%', '36%', '22%']} pad={25} size={30}>
      <Cap tools="search, get_chaining, coverage" note="The object graph" tone="full" status="Supported" />
      <Cap tools="validate_rule, validation_report" note="Concrete errors" tone="full" status="Supported" />
      <Cap tools="deploy_rule" note="action: dry-run" status="Dry run by default" />
      <Cap tools="validate_query" note="Refuses, unless it can check the tenant" status="Only with live: true" />
      <Cap tools="run_query" note="stub: true, rows: null" tone="past" status="Not implemented" />
      <Cap tools="crowdstrike, harfanglab" note="Query checks: deploy-only" tone="past" status="supported: false" />
    </Table>
  </Slide>
);

const REFUSE = `$ opentide --json validate query \\
    --platform sentinel
{
  "platform": "sentinel",
  "supported": true,
  "ok": false,
  "status": "failed",
  "message": "Query validation checks the
              tenant. Re-run with --live."
}
# exit 1`;
const Refusal: Page = () => (
  <Slide
    title="Strict gates keep agent output threat-aligned and shippable"
    source="opentidehq/opentide #245 and #275 (22 September), #456 (7 October)"
    mainStyle={{ display: 'grid', gridTemplateColumns: '1fr 820px', gap: 72 }}
  >
    <Rows>
      <Row
        head={
          <>
            <M>validate_query</M> returned valid for garbage queries
          </>
        }
      >
        “Agents that trust the tool … will treat invalid KQL/SPL as valid.” Issue #245
      </Row>
      <Row head="A stub said it found 0 rows">
        An agent reads that as “the query ran and matched nothing”. Now it says <M>stub: true</M>, <M>rows: null</M>. PR #275
      </Row>
      <Row head="“That offline result is not a tenant check.”">
        Since 0.11.0 the bare command refuses, and names <M>--live</M>. Issue #456
      </Row>
      <p style={{ fontSize: 28 }}>Found by a first-user simulation, fixed in days.</p>
    </Rows>
    <Code lang="cli" size={26} leading={1.68} mark='Re-run with --live.' code={REFUSE} />
  </Slide>
);

const May = ({ children }: { children: ReactNode }) => <div style={{ fontSize: 32, lineHeight: 1.35 }}>{children}</div>;
const Guardrails: Page = () => (
  <Slide
    title="What agents may do, and what stays human"
    source="opentide.org/docs/usage/workflows/agentic-setup"
    mainStyle={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}
  >
    <Panel tone="sun" style={{ padding: '40px 44px', height: 690 }}>
      <p className="slide-sub" style={{ marginBottom: 26 }}>
        Let agents
      </p>
      <Rows>
        <May>Search, read and summarise objects and coverage</May>
        <May>Draft objects from templates</May>
        <May>
          <span>
            Run <M>validation_report</M> and surface concrete errors
          </span>
        </May>
        <May>Fix dangling references and vocabulary violations</May>
        <May>
          <span>
            Preview deploys with <M>dry_run=true</M>
          </span>
        </May>
      </Rows>
    </Panel>
    <Panel style={{ padding: '40px 44px', height: 690 }}>
      <p className="slide-sub" style={{ marginBottom: 26 }}>
        Keep a human in the loop
      </p>
      <Rows>
        <May>Real (non-dry-run) deploys to production</May>
        <May>Bulk promotion to PRODUCTION</May>
        <May>
          <span>
            Editing credentials or deployment plans in <M>.opentide/configurations/</M>
          </span>
        </May>
        <May>Trusting a query check that was not run against the tenant</May>
        <May>Regenerating or hand-editing UUIDs</May>
      </Rows>
    </Panel>
  </Slide>
);

const AGENTS_MD = `- Always run \`validation_report\` before proposing a rule as done.

- Never claim query validation for CrowdStrike or HarfangLab —
  they are deploy-only.

- Deploys are \`dry_run=true\` unless a human explicitly approves
  a real deploy.`;
const GuardrailsFile: Page = () => (
  <Slide
    title="Write the three guardrails into your AGENTS.md"
    lead="The agent reads them every time it starts."
    source="opentide.org/docs/usage/workflows/agentic-setup"
  >
    <Code lang="markdown" size={32} leading={1.75} title="AGENTS.md" code={AGENTS_MD} style={{ padding: '20px 16px' }} />
  </Slide>
);

const Dogfood: Page = () => (
  <Slide
    title="We build opentide the way we want detections built"
    lead="Agents draft. Gates decide. A maintainer merges."
    source="github.com/opentidehq/opentide, pypi.org/project/opentide, 9 September to 8 October 2026"
    gap={64}
  >
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: 72, rowGap: 72 }}>
      <Stat value="163" label="issues closed since 0.1.0" note="Bugs, docs, setup, migration" />
      <Stat value="150" label="pull requests merged since 0.1.0" note="Each one merged by a maintainer" />
      <div>
        <Stat value="133" label="of them drafted on cloud-agent branches" />
        <div style={{ position: 'relative', height: 24, marginTop: 18, borderRadius: 8, background: 'var(--data-rest)' }}>
          <i className="bar hot" style={{ width: '88.7%', height: 24 }} />
        </div>
      </div>
      <Stat value="3.10 to 3.14" size={84} label="Python versions in the CI matrix" note="Tests on each, lint with ruff and ty" />
      <Stat value="85%" size={84} label="coverage gate" note="CodeQL on every push and pull request" />
      <Stat value="20" size={84} label="bugs from a first-user simulation" note="On 0.3.0, fixed in 0.4.0 the next day" />
    </div>
  </Slide>
);
// ── What comes next ──────────────────────────────────────────────────────────
const DividerNext: Page = () => (
  <Divider title="What comes next" lead="Four weeks of stabilization are done. Next: more platforms, editor tooling, and the road to 1.0." />
);

// The day each of the 26 releases came out, counted from 9 September 2026 (dates on PyPI).
const RELEASES = [0, 2, 2, 2, 4, 4, 6, 7, 7, 9, 9, 12, 14, 14, 14, 14, 15, 15, 19, 20, 21, 22, 23, 26, 27, 28];
const MINOR = [1, 10, 12, 13, 14, 15, 20, 21, 24, 25, 26];
const day = (d: number) => 12 + d * 54;
const count = (n: number) => 560 - n * 20.5;
const STAIRS = RELEASES.map((d, i) => (i ? `H${day(d)} V${count(i + 1)}` : `M${day(d)} ${count(1)}`)).join(' ');
const Milestone = ({ d, n, v, right, y, children }: { d: number; n: number; v: string; right?: boolean; y: number; children: ReactNode }) => (
  <>
    <Arrow points={[[day(d), y < count(n) ? y + 34 : y], [day(d), y < count(n) ? count(n) - 12 : count(n) + 12]]} head={false} width={2} />
    <At x={right ? day(d) + 14 : day(d) - 514} y={y} w={500} align={right ? 'left' : 'right'}>
      <b>{v}</b> {children}
    </At>
  </>
);
const Velocity: Page = () => (
  <Slide
    title="26 releases in four weeks"
    lead="The stabilization window: bugs, docs, deployers, agent setup and migration. No new platforms."
    source="pypi.org/project/opentide, opentide CHANGELOG.md"
    gap={40}
  >
    <svg width={1728} height={620} viewBox="0 0 1728 620" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0 }}>
      <path d="M0 560 H1566" stroke="var(--ink)" strokeWidth={3} />
      <path d={STAIRS} fill="none" stroke="var(--data-2)" strokeWidth={5} strokeLinejoin="round" />
      {RELEASES.map((d, i) => (
        <circle key={`${d}-${i}`} cx={day(d)} cy={count(i + 1)} r={MINOR.includes(i + 1) ? 9 : 6} fill={MINOR.includes(i + 1) ? 'var(--data-1)' : '#ffffff'} stroke="var(--data-1)" strokeWidth={3} />
      ))}
    </svg>
    <Milestone d={0} n={1} v="0.1.0" right y={395}>
      first public beta
    </Milestone>
    <Milestone d={4} n={6} v="0.1.5" right y={496}>
      weekly ATT&amp;CK and MISP ingest
    </Milestone>
    <Milestone d={14} n={13} v="0.4.0" right y={450}>
      first-user bug sweep
    </Milestone>
    <Milestone d={20} n={20} v="0.7.0" y={70}>
      share to MISP
    </Milestone>
    <Milestone d={21} n={21} v="0.8.0" right y={370}>
      strict CI gates
    </Milestone>
    <Milestone d={26} n={24} v="0.9.0" y={0}>
      rule review dates
    </Milestone>
    <Milestone d={28} n={26} v="" right y={230}>
      <span style={{ position: 'absolute', left: 0, top: 0, width: 160 }}>
        <b>0.11.0</b> tenant query check
      </span>
    </Milestone>
    <span className="num" style={{ position: 'absolute', left: 1546, top: -14, fontSize: 112, fontWeight: 620, letterSpacing: '-0.055em', lineHeight: 1 }}>
      26
    </span>
    <Day d={0}>9 Sep</Day>
    <Day d={7}>16 Sep</Day>
    <Day d={14}>23 Sep</Day>
    <Day d={21}>30 Sep</Day>
    <Day d={28}>7 Oct</Day>
    <At x={0} y={0} size={28}>
      <svg width={18} height={18} viewBox="0 0 18 18" aria-hidden="true" style={{ display: 'inline-block', marginRight: 10 }}>
        <circle cx={9} cy={9} r={9} fill="var(--data-1)" />
      </svg>
      11 minor releases
      <br />
      <svg width={18} height={18} viewBox="0 0 18 18" aria-hidden="true" style={{ display: 'inline-block', marginRight: 10 }}>
        <circle cx={9} cy={9} r={7} fill="#ffffff" stroke="var(--data-1)" strokeWidth={3} />
      </svg>
      15 patches
    </At>
  </Slide>
);
const Day = ({ d, children }: { d: number; children: string }) => (
  <At x={d ? day(d) - 60 : 0} y={576} w={120} align={d ? 'center' : 'left'}>
    {children}
  </At>
);

const Item = ({ status, rfc, title, children }: { status: 'Accepted' | 'Draft' | 'In progress' | 'Planned'; rfc?: string; title: ReactNode; children?: ReactNode }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24 }}>
    <span>
      <span style={{ display: 'block', fontSize: 32, fontWeight: 600, lineHeight: 1.25, letterSpacing: '-0.02em' }}>{title}</span>
      {children && <span style={{ display: 'block', marginTop: 6, fontSize: 26, lineHeight: 1.35, color: 'var(--mut)' }}>{children}</span>}
    </span>
    <Status tone={status === 'In progress' ? 'full' : status === 'Planned' ? 'past' : undefined}>
      {status}
      {rfc && `, RFC ${rfc}`}
    </Status>
  </div>
);
const Theme = ({ name, children }: { name: string; children: ReactNode }) => (
  <div>
    <p className="slide-sub" style={{ marginBottom: 24 }}>
      {name}
    </p>
    <Rows style={{ ['--row' as string]: '30px' }}>{children}</Rows>
  </div>
);
const Roadmap: Page = () => (
  <Slide
    title="Where opentide goes next: platforms and the editor"
    source="opentide issues #143, #332, #386, #431, specifications/rfcs"
    mainStyle={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 96 }}
  >
    <Theme name="Platforms">
      <Item title="Elastic Security" status="Accepted" rfc="0007">
        Deploy via the detection engine
      </Item>
      <Item title="Sysdig Secure" status="Draft" rfc="0004">
        Falco-native rule schema
      </Item>
      <p style={{ fontSize: 28, lineHeight: 1.4 }}>Today: 7 platforms, 5 with a tenant query check and 2 deploy-only.</p>
    </Theme>
    <Theme name="In the editor">
      <Item title="Native language server" status="In progress">
        KQL, SPL and Tide YAML, in Rust with tree-sitter. Ships inside opentide[lsp]
      </Item>
      <Item title="VS Code extension" status="Planned">
        Replaces opentide setup vscode
      </Item>
      <Item title="One-click agent plugins" status="Planned">
        Skills and MCP in one install
      </Item>
    </Theme>
  </Slide>
);
const RoadmapModel: Page = () => (
  <Slide
    title="Where opentide goes next: the model and 1.0"
    source="opentide issues #50, #187, #374, #394, #396, #410"
    mainStyle={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 96 }}
  >
    <Theme name="A stronger model">
      <Item title="rule::2.0 alongside rule::1.x" status="Planned">
        Both shapes in one workspace
      </Item>
      <Item title="Portable rule validation" status="Planned">
        A disabled platform warns, not fails
      </Item>
      <Item title="Deployment state out of YAML" status="Planned">
        Vendor rule ids in state shards
      </Item>
      <Item title="Schemas for config TOML" status="Planned">
        Pydantic models and JSON Schema
      </Item>
    </Theme>
    <Theme name="Toward 1.0">
      <Item title="CoreTide shims removed" status="Planned">
        Legacy import paths end at 1.0
      </Item>
      <Item title={<M>--logs json|verbose|debug</M>} status="Planned">
        Replaces --json, adds --version
      </Item>
      <Item title="Per-platform skill packs" status="Planned">
        sentinel-ops, splunk-ops, …
      </Item>
      <Item title="RFC-driven specs" status="Accepted" rfc="0001">
        Issue, RFC, spec, pull request
      </Item>
    </Theme>
  </Slide>
);

const Stop = ({ x, y, kind, name, children }: { x: number; y: number; kind?: 'main' | 'now' | 'human'; name: string; children: ReactNode }) => (
  <Node x={x} y={y} w={384} h={132} kind={kind === 'human' ? undefined : kind} style={kind === 'human' ? { background: '#ffffff', boxShadow: 'inset 0 0 0 4px var(--ink)' } : undefined}>
    {name}
    <small>{children}</small>
  </Node>
);
const Span = ({ x, w, y, children }: { x: number; w: number; y: number; children: ReactNode }) => (
  <>
    <i style={{ position: 'absolute', left: x, top: y, width: w, height: 14, border: '3px solid var(--ink)', borderBottom: 0 }} />
    <At x={x} y={y - 44} size={28}>
      {children}
    </At>
  </>
);
const NorthStar: Page = () => (
  <Slide title="The north star: intel to reviewed, deployed detection in under an hour" source="opentide at FIRST CTI 2026, opentide at CERT-EU AI workshop, June 2026" gap={44}>
    <Span x={448} w={1280} y={44}>
      <b>Today</b> about 15 minutes per agent-authored pull request (AgenTide trials)
    </Span>
    <Stop x={0} y={76} name="Intel lands">
      SOC Prime report
    </Stop>
    <Stop x={448} y={76} name="Agent drafts" kind="now">
      The chain, in YAML
    </Stop>
    <Stop x={896} y={76} name="Engine validates">
      Strict, and live queries
    </Stop>
    <Stop x={1344} y={76} name="Pull request opened">
      Branch, diff, CI gates
    </Stop>
    <Arrow points={[[384, 142], [448, 142]]} />
    <Arrow points={[[832, 142], [896, 142]]} />
    <Arrow points={[[1280, 142], [1344, 142]]} />
    <Arrow points={[[1536, 208], [1536, 254], [192, 254], [192, 300]]} />
    <Stop x={0} y={300} name="Human review" kind="human">
      Approves the merge
    </Stop>
    <Stop x={448} y={300} name="STAGING">
      On merge
    </Stop>
    <Stop x={896} y={300} name="Human approves" kind="human">
      Promotion, separately
    </Stop>
    <Stop x={1344} y={300} name="PRODUCTION" kind="main">
      Protected environment
    </Stop>
    <Arrow points={[[384, 366], [448, 366]]} />
    <Arrow points={[[832, 366], [896, 366]]} />
    <Arrow points={[[1280, 366], [1344, 366]]} />
    <At x={0} y={466} w={1728} size={32}>
      <b>Target</b> sub-hour from intel to STAGING, a human approving every promotion
    </At>
    <At x={0} y={556} w={1728} size={44} style={{ fontWeight: 620, letterSpacing: '-0.035em', lineHeight: 1.15 }}>
      “You choose how much runs with you — and how much runs on its own.”
    </At>
  </Slide>
);

const START = `# pin the engine, with the MCP server extra
$ pip install 'opentide[mcp]==0.11.0'

# scaffold a detection repo: Sentinel + GitHub CI
$ opentide setup --yes --platform sentinel --ci github

# wire your agent in: writes .mcp.json
$ opentide setup mcp --claude-code --yes

# schemas, templates, vocabularies, snippets
$ opentide generate

# the same strict gate your CI runs
$ opentide validate --strict`;
const GetStarted: Page = () => (
  <Slide
    title="Start in five commands"
    lead="From an empty folder to a validated detection repo, with your agent wired in."
    source="opentide.org/docs/usage/quickstart"
    gap={44}
    mainStyle={{ display: 'grid', gridTemplateColumns: '1060px 1fr', gap: 80 }}
  >
    <Code lang="cli" size={26} leading={1.58} code={START} />
    <div>
      <img src={qrOpentide} alt="QR code: opentide.org" style={{ width: 260, height: 260, display: 'block', margin: '-8px 0 28px -8px' }} />
      <Rows style={{ ['--row' as string]: '15px' }}>
        <Row head="Docs">opentide.org/docs/usage</Row>
        <Row head="Source">github.com/opentidehq</Row>
        <Row head="From CoreTide">opentide.org/docs/usage/migration</Row>
      </Rows>
    </div>
  </Slide>
);

const HighTide: Page = () => (
  <Close
    title={
      <>
        Agents write the queries.
        <br />
        The spec keeps them <span className="sun-t">aligned</span>.
      </>
    }
    lead="Ontology, taxonomy, engine and gates. Open source, EUPL-1.2, forever free."
    links={['opentide.org', 'github.com/opentidehq']}
  />
);

export const meta: SlideMeta = {
  title: 'opentide — the engine behind agentic detection engineering',
  createdAt: '2026-10-08T13:43:24.053Z',
  theme: 'opentide',
};

// Speaker notes, index-aligned with the page list below.
export const notes: (string | undefined)[] = [
  `Welcome. This talk is about opentide: what it is, why it matters, why we re-released it as a CLI for agentic detection engineering, and where it goes next.
The water on the right is the talk in one picture. The current is the sea of events, and the red trails are threats loose in it. Keep an eye on them: by the last slide they are caught.`,
  `If you remember one sentence: opentide is the battle-hardened detection engineering standard for teams adopting detection-as-code and scaling their output, with or without agents.
Five parts. Why it matters. What opentide actually is. Why we re-released it as a CLI. What agentic detection engineering looks like in practice. And what comes next.`,
  `Part one. Why does any of this matter? Because intelligence moves faster than detection engineering can, and agents just changed what is scarce.`,
  `This is the shape every SOC knows. Intel volume keeps climbing: advisories, CVEs, campaigns, OSINT, thousands of items a month. The number of people who can turn a report into a validated, deployed detection does not climb with it.
Each TTP costs hours: read, model, write, tune, deploy. So the output is tens of production-ready rules a month. The bottleneck was never the strategy. It was the capacity to execute it.`,
  `And when teams try to scale by hand, detection engineering breaks in five predictable ways. Content drift: the same rule described two ways. No thread from threat to rule: nobody can say why a rule exists. Multi-platform sprawl: one idea rewritten per SIEM and EDR. Copy-paste reuse through submodules and forks. And unsafe automation: scripts and now agents editing YAML with no schema and no quality gate.
Keep the last one in mind; it is the one that gets worse with agents.`,
  `A quick word on coverage. "We cover 85% of ATT&CK" is the sentence everyone has said and nobody can defend. A technique heatmap is flat: it does not say for which threat, with which signal, on which platform, deployed where.
A threat-informed model adds the missing dimensions: atomic threat vectors instead of techniques, surface and terrain, scored impact, attack-path chaining, links to actors and intel, and detection decomposed into objectives, signals and rules.`,
  `Now the turn. Agents made the query cheap. Writing a KQL or SPL query went from hours to seconds. But trusting that query did not get cheaper at all: is it valid, does it map to a real threat, does it duplicate something, is it deployed where it should be, who reviewed it?
So what becomes scarce is not text. It is a spec that defines what a detection is, threat alignment from threat to rule, quality gates no author can skip, and one model you can maintain across platforms. That is what opentide is.`,
  `Part two. What opentide is, concretely: a normative spec, an engine you pin, and a graph of objects that turns threat intelligence into deployed, documented detections.`,
  `opentide is a spec and an implementation. Three layers. The specifications repository is the contract: normative markdown with MUST and SHOULD, the object specs, 36 vocabularies, fixtures, and an RFC process. The opentide package is the engine you pin: one package with the CLI, the Python SDK, the MCP server and seven platform adapters. The JSON Schema is generated from the same models as the code, so they cannot drift.
And your detection repository stays the source of truth. The spec does not ship detections; the package does not hold your YAML.`,
  `The object model is three objects answering three questions. A threat, or threat vector: what do we defend against? An objective: what are we trying to detect, decomposed into signals? A rule: how do we detect it, on which platform?
References point back: a rule's detection_model points at its objective, an objective lists the threats it covers. Coverage flows forward. That is the graph everything else in this talk stands on.`,
  `Here is one real chain, and we will reuse it later in the agent walkthrough. A threat: a Gunra ransomware intrusion from SOC Prime's Threat of the Month, mapped to T1190 and T1003 with its attack surface. An objective: credential access via LSASS, with a behavioural signal. A rule: LSASS memory access, with a Sentinel KQL and a Splunk SPL configuration, still in STAGING.
The links are UUIDs, marked here. Rename or move files freely; the graph holds. And note rule 1.1: it records when a human last reviewed it.`,
  `The unit of coverage is the signal: one objective, credential access via LSASS, breaks down into three observable signals.
The first is implemented in Sentinel and Splunk, the second in Defender, and the third has no rule, so the graph shows a gap instead of hiding it.`,
  `Ask the MCP server about T1003 and it answers covered, through T1003.001: true at technique level, and exactly why a heatmap flatters.
The same graph lets validate catch orphan rules, dangling references, duplicate UUIDs and circular chains, while a coverage island, a threat no objective covers, is valid but visible.
Next: how these objects travel from YAML to production.`,
  `Every object goes through the same five stages: author, generate, validate, deploy, document.
generate writes schemas, templates, vocabularies and snippets deterministically, so they are safe to commit, and validate --strict exits 1 on any schema, UUID, reference or vocabulary problem, which blocks the merge.
deploy goes per platform and tenant, staging first, and generate docs writes the wiki with chaining diagrams and ATT&CK coverage.`,
  `You do not hand-write the pipeline: opentide setup ci generates it for GitHub, GitLab or Azure, pinned to the version you run, and production deploys from a protected environment with its own approval.
Next: what sits behind deploy.`,
  `One rule object deploys to seven platforms.
For five of them opentide checks the query against your tenant. Since 0.11 that is the only query check: you pass --live, or the command refuses.
CrowdStrike and HarfangLab deploy, but opentide cannot check their queries, so they are flagged as deploy-only, in the JSON and in our agent guardrails.
Elastic Security is next, with RFC 0007 accepted, and Sysdig with Falco is in draft. Next: the three ways in.`,
  `There are three ways into opentide and one engine behind them.
Humans and CI use the CLI, Python tools and tests use the SDK, and agents in the editor use the MCP server.
All three run the same validator on the same rule, and get back an exit code, a typed result or a structured issue list.
So an agent never gets a softer answer than your CI does. Next: the repositories around that engine.`,
  `The project is split so that each repository has one job.
specifications is the contract, under CC-BY-4.0, with 36 vocabularies and an RFC process. library is shared content, 246 threats, 11 objectives and 8 rules at TLP:CLEAR, and explorer is the UI to browse it.
skills ships 27 agent skills for Claude Code, Cursor, Codex, Copilot and Kiro, opentide.org documents it all, and the engine runs against your own detection repo, which stays yours.
Coming next: a Rust language server for KQL, SPL and Tide YAML, and a VS Code extension. That is what opentide is; now, why we re-released it.`,
  `Chapter three, and the reason for this talk: why we moved the engine from a git submodule to a CLI. Short version: the shape that worked inside one team did not scale to many teams, and it could not serve agents.`,
  `None of this was written for a launch. TIDeMEC, then CoreTIDE, ran inside the European Commission CSOC for years: Hack.lu in 2023, FIRST TC Amsterdam in 2024, open source in February 2025, and AgenTide at FIRST CTI in March.
The re-release has its own timeline. In April we wrote the plan down as Project TideKit, CoreTide issue 60. In June we argued, at the CERT-EU workshop, that the query is becoming a commodity. On 22 June the new repository was created and phases zero to nine landed the same day. 0.1.0 shipped on 9 September; 0.11.0 four weeks later.`,
  `We did not have to guess what was wrong. Our own issue trackers made the case.
Client CI pulled whatever the engine was that day, so one upstream commit broke pipelines: CoreTide issue 3. The CI template pulled remote includes that pulled more includes: InitTide 5. The template's own sample rule failed validation on day one: InitTide 12. The orchestration scripts only ran inside CI. Schemas were maintained in three places, and there were zero unit tests.
And the epic that started it all says it plainly: a submodule with sys.path hacks and a 1,546-line monolith entry point.`,
  `So this is the before and after. Before: the engine lived in your repository, found by walking git and patching sys.path, run through scripts under Orchestration. After: pip install a pinned version and use a stable API or a stable command.`,
  `Three pains, three fixes. Unpinned upgrades become a version pin. Seven CI-only scripts become one entry point. Copied CI glue becomes a generated pipeline.`,
  `The plan was written down in April as Project TideKit: a versioned Python package on PyPI with a CLI, an MCP server and a clean API.
Six decisions shaped it. A new repository, so every pinned instance keeps working. A registry, not an orchestrator: the CLI owns CI context and exit codes. One entry point for every operation. Platforms as repository configuration, not install-time choices. Onboarding as a command, with generated CI. And no generic migrate command: an agent prompt plus a human-reviewed diff.
And it was planned to be built by an agent fleet. Phases zero to nine merged the day the repository was created.`,
  `Why a CLI, and not just a library? Because ergonomics is where adoption lives, and every row here has an issue or a pull request behind it.
Install is one pip command. Upgrades are a pinned version and a changelog. Onboarding is opentide setup. Seven CI-only scripts became one command tree whose help answers in two tenths of a second. CI is generated for GitHub, GitLab and Azure. Results come back as one JSON document with exit codes. It is smoke-tested on Linux, macOS and Windows. And agents get an MCP server and skills, wired by the same setup.`,
  `On launch day we archived six repositories and replaced each with one part of a coherent stack. CoreTide became the package; InitTide became opentide setup; ShareTide became the library; WikiTide became generated docs and the explorer; AgentTide became the skills repository; the SyntaxTide experiment becomes a real language server.
Nothing was deleted: history stays, pinned SHAs keep working, and instances migrate when they next touch CI.`,
  `Here is the agentic argument in one table. An agent is only as good as the contract it is held to. It needs a contract it can read, feedback it can act on, tools it can call, knowledge it can load, and gates it cannot skip.
The submodule gave agents scripts to run. The package gives them a contract to keep: normative specs and generated schemas, a JSON contract CI can gate on, an MCP server, 27 skills, and generated CI with staged promotion.`,
  `A CLI is the most universal tool interface an agent has, so the contract matters. With --json every command writes exactly one JSON document to stdout; diagnostics go to stderr; exit codes are 0, 1 or 2. The backlog is explicit about why: a headless JSON report for agents, no rich console output in the core path.
Look at the example: CrowdStrike queries cannot be checked, so the result says so explicitly, with a reason. CI and agents can branch on that.`,
  `And all of it is wired by one command family: pip install, opentide setup with your platform and CI provider, setup mcp for your editor, setup skills for your agent harness.
You get object folders, platform configuration, a generated pipeline pinned to the exact version you ran, an MCP config, and the agent's entry point and skills.`,
  `The same command family covers the rest of your estate: CI on GitHub, GitLab or Azure DevOps, seven platform adapters enabled per repository, three MCP hosts, and four targets for the skills.
That is the starting line for agentic detection engineering, which is the next chapter.`,
  `Chapter four: agentic detection engineering.
We have seen why the engine exists and why we re-released it with agent-native surfaces: the MCP server, the skills, the JSON contract.
Now let's watch it work, and look at the guardrails that keep it safe.
One line for the whole chapter: agents draft, the engine checks, humans decide what reaches production.`,
  `This is the safe workflow from the agentic setup docs.
In the yellow zone the agent works from a brief: it searches the graph, reads the lineage with get_chaining, and drafts YAML with the skills.
Then the engine checks the draft: validation_report until it is clean, a live query check against the tenant from the CLI, and a dry-run deploy.
Nothing in that zone deploys: the agent's output is a pull request.
From there humans own every gate: review, merge, an automatic deploy to STAGING, and a separate approval before PRODUCTION.
Let's run one real example through it.`,
  `Here is a worked example on real intel: SOC Prime's Threat of the Month.
The prompt asks for deployable Sentinel and Splunk detections from SOC Prime's Threat of the Month: Gunra ransomware, CISA advisory AA26-222A. Gunra actors exploit internet-facing services and stolen credentials, move laterally with Impacket, and dump credentials before double-extortion encryption.
The agent finds no threat for it and writes one, finds the existing LSASS credential-access objective, and learns from get_chaining that no rule implements it.
It links the threat, writes the rule for both platforms, gets zero errors from validation_report, and previews the Sentinel deploy as a dry run.`,
  `One new threat, one updated objective, one new rule, linked by UUID. And then it goes where every change goes.`,
  `It lands as an ordinary merge request: 142, labelled detection-content, sentinel and splunk, approved by the SOC lead.`,
  `The pipeline from opentide setup ci validates in 48 seconds, strict validation plus the live query check on both platforms, regenerates schemas, exports and docs in 33 seconds, and deploys to STAGING in a minute twelve.
Production is not part of this merge: promotion runs from a protected environment and needs its own approval.
The gates did not change because an agent wrote the YAML.
But gates are only as good as the tools behind them.`,
  `Agents build on what the gates return, so the gates have to be strict.
Deploys are dry runs by default, validate_query refuses unless you ask for the live tenant check, run_query says it is a stub with rows null, and CrowdStrike and HarfangLab answer supported false.`,
  `We learned this on our own code: on September 22nd a first-user simulation caught validate_query returning valid true for garbage queries, and a stub answering rows zero, which an agent reads as "the query ran and matched nothing".
Both were fixed within days, and since 0.11.0 the bare query check refuses and tells you to re-run with --live.
Strict gates are what keep agent output threat-aligned and shippable.`,
  `So where is the line?
Let agents search, read and summarise, draft from templates, run validation_report and fix what it finds, like dangling references and vocabulary violations, and preview deploys as dry runs.
Keep a human on real production deploys, bulk promotion to PRODUCTION, the credentials and deployment plans in .opentide/configurations, any query check that did not run against the tenant, and UUIDs.`,
  `Write the three guardrails into your AGENTS.md, so the agent reads them every time it starts.`,
  `We hold ourselves to the same loop: TideKit planned the rebuild for an agentic fleet, and that is still how the project runs.
Since 0.1.0 on September 9th: 163 issues closed and 150 merged pull requests, 133 of them drafted on cloud-agent branches, each one merged by a maintainer.
The gates are the same for every author: tests on Python 3.10 to 3.14, an 85 percent coverage gate, CodeQL on every push and pull request. When a first-user simulation of 0.3.0 filed twenty bugs, 0.4.0 fixed them the next day.
Agents draft, gates decide, a maintainer merges, which brings us to what comes next.`,
  `Last chapter: what comes next.
The four-week stabilization window that opened with 0.1.0 on September 9 closed on October 7 with 0.11.0.
From here the work points three ways: more platforms, tooling inside the editor, and the road to 1.0.
First, a quick look at how those four weeks went.`,
  `Twenty-six releases in four weeks, all on PyPI: 0.1.0, the first public beta, on September 9, through 0.11.0 on October 7.
Filled dots are minors, hollow dots are patches; the window allowed bugs, docs, deployers, agent setup and migration, and no new platforms.
The milestones: weekly ATT&CK and MISP ingest in 0.1.5, the first-user bug sweep in 0.4.0, sharing to MISP in 0.7.0, strict CI gates in 0.8.0, review dates in rule::1.1 with 0.9.0, and in 0.11.0 the query check became a check against the tenant.
Behind the curve: 150 merged pull requests since 0.1.0, 133 of them from cloud-agent branches, every one merged by a maintainer.
So where does it go from here?`,
  `Four directions, all tracked in public issues and RFCs, with clear statuses: planned means planned.
Platforms: Elastic Security has an accepted RFC; Sysdig Secure with Falco-native rules is still a draft.
In the editor: a native language server for KQL, SPL and Tide YAML, in Rust on tree-sitter, shipping inside opentide[lsp], then a VS Code extension and one-click agent plugins for skills plus MCP.`,
  `A stronger model: rule::2.0 next to rule::1.x, portable validation, deployment state out of the YAML, and schemas for configuration.
Toward 1.0: the legacy CoreTide shims go, a --logs flag replaces --json, skills come as per-platform packs, and every spec change keeps going through an RFC.
All of it serves one north star.`,
  `The north star, stated at the CERT-EU AI workshop in June: intel to a reviewed, deployed detection in under an hour.
Follow the arrows: the filled boxes are the agent and the engine, and they are quick; the two outlined boxes are human gates, and they stay.
Today we measure about fifteen minutes per agent-authored pull request: six agent PRs and thirty-plus objects in the AgenTide trials we showed at FIRST CTI.
The target is sub-hour from intel to staging, with a human approving every promotion to production.
As opentide.org puts it: you choose how much runs with you, and how much runs on its own.`,
  `You can start today, in five commands, from an empty folder.
Pin the engine with the MCP extra, scaffold a repo with a platform and CI, wire your agent to the MCP server, generate schemas and templates, then run the same strict gate your CI runs.
The docs, the quickstart and the CoreTide migration guide are on opentide.org; the code is under opentidehq on GitHub and the package is on PyPI.
Scan the code for opentide.org.`,
  `Agents write the queries; that part is now cheap.
What opentide adds is spec-driven detection engineering: an ontology and a taxonomy, threat alignment, quality gates, and speed you can maintain.
It is open source under EUPL-1.2, and forever free.
So: pip install opentide, point your agent at it, and open your first pull request this week.
Issues, RFCs and pull requests are open at github.com/opentidehq. Thank you.`,
];

export default [
  // opening
  Opening,
  Thesis,
  // why it matters
  DividerWhy,
  Gap,
  FailureModes,
  Heatmaps,
  Commodity,
  // what opentide is
  DividerWhat,
  SpecStack,
  ObjectModel,
  YamlChain,
  Signals,
  CoverageWalk,
  Lifecycle,
  SameCommands,
  Platforms,
  ThreeDoors,
  Ecosystem,
  // why we re-released it
  DividerWhyNow,
  Heritage,
  Backlog,
  Submodule,
  ThreeFixes,
  TideKit,
  WhyCLI,
  Archived,
  AgentNeeds,
  CliContract,
  SetupWires,
  SetupTargets,
  // agentic detection engineering
  DividerAgents,
  AgentLoop,
  WalkSession,
  WalkChain,
  WalkReview,
  WalkCI,
  Honesty,
  Refusal,
  Guardrails,
  GuardrailsFile,
  Dogfood,
  // what comes next
  DividerNext,
  Velocity,
  Roadmap,
  RoadmapModel,
  NorthStar,
  GetStarted,
  HighTide,
] satisfies Page[];
