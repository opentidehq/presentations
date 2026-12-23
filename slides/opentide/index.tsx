import { type DesignSystem, type Page, type SlideMeta, Step, Steps } from '@open-slide/core';
import type { ReactNode } from 'react';
import bitdefender from '@assets/platforms/bitdefender.svg';
import carbonBlack from '@assets/platforms/carbon-black.svg';
import crowdstrike from '@assets/platforms/crowdstrike.svg';
import datadog from '@assets/platforms/datadog.svg';
import defender from '@assets/platforms/defender.svg';
import elastic from '@assets/platforms/elastic.svg';
import exabeam from '@assets/platforms/exabeam.png';
import falco from '@assets/platforms/falco.svg';
import googleSecops from '@assets/platforms/google-secops.svg';
import graylog from '@assets/platforms/graylog.svg';
import harfanglab from '@assets/platforms/harfanglab.png';
import sentinel from '@assets/platforms/sentinel.svg';
import sentinelone from '@assets/platforms/sentinelone.svg';
import splunk from '@assets/platforms/splunk.svg';
import { Arrow, At, Close, Code, Cover, Divider, LoopWays, M, Mark, Node, Panel, Prompt, Row, Rows, Slide, Stat, Status, Table } from '../../kit';
import qrOpentide from './assets/qr-opentide-org.svg';

// The founding deck: the engine behind agentic detection engineering (October 2026, facts brought to
// opentide 1.4.1 in December 2026). Terminal output and JSON come from runs of 1.4.1.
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
    meta="opentide.org, opentide 1.4.1, December 2026"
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
        <Row head="Maintainability">One model across fourteen platforms, versioned in git.</Row>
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
  <Slide title="Spec-driven development for detection engineering" source="specifications/SPECS.md and vocabularies/, opentide docs/internal/adr/0001, opentide 1.4.1">
    <Layer y={0} name="specifications" role="The spec, normative, CC-BY-4.0">
      Ontology: <M>threat::1.1</M>, <M>objective::1.1</M>, <M>rule::1.1</M>
      <br />
      Taxonomy: 33 versioned vocabularies, fixtures, RFCs
    </Layer>
    <Arrow points={[[80, 164], [80, 232]]} />
    <At x={116} y={180} size={26}>
      The spec becomes Rust models, and the models write the JSON Schema: generated, never edited
    </At>
    <Layer y={232} main name="opentide" role="The engine you pin, EUPL-1.2">
      One Rust core: CLI, MCP server, language server, 14 platforms
      <br />
      SDKs for Python, Node.js and Rust, all on the same models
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
    <Kind x={0} kind="foe" name="Threat" schema="threat::1.1" question="What do we defend against?" fields="Severity, impact, leverage, viability, terrain, surface, ATT&CK techniques, actors, chaining" />
    <Kind x={624} kind="main" name="Objective" schema="objective::1.1" question="What are we trying to detect?" fields="Priority, type, composition, the threats it covers, and signals with their methodology, entities and data" />
    <Kind x={1248} name="Rule" schema="rule::1.1" question="How do we detect it, on which platform?" fields="Severity, techniques, the objective it implements, and one block per platform" />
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
  schema: threat::1.1
  tlp: clear
threat:
  severity: Significant incident
  impact: [Data Breach]
  viability: Likely
  surface:
    - OS::Windows::Server
  mitre_attack: [T1190, T1003]
  killchain: Exploitation`;
const YAML_OBJECTIVE = `name: Credential access via LSASS
metadata:
  uuid: ${OBJECTIVE_ID}
  schema: objective::1.1
objective:
  priority: High
  type: Threat
  threats:
    - ${THREAT_ID}
  signals:
    - name: LSASS process access
      methodology: Behavioural
      entities:
        - Host::Process
        - Host::Hostname`;
const YAML_RULE = `name: LSASS memory access
metadata:
  uuid: c8f282eb-0286-…
  schema: rule::1.1
detection_model: ${OBJECTIVE_ID}
configurations:
  sentinel:
    status: STAGING
    query: |
      DeviceEvents
      | where FileName =~ "lsass.exe"
  splunk:
    status: STAGING
    query: |
      \`sysmon\` EventCode=10`;
const YamlChain: Page = () => (
  <Slide title="One chain. Three files. Linked by UUID." source="Validated with opentide 1.4.1, opentide.org/docs/usage/concepts/object-model">
    <Code lang="yaml" size={24} leading={1.52} inset={28} mark={[THREAT_ID, OBJECTIVE_ID]} title="threats/gunra-ransomware…" code={YAML_THREAT} style={{ position: 'absolute', left: 0, top: 0, width: 528, height: 636 }} />
    <Code lang="yaml" size={24} leading={1.52} inset={28} mark={[THREAT_ID, OBJECTIVE_ID]} title="objectives/credential-access…" code={YAML_OBJECTIVE} style={{ position: 'absolute', left: 552, top: 0, width: 540, height: 636 }} />
    <Code lang="yaml" size={24} leading={1.52} inset={28} mark={[THREAT_ID, OBJECTIVE_ID]} title="rules/lsass-memory-access.yaml" code={YAML_RULE} style={{ position: 'absolute', left: 1116, top: 0, width: 612, height: 636 }} />
    <At x={0} y={668} w={1728} size={28}>
      The objective names the threat, and the rule names the objective. Rename or move files freely: the links hold. These are excerpts.
    </At>
  </Slide>
);

const Signals: Page = () => (
  <Slide
    title="The signal is the unit of coverage"
    lead="Objectives decompose into signals, rules implement them, and gaps are visible, not guessed."
    source="opentide generate docs, run against opentide 1.4.1, opentide.org/docs/usage/concepts/object-model"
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
    <Steps>
      <Step>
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
      </Step>
      <Step>
        <Arrow points={[[1468, 338], [1468, 416]]} dashed color="var(--foe)" />
        <At x={1208} y={432} w={520} align="center" size={30} style={{ color: 'var(--foe-text)', fontWeight: 600 }}>
          Gap: no rule implements this signal
        </At>
        <At x={0} y={552} w={1728} size={28}>
          The objective’s generated page says so: “1 of 3 signals has no implementing rule yet”.
        </At>
      </Step>
    </Steps>
  </Slide>
);

const COVERAGE = `coverage(technique="T1003")

{
  "technique": "T1003",
  "covered": true,
  "matched_techniques": [
    "T1003", "T1003.001"
  ],
  "rules": ["6a1f3f4b-ac54-…",
            "c8f282eb-0286-…"]
}

$ opentide info coverage --technique T1003`;
const CoverageWalk: Page = () => (
  <Slide title="Coverage is a walk of the graph" source="Run against opentide 1.4.1, opentide.org/docs/mcp/tools" mainStyle={{ display: 'grid', gridTemplateColumns: '960px 1fr', gap: 96 }}>
    <div>
      <Code lang="json" size={30} leading={1.52} title="The MCP tool, and the same question from the CLI" mark={'"T1003", "T1003.001"'} code={COVERAGE} />
    </div>
    <div>
      <p className="slide-sub" style={{ marginBottom: 24 }}>
        What the graph makes visible
      </p>
      <Rows style={{ ['--row' as string]: '34px' }}>
        <Row head="Dangling reference" beside="1fr auto">
          <Status tone="fail">Error</Status>
        </Row>
        <Row head="Duplicate UUID" beside="1fr auto">
          <Status tone="fail">Error</Status>
        </Row>
        <Row head="Threat chained to itself" beside="1fr auto">
          <Status tone="fail">Error</Status>
        </Row>
        <Row head="Signal without a rule" beside="1fr auto">
          <Status>Named in the docs</Status>
        </Row>
        <Row head="Threat without an objective" beside="1fr auto">
          <Status>
            Listed by graph()
          </Status>
        </Row>
      </Rows>
    </div>
  </Slide>
);

const Stage = ({ x, name, cmd, children }: { x: number; name: string; cmd: ReactNode; children: ReactNode }) => (
  <Node x={x} y={0} w={300} h={540} style={{ justifyContent: 'flex-start', padding: '40px 28px' }}>
    <span style={{ fontSize: 42, letterSpacing: '-0.035em' }}>{name}</span>
    <small style={{ marginTop: 22, fontSize: 30, lineHeight: 1.38 }}>{children}</small>
    <M style={{ marginTop: 'auto', fontSize: 26, lineHeight: 1.4, fontWeight: 600 }}>{cmd}</M>
  </Node>
);
const Lifecycle: Page = () => (
  <Slide title="One pipeline: author, validate, backtest, deploy, watch" source="opentide.org/docs/usage/how-it-works, opentide.org/docs/cli/backtest, opentide.org/docs/cli/drift">
    <Stage x={0} name="Author" cmd={<>opentide<br />new</>}>
      Threats, objectives and rules as YAML, from generated templates.
    </Stage>
    <Stage x={357} name="Validate" cmd={<>opentide validate<br />--strict</>}>
      Schema, UUIDs, references, vocabularies and queries. Exit 1 blocks the merge.
    </Stage>
    <Stage x={714} name="Backtest" cmd={<>opentide<br />backtest</>}>
      Replays a rule over past data and counts its alerts against a budget.
    </Stage>
    <Stage x={1071} name="Deploy" cmd={<>opentide<br />deploy</>}>
      Staging first, production behind approval. Each write is read back.
    </Stage>
    <Stage x={1428} name="Watch" cmd={<>opentide<br />drift</>}>
      Compares every tenant with git and reports what changed by hand.
    </Stage>
    <Arrow points={[[300, 270], [357, 270]]} />
    <Arrow points={[[657, 270], [714, 270]]} />
    <Arrow points={[[1014, 270], [1071, 270]]} />
    <Arrow points={[[1371, 270], [1428, 270]]} />
    <At x={0} y={588} w={1728} size={32}>
      <M>opentide generate</M> writes the schemas, the templates and a page for every object along the way.
    </At>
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
  <Slide title="The commands you run on a laptop are the commands CI runs" source="The pipeline opentide setup ci github writes, opentide 1.4.1, opentide.org/docs/usage/workflows/ci-cd" gap={64}>
    <At x={0} y={0} size={36} style={{ fontWeight: 620, letterSpacing: '-0.025em' }}>
      Pull request
    </At>
    <Lane x={0} y={64} w={284}>validate --strict</Lane>
    <Lane x={332} y={64} w={226}>lint --strict</Lane>
    <Lane x={606} y={64} w={340}>validate query --live</Lane>
    <Lane x={994} y={64} w={298}>backtest --changed</Lane>
    <Lane x={1340} y={64} w={388} kind="main">deploy --strategy PREVIEW</Lane>
    <Arrow points={[[284, 116], [332, 116]]} />
    <Arrow points={[[558, 116], [606, 116]]} />
    <Arrow points={[[946, 116], [994, 116]]} />
    <Arrow points={[[1292, 116], [1340, 116]]} />
    <Arrow points={[[1534, 168], [1534, 330]]} dashed />
    <At x={930} y={226} w={570} align="right" size={28} style={{ fontWeight: 600 }}>
      Merge, then a protected environment
    </At>
    <At x={980} y={356} w={320} align="right" size={36} style={{ fontWeight: 620, letterSpacing: '-0.025em' }}>
      Default branch
    </At>
    <Lane x={1340} y={330} w={388} kind="now">deploy --strategy RELEASE</Lane>
    <At x={980} y={510} w={320} align="right" size={36} style={{ fontWeight: 620, letterSpacing: '-0.025em' }}>
      Every night
    </At>
    <Lane x={1340} y={484} w={388}>drift</Lane>
    <Code lang="cli" size={28} code="$ opentide setup ci github --drift" style={{ position: 'absolute', left: 0, top: 330, width: 760 }} />
    <At x={0} y={484} w={860} size={32}>
      One command writes this pipeline for GitHub, GitLab or Azure, and pins the opentide version you run.
    </At>
  </Slide>
);

const Platform = ({ logo, name, id, lang, checked = 'Offline and on the tenant' }: { logo: string; name: string; id: string; lang: string; checked?: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '56px 356px 1fr', gap: 24, alignItems: 'center', height: 95, borderBottom: '2px solid var(--line)' }}>
    <img src={logo} alt="" style={{ width: 56, height: 46, objectFit: 'contain' }} />
    <span>
      <span style={{ display: 'block', fontSize: 30, fontWeight: 620, lineHeight: 1.2, letterSpacing: '-0.025em', whiteSpace: 'nowrap' }}>{name}</span>
      <M style={{ fontSize: 24, color: 'var(--mut)' }}>{id}</M>
    </span>
    <span>
      <span style={{ display: 'block', fontSize: 28, fontWeight: 600, lineHeight: 1.25, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>{lang}</span>
      <span style={{ display: 'block', fontSize: 24, lineHeight: 1.35, color: 'var(--mut)', whiteSpace: 'nowrap' }}>{checked}</span>
    </span>
  </div>
);
const Column = ({ children }: { children: ReactNode }) => <div style={{ borderTop: '3px solid var(--ink)' }}>{children}</div>;
const Platforms: Page = () => (
  <Slide
    title="One model. Fourteen platforms. No rewrites."
    lead="opentide deploys to all of them. Under each language: where its queries are checked."
    source="opentide --json info, opentide 1.4.1, opentide.org/docs/usage/concepts/platforms"
    gap={36}
    mainStyle={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignContent: 'start' }}
  >
    <Column>
      <Platform logo={sentinel} name="Microsoft Sentinel" id="sentinel" lang="KQL" />
      <Platform logo={defender} name="Microsoft Defender" id="microsoft_defender" lang="KQL" />
      <Platform logo={splunk} name="Splunk ES" id="splunk" lang="SPL" />
      <Platform logo={elastic} name="Elastic Security" id="elastic" lang="ES|QL, EQL, KQL, Lucene" />
      <Platform logo={googleSecops} name="Google SecOps" id="google_secops" lang="YARA-L" />
      <Platform logo={datadog} name="Datadog Cloud SIEM" id="datadog" lang="Datadog search" />
      <Platform logo={exabeam} name="Exabeam New-Scale" id="exabeam" lang="Exabeam Query Language" />
    </Column>
    <Column>
      <Platform logo={graylog} name="Graylog" id="graylog" lang="Lucene" />
      <Platform logo={carbonBlack} name="Carbon Black Cloud" id="carbon_black_cloud" lang="Lucene" />
      <Platform logo={sentinelone} name="SentinelOne" id="sentinel_one" lang="S1QL" checked="On the tenant" />
      <Platform logo={crowdstrike} name="CrowdStrike Falcon" id="crowdstrike" lang="CQL" checked="Offline" />
      <Platform logo={falco} name="Sysdig Secure" id="sysdig" lang="Falco" checked="Offline" />
      <Platform logo={bitdefender} name="Bitdefender" id="bitdefender" lang="YARA" checked="Offline" />
      <Platform logo={harfanglab} name="HarfangLab" id="harfanglab" lang="YARA, Sigma" checked="Offline, for YARA" />
    </Column>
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
    lead="The CLI, the SDKs and the MCP server share one object model, one validator, one deployer."
    source="opentide.org/docs/usage/choosing-an-interface"
    gap={48}
  >
    <Door x={0} name="CLI" who="Humans and CI pipelines">
      <Code lang="cli" size={24} inset={28} mark="c8f282eb-…" style={DOOR} code={`$ opentide validate \\\n    --uuid c8f282eb-… --strict\n\n# exit 0 success\n# 1 error, 2 usage`} />
    </Door>
    <Door x={584} name="SDK" who="Your tools: Python, Node.js, Rust">
      <Code lang="python" size={24} inset={28} mark="c8f282eb-…" style={DOOR} code={`from opentide import Workspace\n\nws = Workspace.open(".")\nresult = ws.validate(\n    uuids=["c8f282eb-…"])`} />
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
        One Rust core for 14 platforms, and in your editor: <M>opentide lsp start</M>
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
      Normative specs, 33 vocabularies, RFCs
      <br />
      CC-BY-4.0
    </Repo>
    <Repo x={1200} y={0} name="explorer" job="The UI">
      Browse threats, objectives, signals, rules and chains
    </Repo>
    <Repo x={0} y={530} name="skills" job="The agent brain">
      36 agent skills for Claude Code, Cursor, Codex, Copilot and Kiro
    </Repo>
    <Repo x={600} y={530} name="Your repository" job="Your content">
      Private objects, configurations and CI: the source of truth, in git
    </Repo>
    <Repo x={1200} y={530} name="opentide.org" job="The docs">
      Usage, CLI, MCP, SDK, specs, blog, playground
    </Repo>
    <Node x={600} y={288} w={528} h={150} kind="main" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', gap: 26, padding: '0 40px' }}>
      <span data-theme="blue" className="hub">
        <Mark size={76} />
      </span>
      <span>
        <span style={{ display: 'block', fontSize: 48, letterSpacing: '-0.04em', lineHeight: 1 }}>opentide</span>
        <small style={{ display: 'block', marginTop: 8, fontSize: 26 }}>CLI, SDKs, MCP, editor</small>
      </span>
    </Node>
    <Node x={0} y={308} w={400} h={110} kind="out" style={{ padding: '0 30px' }}>
      language-server
      <small>Part of opentide since 1.0</small>
    </Node>
    <Node x={1328} y={308} w={400} h={110} kind="out" style={{ padding: '0 30px' }}>
      vscode-extension
      <small>On the VS Code Marketplace</small>
    </Node>
    <Arrow points={[[690, 288], [690, 242], [264, 242], [264, 196]]} />
    <Arrow points={[[864, 288], [864, 196]]} />
    <Arrow points={[[1038, 288], [1038, 242], [1464, 242], [1464, 196]]} />
    <Arrow points={[[690, 438], [690, 484], [264, 484], [264, 530]]} />
    <Arrow points={[[864, 438], [864, 530]]} />
    <Arrow points={[[1464, 530], [1464, 484], [1038, 484], [1038, 438]]} />
    <Arrow points={[[400, 363], [600, 363]]} dashed />
    <Arrow points={[[1328, 363], [1128, 363]]} dashed />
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
          The plan: a versioned package with a CLI.
        </Event>
        <Event date="16 Jun" title="Harness over query, at CERT-EU">
          Harness and intent are the differentiator.
        </Event>
        <Event date="22 Jun" title="opentide, phases 0 to 9 on day one">
          By an agent fleet, merged the same day.
        </Event>
        <Event date="9 Sep" title="0.1.0 on PyPI, six repos archived">
          26 releases in the first four weeks.
        </Event>
        <Event date="25 Nov" title="1.0.0, on one Rust core" now>
          1.4.1, the 59th release, on 19 December.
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
const AFTER = `from opentide import Workspace

ws = Workspace.open(".")
ws.validate(uuids=[uuid])
ws.deploy_plan(uuids=[uuid],
               platform="sentinel",
               strategies=["PREVIEW"])`;
const AFTER_CLI = `$ pip install 'opentide==1.4.1'
$ opentide validate --strict
$ opentide deploy --platform sentinel --dry-run`;
const Submodule: Page = () => (
  <Slide title="The engine lived inside your repo. That had to change." gap={40} source="CoreTide#60, opentide.org/docs/sdk/workspace, run against opentide 1.4.1">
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
        Pin <M>opentide==1.4.1</M>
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
        <Row head="From CoreTide by agent prompt">A diff a human reviews. <M>opentide migrate</M> is for newer models.</Row>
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
    source="CoreTide#3, #60, #61, #68, InitTide#5, #12, opentide 1.0.0 release notes"
    gap={36}
  >
    <Table head={['', 'Submodule era', 'opentide CLI']} cols={['18%', '37%', '45%']} pad={15}>
      <Ergo name="Install" was="Clone, init the submodule, patch sys.path">
        <M>pip install opentide</M>: no Python dependency
      </Ergo>
      <Ergo name="Upgrade" was="CI pulled whatever the engine was today">
        Pin a version, read the CHANGELOG
      </Ergo>
      <Ergo name="Onboard" was="Copy a template; the sample rule failed">
        <M>opentide setup</M>: wizard or scripted flags
      </Ergo>
      <Ergo name="Operate" was="Seven scripts that only ran in CI">
        One command tree, starts in about 20 ms
      </Ergo>
      <Ergo name="Automate" was="Remote CI includes, GitLab quirks">
        <M>setup ci</M> for GitHub, GitLab, Azure
      </Ergo>
      <Ergo name="Read results" was="Logs, plus a legacy exit code 19">
        <M>--json</M>, exit codes 0, 1 and 2, file and line
      </Ergo>
      <Ergo name="Run anywhere" was="Assumed a CI runner">
        Linux, macOS and Windows; PyPI, npm, crates.io
      </Ergo>
      <Ergo name="Work with agents" was="Agents shell out and guess">
        MCP server and skills, wired by <M>setup</M>
      </Ergo>
    </Table>
  </Slide>
);

const Move = ({ y, from, was, to, children }: { y: number; from: string; was: string; to: string; children: ReactNode }) => (
  <>
    <Node x={0} y={y} w={640} h={88} kind="out" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: '0 30px' }}>
      <span style={{ color: 'var(--mut)' }}>{from}</span>
      <small>{was}</small>
    </Node>
    <Arrow points={[[640, y + 44], [736, y + 44]]} />
    <Node x={736} y={y} w={992} h={88} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: '0 30px' }}>
      <span>{to}</span>
      <small style={{ fontSize: 26, color: 'var(--ink)' }}>{children}</small>
    </Node>
  </>
);
const Archived: Page = () => (
  <Slide
    title="Six repositories archived. One coherent stack."
    lead="History stays. Pinned submodule SHAs keep resolving. New work goes into the package."
    source="github.com/opentidehq, archived 9 September 2026, replacements as of opentide 1.4.1"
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
      36 skills, multi-harness
    </Move>
    <Move y={530} from="SyntaxTide" was="LSP experiment" to="opentide lsp start">
      In the package, and in VS Code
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
      <span>opentide 1.4</span>
    </div>
    <Steps>
      <Step>
        <Need need="A contract it can read" was="JSON Schemas generated in-tree; no separate spec">
          Normative specs, generated JSON Schema, 33 versioned vocabularies
        </Need>
      </Step>
      <Step>
        <Need need="Feedback it can act on" was="Scripts and logs to interpret">
          <span>
            <M>--json</M> findings with file, line and fix, and the next command to run
          </span>
        </Need>
      </Step>
      <Step>
        <Need need="Tools it can call" was="None: shell out to scripts">
          Twelve MCP tools: search, coverage, validation, backtest, dry-run deploy
        </Need>
      </Step>
      <Step>
        <Need need="Knowledge it can load" was="One AGENTS.md in a separate repo">
          <span>
            36 skills and AGENTS.md via <M>opentide setup skills</M>
          </span>
        </Need>
      </Step>
      <Step>
        <Need need="Gates it cannot skip" was="CI glue rewritten per instance">
          <span>
            <M>setup ci</M>: strict validate and lint, backtest, staging, then production
          </span>
        </Need>
      </Step>
    </Steps>
  </Slide>
);

const CONTRACT = `$ opentide --json validate
{
  "ok": false,
  "report": { "issues": [{
    "code": "vocab_unknown",
    "path": "objects/objectives/cred….yaml",
    "line": 26, "column": 11,
    "help": "did you mean \\"Host::Process\\"?",
    "fix": { "edits": [{ "line": 26, … }] }
  }] },
  "failure": { "code": "issues_found" },
  "exit_code": 1
}`;
const CliContract: Page = () => (
  <Slide
    title="The CLI is the agent’s API"
    lead="Every command answers the same way, so pipelines and agents act on results, not prose."
    source="Run against opentide 1.4.1 and trimmed, opentide.org/docs/cli/json-output"
    mainStyle={{ display: 'grid', gridTemplateColumns: '1010px 1fr', gap: 64 }}
  >
    <Code lang="cli" size={28} leading={1.6} mark={'"help": "did you mean \\"Host::Process\\"?"'} code={CONTRACT} />
    <Rows>
      <Row head="One JSON document on stdout">
        <M>"ok"</M> true or false, a status, a message. Nothing else.
      </Row>
      <Row head="Diagnostics on stderr">Logs never prefix or corrupt the document.</Row>
      <Row head="Exit codes gate CI">0 success, 1 error, 2 usage. No parsing needed.</Row>
      <Row head="Every finding can be acted on">
        A code, a file, a line, and the edit that fixes it where there is one.
      </Row>
    </Rows>
  </Slide>
);

const SETUP = `$ pip install 'opentide==1.4.1'
$ opentide setup --yes \\
    --name "SOC Detections" \\
    --platform sentinel \\
    --ci github \\
    --mcp claude-code \\
    --skills claude-code
$ opentide generate`;
const TREE = `detection-repo/
├── objects/
│   └── threats/ objectives/ rules/
├── .opentide/configurations/platforms/
│   └── sentinel.toml
├── .github/workflows/opentide.yml
├── .mcp.json           # the MCP server
├── CLAUDE.md           # the entry point
└── .claude/skills/
    ├── detection-engineering/
    └── opentide-detection-rule/`;
const SetupWires: Page = () => (
  <Slide title="One setup wires the repo for humans, CI and agents" source="Run against opentide 1.4.1, opentide.org/docs/cli/setup" gap={48}>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
      <Code lang="cli" size={26} leading={1.72} title="What you run" code={SETUP} style={{ height: 600 }} />
      <Code lang="shell" size={26} leading={1.72} title="What you get" code={TREE} style={{ height: 600 }} />
    </div>
    <p style={{ marginTop: 40, fontSize: 32, lineHeight: 1.4 }}>
      Generated pipelines install the exact version you ran setup with: <M>opentide==1.4.1</M>. Upgrades arrive as a reviewed diff.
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
        <span style={{ fontSize: 40 }}>Fourteen, enabled per repository</span>
      </Row>
      <Row beside="480px 1fr" head={<span className="slide-sub">MCP hosts</span>}>
        <span style={{ fontSize: 40 }}>VS Code, Cursor, Claude Code, Claude Desktop</span>
      </Row>
      <Row beside="480px 1fr" head={<span className="slide-sub">Skills targets</span>}>
        <span style={{ fontSize: 40 }}>Claude Code, Cursor, Copilot, any AGENTS.md agent</span>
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
  <Slide title="The loop: agents draft, the engine checks, humans promote" source="opentide.org/docs/usage/workflows/agentic-setup, opentide.org/docs/mcp/tools" gap={44}>
    <Panel tone="sun" style={{ position: 'absolute', left: 0, top: 0, width: 1728, height: 420 }}>
      <At x={32} y={22} size={28}>
        <b>Agent zone.</b> Safe for agents: nothing here deploys
      </At>
    </Panel>
    <Steps>
      <Step>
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
        <Arrow points={[[400, 140], [464, 140]]} />
        <Arrow points={[[832, 140], [896, 140]]} />
        <Arrow points={[[1264, 140], [1328, 140]]} />
      </Step>
      <Step>
        <Tool x={1328} y={276} name="validation_report()">
          MCP: each error, its fix
        </Tool>
        <Arrow points={[[1420, 196], [1420, 276]]} />
        <Arrow points={[[1600, 276], [1600, 196]]} dashed />
        <At x={1100} y={220} w={296} align="right">
          If it fails, edit again
        </At>
      </Step>
      <Step>
        <Tool x={896} y={276} name="backtest_rule()">
          MCP: alerts it would raise
        </Tool>
        <Tool x={464} y={276} name="deploy_rule()">
          MCP: dry_run=true
        </Tool>
        <Tool x={32} y={276} name="pull request">
          The diff, for review
        </Tool>
        <Arrow points={[[1328, 332], [1264, 332]]} />
        <Arrow points={[[896, 332], [832, 332]]} />
        <Arrow points={[[464, 332], [400, 332]]} />
      </Step>
      <Step>
        <Arrow points={[[148, 388], [148, 536]]} />
        <At x={188} y={456} size={28}>
          <b>Human gates.</b> Nothing reaches production without a human decision
        </At>
        <Gate x={0} name="STAGING">
          CI, from the request
        </Gate>
        <Gate x={358} name="Human review">
          Diff and preview
        </Gate>
        <Gate x={716} name="Merge">
          A maintainer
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
      </Step>
    </Steps>
  </Slide>
);

// Machine speed: where people stand, today and where opentide is going.
const MachineSpeed: Page = () => (
  <Slide title="Detection at machine speed. People above the loop." source="opentide.org/docs/usage/workflows/ci-cd, opentide 1.4.1; above the loop is the direction, not shipped">
    <LoopWays />
  </Slide>
);

const SESSION = `> open socprime: Gunra                               → T1190, T1003
> search(query="T1190")                              → no threat yet
+ write objects/threats/gunra-ransomware-intrusion.yaml
> search(query="credential access")                  → objective f8817f95-… exists
> get_chaining(uuid="f8817f95-…")                    → no rule implements it
~ edit objects/objectives/credential-access-via-lsass.yaml
+ write objects/rules/lsass-memory-access.yaml       → sentinel, splunk
> validation_report()                                → ok: true, 2 queries checked
> backtest_rule(uuid="c8f282eb-…", plan=true)        → the plan: a 14-day window
> deploy_rule(uuid="c8f282eb-…", platform="sentinel",
              dry_run=true)                          → action: dry-run`;
const WalkSession: Page = () => (
  <Slide title="From a SOC Prime threat report to a linked chain" source="socprime.com/active-threats, CISA AA26-222A (13 Aug 2026), tool answers from opentide 1.4.1" gap={36}>
    <Prompt size={32} style={{ padding: '26px 40px' }}>
      Turn SOC Prime’s Threat of the Month, Gunra ransomware, into Sentinel and Splunk detections. Strict validation, staged deploy.
    </Prompt>
    <Code lang="python" size={26} leading={1.56} title="Agent session" tag="opentide MCP and skills" code={SESSION} style={{ marginTop: 24 }} />
  </Slide>
);

const WalkChain: Page = () => (
  <Slide title="One new threat, one updated objective, one new rule" source="StopRansomware: Gunra (13 Aug 2026), CISA AA26-222A" gap={110}>
    <Made x={0} kind="foe" what="Threat" state="New" name="Gunra ransomware intrusion">
      T1190, T1003
      <br />
      OS::Windows::Server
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
    tag="Illustrative"
    source="The files of the worked example, validated with opentide 1.4.1"
    gap={64}
    mainStyle={{ display: 'grid', gridTemplateColumns: '1fr 780px', gap: 80 }}
  >
    <div>
      <p style={{ fontSize: 28, color: 'var(--mut)' }}>Pull request #142, into main</p>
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
        code={`+ threats/gunra-ransomware-intrusion.yaml\n~ objectives/credential-access-via-lsass.yaml\n+ rules/lsass-memory-access.yaml`}
      />
      <Panel tone="main" style={{ marginTop: 32, padding: '44px 40px' }}>
        <p className="slide-sub">SOC lead approved these changes</p>
        <p style={{ marginTop: 12, fontSize: 28, lineHeight: 1.4, color: 'var(--mut)' }}>The gates did not change because an agent wrote the YAML.</p>
      </Panel>
    </div>
  </Slide>
);

const Job = ({ name, waits, children }: { name: string; waits?: boolean; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr 250px', gap: 32, alignItems: 'center' }}>
    <span style={{ fontSize: 38, fontWeight: 620, letterSpacing: '-0.03em' }}>{name}</span>
    <span style={{ fontSize: 28, lineHeight: 1.5 }}>{children}</span>
    <span style={{ justifySelf: 'end' }}>{waits ? <Status>Waits for approval</Status> : <Status tone="full">Passed</Status>}</span>
  </div>
);
const WalkCI: Page = () => (
  <Slide
    title="The pull request reaches staging. Production waits."
    tag="Illustrative"
    source="The jobs opentide setup ci github writes, opentide 1.4.1, opentide.org/docs/usage/workflows/ci-cd"
    lead="The pipeline comes from opentide setup ci."
  >
    <Rows style={{ ['--row' as string]: '30px' }}>
      <Job name="Validate">
        <M>opentide validate --strict</M>, <M>opentide lint --strict</M>
        <br />
        <M>opentide validate query --live --changed</M>, on Sentinel and Splunk
      </Job>
      <Job name="Backtest">
        <M>opentide backtest --changed</M>: the alerts a day, on the pull request
      </Job>
      <Job name="Deploy Staging">
        <M>opentide deploy --strategy PREVIEW</M>
        <br />
        LSASS memory access, on the staging tenants
      </Job>
      <Job name="Deploy Production" waits>
        <M>opentide deploy --strategy RELEASE --prune</M>
        <br />
        After the merge, from the protected production environment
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
const Tools: Page = () => (
  <Slide title="Twelve tools, and none touches a tenant unasked" source="tools/list of opentide 1.4.1, opentide.org/docs/mcp/tools">
    <Table head={['MCP tool', 'What it answers', 'What it touches']} cols={['46%', '30%', '24%']} pad={20} size={28}>
      <Cap tools="search, get_chaining, coverage, graph" note="What exists, and the gaps" tone="full" status="Your files" />
      <Cap tools="validate_rule, validation_report" note="Each error, its line, its fix" tone="full" status="Your files" />
      <Cap tools="explain, deployment_status" note="A code, a rule’s tenants" tone="full" status="Your files" />
      <Cap tools="validate_query" note="Whether the query is valid" status="Tenant if live: true" />
      <Cap tools="backtest_rule" note="The alerts it would raise" status="Tenant if live: true" />
      <Cap tools="run_query" note="Rows, read-only" status="Tenant if live: true" />
      <Cap tools="deploy_rule" note="The plan, tenant by tenant" status="Dry run by default" />
    </Table>
  </Slide>
);

const REFUSE = `validate_query(
  platform="sentinel",
  query="DeviceEvents | were FileName …")

{
  "mode": "offline", "language": "kql",
  "valid": false,
  "errors": [{
    "code": "kql_unknown_operator",
    "message": "unknown tabular
                operator 'were'",
    "line": 1, "column": 16,
    "suggestion": "where"
  }]
}`;
const Refusal: Page = () => (
  <Slide
    title="Strict gates keep agent output threat-aligned and shippable"
    source="opentidehq/opentide #245 and #275 (22 September), 0.19.0 (29 October), run against opentide 1.4.1"
    mainStyle={{ display: 'grid', gridTemplateColumns: '1fr 760px', gap: 72 }}
  >
    <Rows style={{ ['--row' as string]: '18px' }}>
      <Row
        head={
          <>
            September: <M>validate_query</M> passed garbage queries
          </>
        }
      >
        “Agents that trust the tool … will treat invalid KQL/SPL as valid.” Issue #245
      </Row>
      <Row head="A stub said it found 0 rows">An agent reads that as “the query ran and matched nothing”. PR #275 made the stub say so.</Row>
      <Row head="Since 0.19.0, the engine reads the query">
        The agent gets the line, the column and the word to write. <M>run_query</M> returns real rows.
      </Row>
      <p style={{ fontSize: 28 }}>Found by a first-user simulation, fixed in days.</p>
    </Rows>
    <Code lang="python" size={26} leading={1.5} mark={'"suggestion": "where"'} code={REFUSE} />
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
        <May>Apply the fixes the validator returns, check each query</May>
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
        <May>
          <span>
            Any call with <M>live: true</M>: it uses real credentials
          </span>
        </May>
        <May>Regenerating or hand-editing UUIDs</May>
      </Rows>
    </Panel>
  </Slide>
);

const AGENTS_MD = `- Always run \`validation_report\` until it is clean before
  proposing a rule as done.

- Ask before \`run_query\` with \`live: true\`: it queries a tenant
  with real credentials.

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
    lead="Agents draft. The same gates check every author."
    source="github.com/opentidehq/opentide, 9 September to 22 December 2026, .github/workflows"
    gap={64}
  >
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: 72, rowGap: 72 }}>
      <Stat value="1,452" label="issues closed since 0.1.0" note="163 of them in the first four weeks" />
      <Stat value="2,681" label="pull requests merged since 0.1.0" note="150 of them in the first four weeks" />
      <div>
        <Stat value="133" label="of those first 150 drafted on cloud-agent branches" />
        <div style={{ position: 'relative', height: 24, marginTop: 18, borderRadius: 8, background: 'var(--data-rest)' }}>
          <i className="bar hot" style={{ width: '88.7%', height: 24 }} />
        </div>
      </div>
      <Stat value="3.11 to 3.15" size={84} label="Python versions tested for a release" note="Installed on Linux, macOS and Windows" />
      <Stat value="85%" size={84} label="coverage gate on the Python package" note="CodeQL on Python, Rust and the workflows" />
      <Stat value="20" size={84} label="bugs from a first-user simulation" note="On 0.3.0, fixed in 0.4.0 two days later" />
    </div>
  </Slide>
);
// ── What comes next ──────────────────────────────────────────────────────────
const DividerNext: Page = () => (
  <Divider title="What comes next" lead="1.0 is out, and most of the October roadmap has shipped. Next: staging from every pull request, exclusions, and proofs." />
);

// The day each of the 59 releases came out, counted from 9 September 2026 (dates on PyPI, release
// candidates left out).
const RELEASES = [
  0, 2, 2, 2, 4, 4, 6, 7, 7, 9, 9, 12, 14, 14, 14, 14, 15, 15, 19, 20, 21, 22, 23, 26, 27, 28, 30, 30, 33, 35, 35, 35, 37, 40, 41, 41, 42, 43, 48, 50, 54, 54,
  55, 56, 58, 61, 62, 63, 64, 64, 64, 65, 77, 78, 85, 94, 94, 101, 101,
];
const day = (d: number) => 12 + d * 15;
const count = (n: number) => 560 - n * 9;
const STAIRS = RELEASES.map((d, i) => (i ? `H${day(d)} V${count(i + 1)}` : `M${day(d)} ${count(1)}`)).join(' ');
const Milestone = ({ d, n, v, right, y, children }: { d: number; n: number; v: string; right?: boolean; y: number; children: ReactNode }) => (
  <>
    <Arrow points={[[day(d), y < count(n) ? y + 44 : y], [day(d), y < count(n) ? count(n) - 14 : count(n) + 14]]} head={false} width={2} />
    <At x={right ? day(d) + 14 : day(d) - 614} y={y} w={right ? Math.min(600, 1728 - day(d) - 14) : 600} size={28} align={right ? 'left' : 'right'}>
      <b>{v}</b> {children}
    </At>
  </>
);
const Mile = ({ d, n }: { d: number; n: number }) => <circle cx={day(d)} cy={count(n)} r={10} fill="var(--data-1)" />;
const Velocity: Page = () => (
  <Slide
    title="59 releases from 9 September to 19 December"
    lead="Four weeks to stabilise the beta. Then the platforms, the Rust core and 1.0."
    source="pypi.org/project/opentide, opentide CHANGELOG.md, release candidates not counted"
    gap={40}
  >
    <svg width={1728} height={620} viewBox="0 0 1728 620" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0 }}>
      <path d="M0 560 H1566" stroke="var(--ink)" strokeWidth={3} />
      <path d={STAIRS} fill="none" stroke="var(--data-2)" strokeWidth={6} strokeLinejoin="round" />
      <Mile d={0} n={1} />
      <Mile d={28} n={26} />
      <Mile d={50} n={40} />
      <Mile d={64} n={51} />
      <Mile d={77} n={53} />
      <Mile d={85} n={55} />
      <Mile d={101} n={59} />
    </svg>
    <Milestone d={0} n={1} v="0.1.0" right y={330}>
      first public beta
    </Milestone>
    <Milestone d={28} n={26} v="0.11.0" right y={430}>
      the 26th release, after four weeks
    </Milestone>
    <Milestone d={50} n={40} v="0.19.0" right y={350}>
      queries checked in the editor and in CI
    </Milestone>
    <Milestone d={64} n={51} v="0.28.0" y={0}>
      thirteen platforms
    </Milestone>
    <Milestone d={77} n={53} v="1.0.0" right y={270}>
      one Rust core
    </Milestone>
    <Milestone d={85} n={55} v="1.2.0" right y={190}>
      the fourteenth platform
    </Milestone>
    <At x={1270} y={-22} w={240} align="right" size={28}>
      <b>1.4.1</b> drift, backtest
    </At>
    <span className="num" style={{ position: 'absolute', left: 1566, top: -14, fontSize: 112, fontWeight: 620, letterSpacing: '-0.055em', lineHeight: 1 }}>
      59
    </span>
    <Day d={0}>9 Sep</Day>
    <Day d={28}>7 Oct</Day>
    <Day d={56}>4 Nov</Day>
    <Day d={77}>25 Nov</Day>
    <Day d={101}>19 Dec</Day>
  </Slide>
);
const Day = ({ d, children }: { d: number; children: string }) => (
  <At x={d ? day(d) - 60 : 0} y={576} w={120} align={d ? 'center' : 'left'}>
    {children}
  </At>
);

const Shipped = ({ v, title, children }: { v: string; title: ReactNode; children?: ReactNode }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24 }}>
    <span>
      <span style={{ display: 'block', fontSize: 32, fontWeight: 600, lineHeight: 1.25, letterSpacing: '-0.02em' }}>{title}</span>
      <span style={{ display: 'block', marginTop: 4, fontSize: 26, lineHeight: 1.35, color: 'var(--mut)' }}>{children}</span>
    </span>
    <Status tone="full">{v}</Status>
  </div>
);
const Theme = ({ name, children }: { name: string; children: ReactNode }) => (
  <div>
    <p className="slide-sub" style={{ marginBottom: 24 }}>
      {name}
    </p>
    <Rows style={{ ['--row' as string]: '19px' }}>{children}</Rows>
  </div>
);
const Roadmap: Page = () => (
  <Slide
    title="What shipped from the October roadmap"
    source="opentide CHANGELOG.md, issues #143, #332, #374, #386, #396, #410, #431, #841"
    mainStyle={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 96 }}
  >
    <Theme name="Platforms and the editor">
      <Shipped v="0.15.0" title="Elastic Security">
        Deployed through the detection engine
      </Shipped>
      <Shipped v="0.21.0" title="Sysdig Secure and Falco">
        Then Bitdefender, Graylog, Exabeam and Google SecOps
      </Shipped>
      <Shipped v="0.19.0" title="Native language server">
        In <M>pip install opentide</M>, no extra
      </Shipped>
      <Shipped v="0.22.0" title="VS Code extension">
        Live checks, coverage and deploy previews
      </Shipped>
      <Shipped v="0.20.0" title="One-click agent plugin">
        Skills and MCP in one install
      </Shipped>
    </Theme>
    <Theme name="The model and 1.0">
      <Shipped v="0.15.0" title="Deployment state out of YAML">
        Vendor rule ids live in state shards
      </Shipped>
      <Shipped v="0.16.0" title="Portable rule validation">
        A platform you do not use warns, not fails
      </Shipped>
      <Shipped v="0.18.0" title="Configuration files checked">
        Every TOML file has a schema
      </Shipped>
      <Shipped v="1.0.0" title="CoreTide shims removed">
        Everything runs on one Rust core
      </Shipped>
      <Shipped v="1.4.0" title="And beyond it: drift and backtest">
        Neither was on the October list
      </Shipped>
    </Theme>
  </Slide>
);

const Release = ({ v, when, children }: { v: string; when: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 48, alignItems: 'center' }}>
    <span>
      <span className="num" style={{ display: 'block', fontSize: 88, fontWeight: 620, lineHeight: 1, letterSpacing: '-0.055em' }}>
        {v}
      </span>
      <span style={{ display: 'block', marginTop: 10, fontSize: 28, color: 'var(--mut)' }}>{when}</span>
    </span>
    <div style={{ display: 'grid', gap: 26 }}>{children}</div>
  </div>
);
const Plan = ({ title, rfc, status, children }: { title: string; rfc: string; status: 'Accepted' | 'Draft'; children: ReactNode }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 40 }}>
    <span>
      <span style={{ display: 'block', fontSize: 38, fontWeight: 620, lineHeight: 1.2, letterSpacing: '-0.03em' }}>{title}</span>
      <span style={{ display: 'block', marginTop: 6, fontSize: 28, lineHeight: 1.35, color: 'var(--mut)' }}>{children}</span>
    </span>
    <Status>
      {rfc}, {status.toLowerCase()}
    </Status>
  </div>
);
const RoadmapNext: Page = () => (
  <Slide title="What is planned now" tag="Planned" source="opentidehq/specifications rfcs/ and pull request #224, opentide#4470, as of 23 December 2026">
    <Rows style={{ ['--row' as string]: '29px' }}>
      <Release v="1.5.0" when="Next">
        <Plan title="Staging from every pull request" rfc="RFC 0041" status="Accepted">
          On all fourteen platforms, and the copy is removed when the request closes
        </Plan>
        <Plan title="Sigma and S1QL checked offline" rfc="RFCs 0035, 0036" status="Accepted">
          HarfangLab and SentinelOne queries, read like the others
        </Plan>
      </Release>
      <Release v="1.6.0" when="After it">
        <Plan title="Exclusions on every platform" rfc="RFC 0025" status="Draft">
          One entry with a reason, an owner and an expiry, compiled for each platform
        </Plan>
      </Release>
      <Release v="2.0.0" when="Later">
        <Plan title="Environments" rfc="RFC 0039" status="Draft">
          Release management that works like code deployment
        </Plan>
        <Plan title="Query contracts" rfc="RFC 0040" status="Draft">
          A rule states what its query must detect, and opentide proves it
        </Plan>
      </Release>
    </Rows>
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
      <b>Measured in March</b> about 15 minutes per agent-authored pull request (AgenTide trials)
    </Span>
    <Stop x={0} y={76} name="Intel lands">
      SOC Prime report
    </Stop>
    <Stop x={448} y={76} name="Agent drafts" kind="now">
      The chain, in YAML
    </Stop>
    <Stop x={896} y={76} name="Engine validates">
      Schema, queries, backtest
    </Stop>
    <Stop x={1344} y={76} name="Pull request opened">
      Branch, diff, CI gates
    </Stop>
    <Arrow points={[[384, 142], [448, 142]]} />
    <Arrow points={[[832, 142], [896, 142]]} />
    <Arrow points={[[1280, 142], [1344, 142]]} />
    <Arrow points={[[1536, 208], [1536, 254], [192, 254], [192, 300]]} />
    <Stop x={0} y={300} name="STAGING">
      From the pull request
    </Stop>
    <Stop x={448} y={300} name="Human review" kind="human">
      Approves the merge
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

const START = `# pin the engine: the MCP server is in the package
$ pip install 'opentide==1.4.1'

# a detection repo, its CI, and your agent wired in
$ opentide setup --yes --platform sentinel --ci github \\
    --mcp claude-code --skills claude-code

# schemas, templates, vocabularies, snippets
$ opentide generate

# your first object, from its template
$ opentide new threat --name "Gunra ransomware"

# the same strict gate your CI runs
$ opentide validate --strict`;
const GetStarted: Page = () => (
  <Slide
    title="Start in five commands"
    lead="From an empty folder to a validated detection repo, with your agent wired in."
    source="Run against opentide 1.4.1, opentide.org/docs/usage/quickstart"
    gap={44}
    mainStyle={{ display: 'grid', gridTemplateColumns: '1060px 1fr', gap: 80 }}
  >
    <Code lang="cli" size={26} leading={1.48} code={START} />
    <div>
      <img src={qrOpentide} alt="QR code: opentide.org" style={{ width: 260, height: 260, display: 'block', margin: '-8px 0 28px -8px' }} />
      <Rows style={{ ['--row' as string]: '15px' }}>
        <Row head="Docs">opentide.org/docs/usage</Row>
        <Row head="Source">github.com/opentidehq</Row>
        <Row head="In your editor">opentide for VS Code</Row>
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
  `opentide is a spec and an implementation. Three layers. The specifications repository is the contract: normative markdown with MUST and SHOULD, the object specs, 33 vocabularies, fixtures, and an RFC process. The opentide package is the engine you pin: one Rust core with the CLI, the MCP server, the language server, fourteen platforms, and SDKs for Python, Node.js and Rust. The JSON Schema is generated from the same models as the code, so they cannot drift.
And your detection repository stays the source of truth. The spec does not ship detections; the package does not hold your YAML.`,
  `The object model is three objects answering three questions. A threat, or threat vector: what do we defend against? An objective: what are we trying to detect, decomposed into signals? A rule: how do we detect it, on which platform?
All three are at revision 1.1. A rule's detection_model points at its objective, an objective lists the threats it covers. Those references point back, and coverage flows forward. That is the graph everything else in this talk stands on.`,
  `Here is one chain, and we will reuse it later in the agent walkthrough. A threat: a Gunra ransomware intrusion from SOC Prime's Threat of the Month, mapped to T1190 and T1003 with its attack surface. An objective: credential access via LSASS, with a behavioural signal. A rule: LSASS memory access, with a Sentinel KQL and a Splunk SPL configuration, both still in STAGING.
The links are UUIDs, marked here. Rename or move files freely; the graph holds.
These are excerpts: the whole files pass validate on 1.4.1.`,
  `The unit of coverage is the signal: one objective, credential access via LSASS, breaks down into three observable signals.
Click: the rules. The first signal is implemented in Sentinel and Splunk, the second in Defender.
Click: the third has no rule. The generated page for this objective says it in one sentence, so the gap is written down instead of hidden.
And since 1.4 an objective can reuse a signal that another objective already defines.`,
  `Ask the MCP server about T1003 and it answers covered, and it says through what: T1003 itself and T1003.001, with the two rules behind them. A heatmap would only show you a green cell.
The same graph lets validate stop dangling references, duplicate UUIDs and a threat chained to itself: those three are errors.
A signal without a rule and a threat without an objective are not errors. They are work to do, so the docs and the graph name them.
Next: how these objects travel from YAML to production.`,
  `Every rule goes through the same five stages: author, validate, backtest, deploy, watch.
validate --strict exits 1 on any schema, UUID, reference, vocabulary or query problem, which blocks the merge.
backtest replays the rule over past data, on the platforms that support it, and counts the alerts against a budget, so you know about the noise before the analysts do.
deploy goes per platform and tenant, staging first. And drift compares every tenant with git, so a rule edited by hand in a console shows up.
Along the way, generate writes the schemas and templates, and a documentation page for every object.`,
  `You do not hand-write the pipeline: opentide setup ci generates it for GitHub, GitLab or Azure, pinned to the version you run.
On a pull request it validates, lints, checks the queries on the tenant, backtests what changed, and deploys to staging with the PREVIEW strategy.
After the merge, the RELEASE strategy deploys to production from a protected environment. With --drift, a nightly job compares the tenants with git.
Next: what sits behind deploy.`,
  `One model, and opentide deploys to all fourteen of these platforms, each in its own query language.
Under each language you see where its queries are checked. Offline means the engine reads the query on your laptop or in CI, with no tenant and no credentials. On the tenant means validate query --live asks the platform itself.
Your team keeps its language: opentide does not translate KQL into SPL. What stays the same is everything around the query.
Next: the three ways in.`,
  `There are three ways into opentide and one engine behind them.
Humans and CI use the CLI, your own tools use the SDK in Python, Node.js or Rust, and agents in the editor use the MCP server.
All three run the same validator on the same rule, and get back an exit code, a typed result or a structured issue list. The language server in your editor is that same engine too.
So an agent never gets a softer answer than your CI does. Next: the repositories around that engine.`,
  `The project is split so that each repository has one job.
specifications is the contract, under CC-BY-4.0, with 33 vocabularies and an RFC process. library is shared content, 246 threats, 11 objectives and 8 rules at TLP:CLEAR, and explorer is the UI to browse it.
skills ships 36 agent skills for Claude Code, Cursor, Codex, Copilot and Kiro, opentide.org documents it all, and the engine runs against your own detection repo, which stays yours.
The language server started as its own repository and is part of opentide since 1.0. The VS Code extension is on the Marketplace. That is what opentide is; now, why we re-released it.`,
  `Chapter three, and the reason for this talk: why we moved the engine from a git submodule to a CLI. Short version: the shape that worked inside one team did not scale to many teams, and it could not serve agents.`,
  `None of this was written for a launch. TIDeMEC, then CoreTIDE, ran inside the European Commission CSOC for years: Hack.lu in 2023, FIRST TC Amsterdam in 2024, open source in February 2025, and AgenTide at FIRST CTI in March.
The re-release has its own timeline. In April we wrote the plan down as Project TideKit, CoreTide issue 60. In June we argued, at the CERT-EU workshop, that the query is becoming a commodity. On 22 June the new repository was created and phases zero to nine landed the same day. 0.1.0 shipped on 9 September, and 1.0.0 on 25 November, on one Rust core. Today we are at 1.4.1.`,
  `We did not have to guess what was wrong. Our own issue trackers made the case.
Client CI pulled whatever the engine was that day, so one upstream commit broke pipelines: CoreTide issue 3. The CI template pulled remote includes that pulled more includes: InitTide 5. The template's own sample rule failed validation on day one: InitTide 12. The orchestration scripts only ran inside CI. Schemas were maintained in three places, and there were zero unit tests.
And the epic that started it all says it plainly: a submodule with sys.path hacks and a 1,546-line monolith entry point.`,
  `So this is the before and after. Before: the engine lived in your repository, found by walking git and patching sys.path, run through scripts under Orchestration. After: pip install a pinned version and use a stable API or a stable command.`,
  `Three pains, three fixes. Unpinned upgrades become a version pin. Seven CI-only scripts become one entry point. Copied CI glue becomes a generated pipeline.`,
  `The plan was written down in April as Project TideKit: a versioned Python package on PyPI with a CLI, an MCP server and a clean API.
Six decisions shaped it. A new repository, so every pinned instance keeps working. A registry, not an orchestrator: the CLI owns CI context and exit codes. One entry point for every operation. Platforms as repository configuration, not install-time choices. Onboarding as a command, with generated CI. And moving from CoreTide is an agent prompt plus a diff that a human reviews. The opentide migrate command came later, and it moves objects from an earlier model revision to the current one.
And it was planned to be built by an agent fleet. Phases zero to nine merged the day the repository was created.`,
  `Why a CLI, and not just a library? Because ergonomics is where adoption lives, and every row here answers something that hurt.
Install is one pip command, and it brings no Python dependency with it. Upgrades are a pinned version and a changelog. Onboarding is opentide setup. Seven CI-only scripts became one command tree that starts in about 20 milliseconds. CI is generated for GitHub, GitLab and Azure. Results come back as one JSON document with exit codes. It runs on Linux, macOS and Windows, from PyPI, npm or crates.io. And agents get an MCP server and skills, wired by the same setup.`,
  `On launch day we archived six repositories and replaced each with one part of a coherent stack. CoreTide became the package; InitTide became opentide setup; ShareTide became the library; WikiTide became generated docs and the explorer; AgentTide became the skills repository; and the SyntaxTide experiment became a real language server, inside the package and in VS Code.
Nothing was deleted: history stays, pinned SHAs keep working, and instances migrate when they next touch CI.`,
  `Here is the agentic argument in one table. An agent is only as good as the contract it is held to. It needs a contract it can read, feedback it can act on, tools it can call, knowledge it can load, and gates it cannot skip.
The submodule gave agents scripts to run. The package gives them a contract to keep: normative specs and generated schemas, findings with a file, a line and a fix, twelve MCP tools, 36 skills, and generated CI with staged promotion.`,
  `A CLI is the most universal tool interface an agent has, so the contract matters. With --json every command writes exactly one JSON document to stdout; diagnostics go to stderr; exit codes are 0, 1 or 2.
Look at the example: an objective names an entity that is not in the vocabulary. The answer gives the file, the line and the column, the value you probably meant, and the edit that fixes it. An agent applies that edit and runs the command again. It has nothing to guess.`,
  `And all of it is wired by one command: pip install, then opentide setup with your platform, your CI provider, your editor and your agent.
You get object folders, platform configuration, a generated pipeline pinned to the exact version you ran, an MCP config, and the agent's entry point and skills. generate then writes the schemas and templates.`,
  `The same command covers the rest of your estate: CI on GitHub, GitLab or Azure DevOps, fourteen platforms enabled per repository, four MCP hosts, and four targets for the skills.
That is the starting line for agentic detection engineering, which is the next chapter.`,
  `Chapter four: agentic detection engineering.
We have seen why the engine exists and why we re-released it with agent-native surfaces: the MCP server, the skills, the JSON contract.
Now let's watch it work, and look at the guardrails that keep it safe.
One line for the whole chapter: agents draft, the engine checks, humans decide what reaches production.`,
  `This is the safe workflow from the agentic setup docs. The yellow zone is the agent's.
Click: from a brief, it searches the graph, reads the lineage with get_chaining, and drafts YAML with the skills.
Click: the engine checks the draft. validation_report names each error and its fix, and the agent edits until it is clean.
Click: it asks what the rule would raise with a backtest, previews the deploy as a dry run, and opens a pull request. Nothing in the yellow zone deploys.
Click: from there humans own the gates. CI puts the change on STAGING from the pull request, so the reviewer sees the diff and the rule running. Then review, merge, and a separate approval before PRODUCTION.
Let's run one example through it.`,
  `In the loop, a person approves every step, and the work moves when they get to it. The checks take minutes; the waiting takes days.
Click: opentide today. Agents write the change. On each pull request, validation, lint, the live query check, the backtest and the staging deploy run without anyone. Only the merge waits for a person, and after it the production deploy runs and reads each rule back from the tenant. A team that wants a second stop can add reviewers to its production environment.
Click: above the loop, which is where we are going, end to end. It does not ship today. A person sets the limits, such as the alert budget and who may deploy where, and only the exceptions come up. Query contracts and exclusions, on the roadmap at the end, are the steps we work on to get there.`,
  `Here is a worked example on real intel: SOC Prime's Threat of the Month.
The prompt asks for deployable Sentinel and Splunk detections for Gunra ransomware, CISA advisory AA26-222A. Gunra actors exploit internet-facing services and stolen credentials, move laterally with Impacket, and dump credentials before double-extortion encryption.
The agent finds no threat for it and writes one, finds the existing LSASS credential-access objective, and learns from get_chaining that no rule implements it.
It links the threat, writes the rule for both platforms, and validation_report comes back clean with both queries read. It asks for the backtest plan, which touches no tenant, and previews the Sentinel deploy as a dry run.`,
  `One new threat, one updated objective, one new rule, linked by UUID. And then it goes where every change goes.`,
  `It lands as an ordinary pull request. This page is an illustration: the three files are the ones from the example, the number and the approval are staged.
The labels say detection-content, sentinel and splunk, and the SOC lead approves it. The gates did not change because an agent wrote the YAML.`,
  `This page is an illustration too, but the jobs are the ones opentide setup ci writes.
Strict validation and lint, then the query check on both tenants. The backtest puts the expected alerts a day on the pull request. Then the rule goes to the staging tenants, still from the pull request.
Production is not part of it: after the merge, that job runs from a protected environment and waits for its own approval.
But gates are only as good as the tools behind them.`,
  `Here are the twelve tools the MCP server gives an agent.
The first eight read your files and nothing else. Three can go to a tenant, to check a query, backtest a rule or run a query, and only when the call says live true.
deploy_rule answers with a dry run unless you turn that off. So an agent has to ask for the tenant, by name, and that is a call you can see and approve.`,
  `We learned this on our own code: on September 22nd a first-user simulation caught validate_query returning valid true for garbage queries, and a stub answering rows zero, which an agent reads as "the query ran and matched nothing".
Both were fixed within days. And since 0.19.0 the engine reads the query itself: here an agent wrote "were" instead of "where", and it gets back the line, the column and the word to write. No tenant is needed for that.
Strict gates are what keep agent output threat-aligned and shippable.`,
  `So where is the line?
Let agents search, read and summarise, draft from templates, run validation_report and apply the fixes it returns, check their queries, and preview deploys as dry runs.
Keep a human on real production deploys, bulk promotion to PRODUCTION, the credentials and deployment plans in .opentide/configurations, any call with live true, because it uses real credentials, and UUIDs.`,
  `Write the three guardrails into your AGENTS.md, so the agent reads them every time it starts.
Validate until it is clean. Ask before a live query. Dry run unless a human approves the real deploy.`,
  `We hold ourselves to the same loop: TideKit planned the rebuild for an agentic fleet, and that is still how the project runs.
From 0.1.0 on September 9th to December 22nd: 1,452 issues closed and 2,681 pull requests merged. In the first four weeks it was 163 and 150, and 133 of those 150 were drafted on cloud-agent branches.
The gates are the same for every author: Python 3.11 to 3.15 tested for a release, an 85 percent coverage gate, CodeQL on Python, Rust and the workflows. When a first-user simulation of 0.3.0 filed twenty bugs, 0.4.0 fixed them two days later.
Agents draft, gates decide, which brings us to what comes next.`,
  `Last chapter: what comes next.
The roadmap we showed in October pointed three ways: more platforms, tooling inside the editor, and the road to 1.0. Most of it is out.
First, how the releases went. Then what shipped, and what is planned now.`,
  `Fifty-nine releases from 9 September to 19 December, all on PyPI. Each step of the line is one release.
The first four weeks took twenty-six of them, up to 0.11.0, and they were for stabilising the beta: no new platforms.
Then 0.19.0 brought the query engine to the editor and to CI. 0.28.0 was the thirteenth platform, on 12 November. 1.0.0 put everything on one Rust core, on 25 November. Datadog made fourteen in 1.2.0, and 1.4 added drift and backtest.
So what became of the October roadmap?`,
  `This is the October list, and the tag is the release that shipped each item.
Platforms: Elastic came first, then Sysdig with Falco. Four that were not on the list followed: Bitdefender, Graylog, Exabeam and Google SecOps. In the editor: the language server is in the package, the VS Code extension is on the Marketplace, and the agent plugin installs the skills and the MCP server together.
The model: vendor ids moved out of the YAML, and every configuration file has a schema. With 1.0 the CoreTide shims went.
Drift and backtest were not planned in October, and they came with 1.4.
Not everything shipped: rule::2.0 is still a draft RFC, with no release set, and --json is still the flag for machine output.`,
  `This is what is planned now, and planned means planned: the tags show where each RFC stands.
1.5.0 is next: staging from every pull request on all fourteen platforms, with the staging copy removed when the request closes, and Sigma and S1QL read offline like the other languages.
1.6.0 is exclusions: one entry, with a reason, an owner and an expiry, compiled for each platform.
2.0.0 is environments, and query contracts: a rule states what its query must detect, and opentide proves it.
The drafts are open, so this is the moment to comment on them. All of it serves one north star.`,
  `The north star, stated at the CERT-EU AI workshop in June: intel to a reviewed, deployed detection in under an hour.
Follow the arrows: the filled boxes are the agent, the engine and CI, and they are quick; the two outlined boxes are human gates, and they stay.
In March we measured about fifteen minutes per agent-authored pull request: six agent PRs and thirty-plus objects in the AgenTide trials we showed at FIRST CTI.
The target is sub-hour from intel to staging, with a human approving every promotion to production.
As opentide.org puts it: you choose how much runs with you, and how much runs on its own.`,
  `You can start today, in five commands, from an empty folder.
Pin the engine, and the MCP server comes with it. Scaffold a repo with a platform, CI and your agent wired in. Generate the schemas and templates, write your first object, then run the same strict gate your CI runs.
The docs and the quickstart are on opentide.org, the code is under opentidehq on GitHub, and the VS Code extension is on the Marketplace.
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
  MachineSpeed,
  WalkSession,
  WalkChain,
  WalkReview,
  WalkCI,
  Tools,
  Refusal,
  Guardrails,
  GuardrailsFile,
  Dogfood,
  // what comes next
  DividerNext,
  Velocity,
  Roadmap,
  RoadmapNext,
  NorthStar,
  GetStarted,
  HighTide,
] satisfies Page[];
