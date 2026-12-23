import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import type { ReactNode } from 'react';
import carbonBlack from '@assets/platforms/carbon-black.svg';
import crowdstrike from '@assets/platforms/crowdstrike.svg';
import defender from '@assets/platforms/defender.svg';
import elastic from '@assets/platforms/elastic.svg';
import harfanglab from '@assets/platforms/harfanglab.png';
import sentinel from '@assets/platforms/sentinel.svg';
import sentinelone from '@assets/platforms/sentinelone.svg';
import splunk from '@assets/platforms/splunk.svg';
import { Arrow, At, Close, Code, Cover, Divider, M, Mark, Node, Panel, Row, Rows, Slide, Status, Table } from '../../kit';
import ecLogo from './assets/ec-logo-horiz_en.png';
import hackLuBadge from './assets/hack-round-dark.png';
import qrOpentide from './assets/qr-opentide-org.svg';
import rulezet from './assets/rulezet.jpg';
import sigmahq from './assets/sigmahq.png';
import socPrime from './assets/soc_prime.jpg';
import splunkEscu from './assets/Splunk_ESCU.png';
import csocBadge from './assets/United_we_cyberdefend.png';

// The lightning talk of Rémi Séguy at hack.lu 2026.
// Its look is the slide kit in kit/.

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
const TitleLT: Page = () => (
  <Cover
    size={208}
    title="opentide"
    lead={
      <>
        <span style={{ display: 'block', fontSize: 60, fontWeight: 600, lineHeight: 1.1, letterSpacing: '-0.04em', color: 'var(--ink)' }}>
          <span className="sun-t">Open</span> source <span className="sun-t">T</span>hreat-<span className="sun-t">I</span>nformed
          <br />
          <span className="sun-t">D</span>etection <span className="sun-t">E</span>ngineering
        </span>
        <span style={{ display: 'block', marginTop: 32, fontSize: 32 }}>
          Developed at the CSOC of the European Commission
          <br />
          and open sourced since 2024 under the EUPL v1.2 licence
        </span>
      </>
    }
    meta="opentide.org, github.com/opentidehq"
  >
    <p style={{ position: 'absolute', left: 96, top: 88, fontSize: 36, fontWeight: 600, letterSpacing: '-0.02em' }}>
      Rémi Séguy, lightning talk at hack.lu 2026, 20th edition
    </p>
    <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
      <img src={hackLuBadge} alt="hack.lu 2026, 20th edition, Luxembourg" style={{ width: 172, height: 172, display: 'block' }} />
      <img src={csocBadge} alt="United we cyberdefend, European Commission Cybersecurity Operations Centre" style={{ width: 172, height: 172, display: 'block' }} />
      <span style={{ display: 'flex', alignItems: 'center', height: 148, padding: '0 20px', borderRadius: 'var(--slide-r)', background: '#ffffff' }}>
        <img src={ecLogo} alt="European Commission" style={{ height: 124, display: 'block' }} />
      </span>
    </div>
  </Cover>
);

const Source = ({ x, y, h, logo, w, name }: { x: number; y: number; h: number; logo: string; w: number; name: string }) => (
  <Node x={x} y={y} w={540} h={h} kind="out" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', gap: 32, padding: '0 32px' }}>
    <span style={{ width: 236, flex: 'none', display: 'grid', placeItems: 'center' }}>
      <img src={logo} alt="" style={{ width: w, display: 'block', borderRadius: 'var(--r)' }} />
    </span>
    <span style={{ fontSize: 40, lineHeight: 1.1, letterSpacing: '-0.035em' }}>{name}</span>
  </Node>
);
const Sources: Page = () => (
  <Slide title="opentide is a management and operational framework" source="hack.lu 2026" gap={44}>
    <Source x={0} y={0} h={202} logo={sigmahq} w={236} name="SigmaHQ" />
    <Source x={0} y={226} h={202} logo={sentinel} w={132} name="Microsoft Sentinel" />
    <Source x={0} y={452} h={202} logo={splunkEscu} w={148} name="Splunk ESCU" />
    <Source x={1188} y={0} h={315} logo={rulezet} w={220} name="Rulezet" />
    <Source x={1188} y={339} h={315} logo={socPrime} w={236} name="SOC Prime" />
    <Node x={660} y={0} w={408} h={654} kind="main" style={{ alignItems: 'center', gap: 36 }}>
      <Mark size={208} />
      <span style={{ fontSize: 72, letterSpacing: '-0.05em', lineHeight: 1 }}>opentide</span>
    </Node>
    <Arrow points={[[540, 101], [660, 101]]} />
    <Arrow points={[[540, 327], [660, 327]]} />
    <Arrow points={[[540, 553], [660, 553]]} />
    <Arrow points={[[1188, 157], [1068, 157]]} />
    <Arrow points={[[1188, 496], [1068, 496]]} />
  </Slide>
);

// ── Why this exists ──────────────────────────────────────────────────────────
/** The frame the two knowledge curves share, so the second reads against the first. */
const Knowledge = ({ children }: { children: ReactNode }) => (
  <>
    <svg width={1728} height={560} viewBox="0 0 1728 560" aria-hidden="true" style={{ display: 'block', position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      {children}
      <path d="M2 0 V540 H1728" fill="none" stroke="var(--ink)" strokeWidth={3} />
    </svg>
    <At x={22} y={-8} size={28} style={{ color: 'var(--mut)' }}>
      Depth of knowledge
    </At>
    <At x={0} y={554} size={28} style={{ color: 'var(--mut)' }}>
      Time (the shape, not measured values)
    </At>
  </>
);
const Technique = ({ x, now, children }: { x: number; now?: boolean; children: string }) => (
  <Node x={x} y={142} w={148} h={64} kind={now ? 'now' : undefined} style={{ padding: 0, alignItems: 'center' }}>
    <span className="mono" style={{ fontSize: 30 }}>
      {children}
    </span>
  </Node>
);
const AttackOnly: Page = () => (
  <Slide
    title="ATT&CK technique IDs are a weak link"
    lead="Six months on, the procedure behind the rule is gone and nothing in the repository can tell you whether the rule still matters."
    source="hack.lu 2026"
    gap={44}
  >
    <Knowledge>
      <path d="M640 110 H1728" fill="none" stroke="var(--data-2)" strokeWidth={4} strokeDasharray="12 10" />
      <path d="M640 110 V470" fill="none" stroke="var(--data-3)" strokeWidth={4} strokeDasharray="4 14" />
      <path d="M4 536 L640 110" fill="none" stroke="var(--data-2)" strokeWidth={9} strokeLinecap="round" />
      <path d="M640 470 L1160 310" fill="none" stroke="var(--data-1)" strokeWidth={9} strokeLinecap="round" />
      <path d="M1160 310 L1700 440" fill="none" stroke="var(--foe)" strokeWidth={9} strokeLinecap="round" />
      <circle cx={640} cy={110} r={13} fill="var(--data-2)" />
      <circle cx={640} cy={470} r={13} fill="var(--data-1)" />
      <circle cx={1160} cy={310} r={13} fill="var(--data-1)" />
    </Knowledge>
    <At x={90} y={250} size={34} style={{ fontWeight: 600 }}>
      Threat analyst
    </At>
    <At x={664} y={50} size={30} style={{ fontWeight: 600 }}>
      Hand-over: a list of ATT&amp;CK techniques
    </At>
    <At x={1328} y={50} w={400} align="right" size={28} style={{ color: 'var(--mut)' }}>
      Depth the analyst had
    </At>
    <Technique x={672}>T1059</Technique>
    <Technique x={840}>T1003</Technique>
    <Technique x={1008}>T1078</Technique>
    <Technique x={1176} now>
      T1190
    </Technique>
    <At x={414} y={330} w={200} align="right" size={28} style={{ color: 'var(--mut)' }}>
      No clear link
    </At>
    <At x={790} y={450} size={34} style={{ fontWeight: 600 }}>
      Detection engineer
    </At>
    <At x={1168} y={232} w={560} align="right" size={30} style={{ color: 'var(--foe-text)' }}>
      <b>+ 6 months:</b> procedure detail forgotten
    </At>
    <At x={1128} y={474} w={600} align="right" size={28}>
      Rules drift, nobody remembers why they exist
    </At>
  </Slide>
);

const Question = ({ children }: { children: string }) => (
  <div style={{ fontSize: 52, fontWeight: 600, lineHeight: 1.1, letterSpacing: '-0.04em' }}>{children}</div>
);
const OneTechnique: Page = () => (
  <Slide
    title="A technique ID says what category, never what the adversary actually did"
    source="hack.lu 2026"
    mainStyle={{ display: 'grid', gridTemplateColumns: '960px 1fr', gap: 112 }}
  >
    <div>
      <div className="slide-number" style={{ marginLeft: -12 }}>
        T1190
      </div>
      <p style={{ marginTop: 44, fontSize: 52, fontWeight: 600, lineHeight: 1.12, letterSpacing: '-0.04em' }}>
        “Internet-facing application compromised.”
      </p>
      <p style={{ marginTop: 32, fontSize: 36, lineHeight: 1.4, color: 'var(--mut)', maxWidth: 900 }}>
        You cannot write a query from this, and you cannot tell whether you already cover it. Far too vague to drive detection engineering.
      </p>
    </div>
    <Rows style={{ ['--row' as string]: '34px', alignSelf: 'start' }}>
      <Question>Which application?</Question>
      <Question>Which CVE?</Question>
      <Question>Which request?</Question>
      <Question>Which log source?</Question>
      <Question>Which field?</Question>
    </Rows>
  </Slide>
);

const WithOpentide: Page = () => (
  <Slide
    title="With opentide: one curve, one chain"
    lead="Same people, same hours, one artefact. The threat is written down once, in a structured object, and the rule references it by UUID."
    source="hack.lu 2026"
    gap={44}
  >
    <Knowledge>
      <path d="M4 536 L1700 60" fill="none" stroke="var(--data-1)" strokeWidth={9} strokeLinecap="round" />
      <circle cx={852} cy={298} r={24} fill="var(--bg)" stroke="var(--data-1)" strokeWidth={9} />
      <circle cx={1700} cy={60} r={13} fill="var(--data-1)" />
    </Knowledge>
    <At x={250} y={484} size={34} style={{ fontWeight: 600 }}>
      Attack vector
    </At>
    <At x={300} y={174} w={520} align="right" size={34} style={{ fontWeight: 600, lineHeight: 1.25 }}>
      Purple team documents the threat in opentide
    </At>
    <At x={1428} y={150} w={300} align="right" size={34} style={{ fontWeight: 600 }}>
      Detection rules
    </At>
    <At x={980} y={316}>
      <Status tone="caught" style={{ fontSize: 40, padding: '14px 22px' }}>
        No hand-over, no relearn
      </Status>
    </At>
    <At x={980} y={406} w={748} size={30} style={{ lineHeight: 1.4 }}>
      The rule still points at the threat that justified it:
      <br />
      threat → objective → rule, one UUID chain
    </At>
  </Slide>
);

// ── The model ────────────────────────────────────────────────────────────────
const Kind = ({ x, kind, name, schema, question, children }: { x: number; kind?: 'foe' | 'main'; name: string; schema: string; question: string; children: ReactNode }) => (
  <Node x={x} y={0} w={456} h={500} kind={kind} style={{ justifyContent: 'flex-start', gap: 0, padding: '40px 32px 0' }}>
    <span style={{ fontSize: 68, letterSpacing: '-0.045em', lineHeight: 1 }}>{name}</span>
    <M style={{ marginTop: 14, fontSize: 24, fontWeight: 500 }}>{schema}</M>
    <span style={{ marginTop: 30, fontSize: 42, lineHeight: 1.14, letterSpacing: '-0.035em' }}>{question}</span>
    <small style={{ marginTop: 28, fontSize: 30, lineHeight: 1.4, textWrap: 'balance' }}>{children}</small>
  </Node>
);
const ObjectModelLT: Page = () => (
  <Slide
    title="Turn TI into actionable objects, down to rules"
    lead="A rule without an objective is a query with no reason to exist. Make the agent earn each step."
    source="opentide.org/docs/usage/concepts/object-model"
  >
    <Kind x={0} kind="foe" name="Threat" schema="threat::1.0" question="What are we defending against?">
      Severity, impact, leverage, surface, ATT&amp;CK, actors
    </Kind>
    <Kind x={636} kind="main" name="Objective" schema="objective::1.0" question="What must we be able to see?">
      Priority, threats by UUID, signals, methodology, entities, data
    </Kind>
    <Kind x={1272} name="Rule" schema="rule::1.1" question="How does a platform see it?">
      Status, severity, techniques, detection model by UUID, query
    </Kind>
    <Arrow points={[[636, 250], [456, 250]]} />
    <Arrow points={[[1272, 250], [1092, 250]]} />
    <At x={456} y={199} w={180} align="center" size={28} style={{ fontWeight: 600 }}>
      covers
    </At>
    <At x={1092} y={199} w={180} align="center" size={28} style={{ fontWeight: 600 }}>
      implements
    </At>
    <At x={456} y={269} w={180} align="center">
      by UUID
    </At>
    <At x={1092} y={269} w={180} align="center">
      by UUID
    </At>
    <At x={0} y={542} w={1728} size={34} style={{ lineHeight: 1.4 }}>
      Coverage reads left to right, the YAML reference points back the other way.
      <br />
      <b>The UUID is the identity: rename and move files freely.</b>
    </At>
  </Slide>
);

/** A group of threats (discs) or of rules (squares); hollow when nothing stands behind them. */
const Marks = ({ x, y, of, size = 40, step = [72, 72], threat, hollow }: { x: number; y: number; of: [number, number][]; size?: number; step?: [number, number]; threat?: boolean; hollow?: boolean }) => (
  <svg width={1} height={1} aria-hidden="true" style={{ position: 'absolute', left: x, top: y, overflow: 'visible' }}>
    {of.map(([cx, cy]) => {
      const inset = hollow ? 2 : 0;
      const side = size - inset * 2;
      const fill = hollow ? 'none' : threat ? 'var(--foe)' : 'var(--data-1)';
      return <rect key={`${cx}-${cy}`} x={cx * step[0] + inset} y={cy * step[1] + inset} width={side} height={side} rx={threat ? side / 2 : 8} fill={fill} stroke={hollow ? 'var(--ink)' : 'none'} strokeWidth={4} />;
    })}
  </svg>
);
const Scope = ({ x, y, w, h, tint, name, children }: { x: number; y: number; w: number; h: number; tint?: boolean; name: string; children?: ReactNode }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 'var(--slide-r)', background: tint ? 'var(--wash)' : 'var(--bg)', padding: '24px 28px' }}>
    <div style={{ fontSize: 34, fontWeight: 620, lineHeight: 1.15, letterSpacing: '-0.03em' }}>{name}</div>
    {children && <div style={{ marginTop: 6, fontSize: 26, lineHeight: 1.3, color: 'var(--mut)' }}>{children}</div>}
  </div>
);
const UseCases: Page = () => (
  <Slide title="From a threat library to managed rules" source="opentide.org/docs/usage/concepts/object-model" gap={44}>
    <Scope x={0} y={0} w={1728} h={734} tint name="opentide" />
    <Scope x={28} y={84} w={1080} h={622} name="Threat vectors and detection objectives">
      Coverage becomes measurable
    </Scope>
    <Scope x={56} y={204} w={460} h={474} tint name="Threat vectors">
      A structured library
    </Scope>
    <Scope x={1136} y={84} w={564} h={622} name="Managed detection rules">
      The rules that ship
    </Scope>
    <Marks x={148} y={338} size={44} step={[104, 72]} threat of={[[0, 0], [1, 0], [2, 0], [1, 1]]} />
    <Marks x={148} y={526} size={44} step={[104, 72]} threat of={[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]]} />
    <Node x={664} y={332} w={296} h={128} kind="main" style={{ fontSize: 36 }}>
      Objective
    </Node>
    <Node x={664} y={520} w={296} h={128} kind="main" style={{ fontSize: 36 }}>
      Objective
    </Node>
    <Arrow points={[[516, 396], [664, 396]]} />
    <Arrow points={[[516, 584], [664, 584]]} />
    <Arrow points={[[960, 396], [1238, 396]]} />
    <Arrow points={[[960, 584], [1238, 584]]} />
    <Marks x={1262} y={320} size={68} step={[120, 84]} of={[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]} />
    <Marks x={1262} y={508} size={68} step={[120, 84]} of={[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]]} />
  </Slide>
);

const Signal = ({ y, name, rules }: { y: number; name: string; rules: 1 | 2 }) => (
  <>
    <Arrow points={[[400, y + 36], [500, y + 36]]} />
    <Node x={500} y={y} w={440} h={72} style={{ padding: '0 28px' }}>
      {name}
    </Node>
    <Arrow points={[[1040, y + 36], [940, y + 36]]} />
    <Marks x={1060} y={y + 16} of={rules === 2 ? [[0, 0], [1, 0]] : [[0, 0]]} />
  </>
);
const SignalsLT: Page = () => (
  <Slide title="A rule implements a signal, not the whole objective" source="opentide.org/docs/usage/concepts/object-model" gap={36}>
    <At x={0} y={0} size={30} style={{ fontWeight: 600 }}>
      Objective
    </At>
    <At x={500} y={0} size={30} style={{ fontWeight: 600 }}>
      Signals, the evidence
    </At>
    <At x={1060} y={0} size={30} style={{ fontWeight: 600 }}>
      Rules
    </At>
    <Node x={0} y={56} w={400} h={248} kind="main" style={{ fontSize: 40 }}>
      Objective
    </Node>
    <Signal y={56} name="Anomalous logon" rules={2} />
    <Signal y={144} name="Impossible travel" rules={2} />
    <Signal y={232} name="MFA fatigue" rules={2} />
    <Node x={0} y={336} w={400} h={248} kind="main" style={{ fontSize: 40 }}>
      Objective
    </Node>
    <Signal y={336} name="lsass handle" rules={2} />
    <Signal y={424} name="Credential dump" rules={2} />
    <Signal y={512} name="DPAPI access" rules={1} />
    <Node x={500} y={644} w={440} h={88} kind="out" style={{ padding: '0 28px' }}>
      No signal, still managed
    </Node>
    <Marks x={1060} y={668} hollow of={[[0, 0], [1, 0], [2, 0]]} />
    <At x={1296} y={50} w={432} size={36} style={{ lineHeight: 1.36 }}>
      A rule’s <M style={{ fontSize: 32, fontWeight: 600 }}>detection_model</M> names the signal it implements.
    </At>
    <At x={1296} y={576} w={432} size={28} style={{ lineHeight: 1.35 }}>
      That field is optional: the hollow rules validate and deploy like any other, they just cannot tell you why they exist.
    </At>
  </Slide>
);

// ── Operations ───────────────────────────────────────────────────────────────
const Link = ({ x, kind, name, children }: { x: number; kind?: 'foe' | 'main'; name: string; children: string }) => (
  <Node x={x} y={0} w={366} h={200} kind={kind} style={{ padding: '20px 26px' }}>
    <span style={{ fontSize: 46, letterSpacing: '-0.04em', lineHeight: 1.1 }}>{name}</span>
    <small style={{ fontSize: 27, whiteSpace: 'nowrap' }}>{children}</small>
  </Node>
);
const Stage = ({ x, kind, children }: { x: number; kind?: 'main'; children: string }) => (
  <Node x={x} y={446} w={194} h={120} kind={kind} style={{ padding: 0, alignItems: 'center', background: kind ? undefined : 'var(--bg)' }}>
    <span className="mono" style={{ fontSize: 26 }}>
      {children}
    </span>
  </Node>
);
/** What deploy does, under the statuses it applies to. */
const Does = ({ x, w = 194, children }: { x: number; w?: number; children: string }) => (
  <div style={{ position: 'absolute', left: x, top: 596, width: w, borderTop: '4px solid var(--ink)', paddingTop: 18, fontSize: 32, fontWeight: 600, letterSpacing: '-0.025em', lineHeight: 1.2, textAlign: 'center' }}>
    {children}
  </div>
);
const Statuses: Page = () => (
  <Slide title="The rules implement the threat detection" source="opentide.org/docs/usage/concepts">
    <Link x={0} kind="foe" name="Threats">
      What we defend against
    </Link>
    <Link x={454} name="Objectives">
      What we must see
    </Link>
    <Link x={908} name="Signals">
      The evidence
    </Link>
    <Link x={1362} kind="main" name="Rules">
      How a platform sees it
    </Link>
    <Arrow points={[[366, 100], [454, 100]]} />
    <Arrow points={[[820, 100], [908, 100]]} />
    <Arrow points={[[1274, 100], [1362, 100]]} />
    <Panel style={{ position: 'absolute', left: 0, top: 296, width: 1728, height: 430 }}>
      <p className="slide-sub">A rule’s status decides what deploy does</p>
    </Panel>
    <Arrow points={[[1545, 200], [1545, 296]]} />
    <Stage x={40}>DESIGN</Stage>
    <Stage x={248}>DEVELOPMENT</Stage>
    <Stage x={455}>STAGING</Stage>
    <Stage x={663}>ACCEPTANCE</Stage>
    <Stage x={871} kind="main">
      PRODUCTION
    </Stage>
    <Stage x={1079}>IMPROVING</Stage>
    <Stage x={1286}>DISABLED</Stage>
    <Stage x={1494}>REMOVED</Stage>
    <Does x={40}>inert</Does>
    <Does x={248} w={609}>
      preview
    </Does>
    <Does x={871}>release</Does>
    <Does x={1079}>loops back</Does>
    <Does x={1286}>disablement</Does>
    <Does x={1494}>deletion</Does>
  </Slide>
);

const Platform = ({ logo, name, id, check }: { logo: string; name: string; id: string; check?: string }) => (
  <tr>
    <td>
      <span style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
        <img src={logo} alt="" style={{ width: 52, height: 38, objectFit: 'contain' }} />
        {name}
      </span>
    </td>
    <td>
      <M>{id}</M>
    </td>
    <td>Yes</td>
    <td>{check ?? <span className="mut">No query check</span>}</td>
  </tr>
);
const PlatformsLT: Page = () => (
  <Slide title="Eight platforms in the wheel, two on the roadmap" source="opentide.org/docs/usage/concepts/platforms" gap={44}>
    <Table head={['Platform', 'Name in the CLI', 'Deploy', 'Query check']} cols={['36%', '32%', '14%', '18%']} pad={15}>
      <Platform logo={sentinel} name="Microsoft Sentinel" id="sentinel" check="KQL" />
      <Platform logo={defender} name="Defender for Endpoint" id="defender_for_endpoint" check="KQL" />
      <Platform logo={splunk} name="Splunk ES" id="splunk" check="SPL" />
      <Platform logo={sentinelone} name="SentinelOne" id="sentinel_one" check="S1QL" />
      <Platform logo={carbonBlack} name="Carbon Black Cloud" id="carbon_black_cloud" check="Lucene" />
      <Platform logo={elastic} name="Elastic Security" id="elastic" check="ES|QL, EQL" />
      <Platform logo={crowdstrike} name="CrowdStrike Falcon" id="crowdstrike" />
      <Platform logo={harfanglab} name="HarfangLab" id="harfanglab" />
    </Table>
    <p style={{ marginTop: 30, fontSize: 28, lineHeight: 1.45 }}>
      <b>Roadmap, not shipped:</b> Sysdig Secure with Falco (RFC 0004, draft) and Graylog (community ask, not planned yet).
    </p>
  </Slide>
);

// ── Why we re-released it ────────────────────────────────────────────────────
const DividerWhyNowLT: Page = () => (
  <Divider
    title="Why we re-released it"
    lead="Years in production as a git submodule. Now a versioned CLI on PyPI, with the ergonomics humans and agents both need."
  />
);

const Fact = ({ value, children }: { value: string; children: ReactNode }) => (
  <div>
    <div className="num" style={{ fontSize: 80, fontWeight: 620, lineHeight: 1, letterSpacing: '-0.05em' }}>
      {value}
    </div>
    <div style={{ marginTop: 12, fontSize: 28, lineHeight: 1.35, color: 'var(--mut)' }}>{children}</div>
  </div>
);
const GapLT: Page = () => (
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
    <At x={0} y={540} style={{ color: 'var(--mut)' }}>
      Time (the shape, not measured values)
    </At>
    <Rows style={{ position: 'absolute', left: 1190, top: 0, width: 538 }}>
      <Fact value="1,000s">intel items a month: advisories, CVEs, campaigns</Fact>
      <Fact value="hours">per TTP to read, model, write, tune and deploy</Fact>
      <Fact value="tens">production-ready detection rules a month</Fact>
    </Rows>
  </Slide>
);

// ── Agentic detection engineering ────────────────────────────────────────────
const Tool = ({ x, y, name, children }: { x: number; y: number; name: string; children: ReactNode }) => (
  <Node x={x} y={y} w={368} h={112} style={{ background: '#ffffff', padding: '0 26px' }}>
    <span className="mono" style={{ whiteSpace: 'nowrap' }}>
      {name}
    </span>
    <small>{children}</small>
  </Node>
);
const Gate = ({ x, name, kind, children }: { x: number; name: string; kind?: 'main'; children: ReactNode }) => (
  <Node x={x} y={536} w={296} h={116} kind={kind} style={{ padding: '0 26px' }}>
    {name}
    <small style={{ whiteSpace: 'nowrap' }}>{children}</small>
  </Node>
);
const AgentLoopLT: Page = () => (
  <Slide title="The loop: agents draft, the engine checks, humans promote" source="opentide.org/docs/usage/workflows/agentic-setup" gap={44}>
    <Panel tone="sun" style={{ position: 'absolute', left: 0, top: 0, width: 1728, height: 412 }}>
      <At x={32} y={20} size={28}>
        <b>Agent zone: MCP tools, skills, CLI.</b> Safe for agents: nothing here deploys
      </At>
    </Panel>
    <Tool x={32} y={80} name="brief">
      Advisory or ask
    </Tool>
    <Tool x={464} y={80} name="search()">
      MCP: what exists
    </Tool>
    <Tool x={896} y={80} name="get_chaining()">
      MCP: threat to rule
    </Tool>
    <Tool x={1328} y={80} name="draft YAML">
      Skills and templates
    </Tool>
    <Tool x={1328} y={268} name="validation_report()">
      MCP: concrete errors
    </Tool>
    <Tool x={896} y={268} name="validate query --live">
      CLI: checks the tenant
    </Tool>
    <Tool x={464} y={268} name="deploy_rule()">
      MCP: dry_run=true
    </Tool>
    <Tool x={32} y={268} name="pull request">
      The diff, for review
    </Tool>
    <Arrow points={[[400, 136], [464, 136]]} />
    <Arrow points={[[832, 136], [896, 136]]} />
    <Arrow points={[[1264, 136], [1328, 136]]} />
    <Arrow points={[[1420, 192], [1420, 268]]} />
    <Arrow points={[[1600, 268], [1600, 192]]} dashed />
    <At x={1096} y={212} w={300} align="right">
      If it fails, edit again
    </At>
    <Arrow points={[[1328, 324], [1264, 324]]} />
    <Arrow points={[[896, 324], [832, 324]]} />
    <Arrow points={[[464, 324], [400, 324]]} />
    <Arrow points={[[148, 380], [148, 536]]} />
    <At x={188} y={430} size={28} style={{ lineHeight: 1.4 }}>
      Handoff: the agent’s output is a pull request
      <br />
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
    <Arrow points={[[296, 594], [358, 594]]} />
    <Arrow points={[[654, 594], [716, 594]]} />
    <Arrow points={[[1012, 594], [1074, 594]]} />
    <Arrow points={[[1370, 594], [1432, 594]]} />
  </Slide>
);

// ── Generated artefacts ──────────────────────────────────────────────────────
const Artefact = ({ title, code, children }: { title: string; code: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '430px 640px 1fr', gap: 48, alignItems: 'center' }}>
    <span className="slide-sub" style={{ textWrap: 'balance' }}>
      {title}
    </span>
    <Code lang="cli" size={24} leading={1.55} inset={28} code={code} />
    <span style={{ fontSize: 28, lineHeight: 1.36 }}>{children}</span>
  </div>
);
const GeneratedArtefacts: Page = () => (
  <Slide
    title="Write the objects once, get the rest for free"
    lead="Documentation, coverage exports and sharing are not side projects: they fall out of the validated objects, so they cannot drift from what you actually run."
    source="opentide.org/docs/cli"
    gap={40}
  >
    <Rows style={{ ['--row' as string]: '26px' }}>
      <Artefact title="A wiki that cannot go stale" code={'$ opentide generate docs\n$ opentide generate docs --changed'}>
        A markdown page per threat, objective and rule, with Mermaid chain diagrams, backlinked both ways. For GitHub, GitLab and Azure DevOps.
      </Artefact>
      <Artefact title="Coverage you can show a board" code={'$ opentide generate exports navigator\n$ opentide generate explorer'}>
        ATT&amp;CK Navigator layer 4.5, and the whole catalogue as a static site: a prebuilt search index, no backend to patch.
      </Artefact>
      <Artefact title="Publish objects to MISP" code={'$ opentide share preview\n$ opentide share push --changed'}>
        One MISP Event per object. <M>max_tlp</M> is a hard ceiling per destination, so a TLP:AMBER object cannot leave.
      </Artefact>
    </Rows>
  </Slide>
);

// The squares of a Navigator layer: covered, a gap, a rule with no threat behind it, or empty.
const LAYER = ['c.gcc.b.cg', '.cc.gc.c.c', 'g.cb.ccg..', 'c.c.g.cc.b', '.gcc.b.c.c', 'cc..cg.c.g'];
const LAYER_FILL: Record<string, string> = { c: 'var(--data-3)', g: 'var(--foe)', b: 'var(--data-1)', '.': 'var(--wash)' };
const Reading = ({ fill, name, children }: { fill: string; name: string; children?: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '72px 1fr', gap: 32, alignItems: 'center' }}>
    <i style={{ width: 72, height: 72, borderRadius: 'var(--k)', background: fill }} />
    <span>
      <span className="slide-sub" style={{ display: 'block' }}>
        {name}
      </span>
      {children && <span style={{ display: 'block', marginTop: 8, fontSize: 30, lineHeight: 1.35, textWrap: 'balance', color: 'var(--mut)' }}>{children}</span>}
    </span>
  </div>
);
const NavigatorLayer: Page = () => (
  <Slide
    title="On the Navigator layer the red squares are your real gaps"
    tag="Illustrative"
    source="opentide generate exports navigator"
    mainStyle={{ display: 'grid', gridTemplateColumns: '1006px 1fr', gap: 88 }}
  >
    <svg width={1006} height={602} viewBox="0 0 1006 602" role="img" aria-label="A Navigator layer: covered techniques, real gaps in red, and rules with no threat behind them in blue" style={{ display: 'block' }}>
      {LAYER.flatMap((row, y) => [...row].map((cell, x) => <rect key={`${y}-${x}`} x={x * 101} y={y * 101} width={95} height={95} rx={8} fill={LAYER_FILL[cell]} />))}
    </svg>
    <Rows style={{ ['--row' as string]: '38px', alignSelf: 'start' }}>
      <Reading fill="var(--data-3)" name="Covered" />
      <Reading fill="var(--foe)" name="A real gap">
        A threat you documented and never detected
      </Reading>
      <Reading fill="var(--data-1)" name="A rule with no threat behind it">
        The rules nobody can justify yet
      </Reading>
    </Rows>
  </Slide>
);

// ── Wrap up ──────────────────────────────────────────────────────────────────
const WhereNext: Page = () => (
  <Slide title="Where to go next" source="hack.lu 2026" mainStyle={{ display: 'grid', gridTemplateColumns: '1fr 820px', gap: 96 }}>
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <img src={qrOpentide} alt="QR code linking to opentide.org" style={{ width: 340, height: 340, display: 'block', margin: '-26px 0 0 -26px' }} />
        <span style={{ fontSize: 68, fontWeight: 620, letterSpacing: '-0.05em', lineHeight: 1 }}>opentide.org</span>
      </div>
      <Rows style={{ marginTop: 24, ['--row' as string]: '20px' }}>
        <Row head="Code">github.com/opentidehq</Row>
        <Row head="Package">pypi.org/project/opentide</Row>
        <Row head="Library of objects you can reuse">opentidehq/library</Row>
      </Rows>
    </div>
    <Panel tone="sun" style={{ height: 726, padding: '44px 48px', display: 'flex', flexDirection: 'column' }}>
      <img src={hackLuBadge} alt="hack.lu 2026" style={{ width: 172, height: 172, display: 'block' }} />
      <p style={{ marginTop: 'auto', fontSize: 72, fontWeight: 620, lineHeight: 1.02, letterSpacing: '-0.05em' }}>Come to the workshop with your agent!</p>
      <p style={{ marginTop: 28, fontSize: 36, lineHeight: 1.3 }}>
        Build Your Own DetectionOps Platform
        <br />
        in 90 Minutes
      </p>
      <p style={{ marginTop: 22, fontSize: 36, fontWeight: 640, lineHeight: 1.3 }}>
        Friday 23 October, 13:45 to 15:15
        <br />
        Vianden &amp; Wiltz
      </p>
    </Panel>
  </Slide>
);

const ThankYou: Page = () => (
  <Close title="Thank you!" lead={
      <>
        Come to the workshop with your agent!
        <br />
        Friday 23 October, 13:45 to 15:15, Vianden &amp; Wiltz
      </>
    } links={['opentide.org', 'github.com/opentidehq']} />
);

export const meta: SlideMeta = {
  title: 'opentide — Open Threat-Informed Detection Engineering (hack.lu 2026)',
  createdAt: '2026-10-10T13:58:08.841Z',
  theme: 'opentide',
};

export const notes: (string | undefined)[] = [
  'Open on what the acronym actually stands for, then the provenance, because it is the credibility line: this is not a side project. opentide is built and run by the CSOC of the European Commission, and it has been open source since 2024 under the EUPL v1.2 — the EU public licence, GPL-compatible. Point at the marks at the bottom: the conference, the "united we cyberdefend" badge of the CSOC, and the institution. The current on the right has red threats loose in it; on the last slide they are caught. Then set expectations for a lightning talk: no live demo, one idea, and a pile of backup slides if anyone wants depth.',
  'The joke is told now, not drawn: opentide is the perfume bottle, and these five are what goes into it. Then the point behind the joke: opentide is where public detection content lands and becomes yours. Name each source as you point at it — SigmaHQ, the Microsoft Sentinel repo, Splunk ESCU, Rulezet, SOC Prime — then say the quiet part: importing rules is easy, keeping them tied to a threat you actually care about is the hard part, and that is what the next hour is about.',
  'Same picture as the classic hand-over problem, but now the hand-over is a list of technique IDs. Walk the chips, and leave T1190, the yellow one, for the next slide. Then the six-month mark: the engineer who wrote the rule has moved on, the procedure is forgotten, and the curve turns down. Ask whether anyone has inherited a rule nobody could explain. Every room has that story.',
  'Stop on T1190 and read the sentence out loud. "Internet-facing application compromised" is a category, not a procedure: it does not say which application, which CVE, which request, which log source or which field. You cannot write a query from it, and you cannot tell whether you already cover it.',
  'Now the payoff. One line, no break. The shift is organisational as much as technical: a purple team documents the threat once, as a structured object, and the rule carries the UUID of the objective that justified it. The knowledge lives in the repository, not in a person. Six months later the chain still answers "why does this rule exist?" — which is the question the previous slides could not answer.',
  'The same three objects, now as the order you ask in. The point to land is the dependency: the objective needs the threat UUID, and the rule needs the objective signal. Ask for the rule first and the agent invents a parent, which is exactly the drift we just spent three slides complaining about. The schema versions matter for one reason only — rules are at 1.1 while threats and objectives are at 1.0, so pin the version you talk about.',
  'Draw the rings from the inside out with your hand. Start with the smallest: a team that only documents threat vectors already gets something useful — a structured library instead of a wiki page. Add objectives and coverage becomes measurable. Only the outer ring manages the rules that ship. The red discs are threats, the blue squares are rules. The point to land is that you do not have to reach the outer ring to get value, which is the honest answer to "this looks like a lot of process for my team".',
  'Now zoom into one objective box and spend your time there: the objective is not the unit a rule implements. It decomposes into signals — the pieces of evidence that would satisfy it — and each rule points at one signal. That is why a gap here is actionable: you are not told "this objective is weak", you are told which signal nobody has implemented yet. Mention that detection_model will also accept an objective UUID, and that naming the signal is the better habit. Then point at the three hollow squares at the bottom and be honest about them: detection_model is optional, so a rule with nothing behind it still validates and still deploys. Most rooms are importing a few hundred of these from a vendor pack, and the answer is not that opentide refuses them — it manages them and makes them visible, which is the first step to giving them a parent. This is the same rule that shows up blue on the Navigator layer later.',
  'The whole stack on two slides: walk it top to bottom, one level at a time, and do not rush it. Level 1, the top row, is the chain we have been building all talk: threats, objectives, signals, rules. Level 2 is what that buys you operationally: because every rule arrives with a reason, its deployment can carry a status, and the status decides what deploy actually does — DESIGN inert, the middle band previewing, PRODUCTION releasing, DISABLED and REMOVED tearing down. IMPROVING is the one that loops back: it is the rework loop back into PRODUCTION from the lifecycle diagram, not a forward step, and it is not in the default strategy table.',
  'Level 3 is where the rule lands: eight platforms, all in the base install since 0.16.0 — one pip install, no extras — and six of them opentide can query-check against a tenant. CrowdStrike and HarfangLab are deploy-only, and it says so rather than faking a pass. Elastic Security is the newest: deploy arrived in 0.15.0 and setup platforms --elastic in 0.16.0, with ES|QL and EQL rules. The two named under the table are roadmap, not shipped: Sysdig with Falco is a draft RFC 0004, and Graylog is a community ask with nothing planned. Be explicit about that line so nobody leaves thinking they can target Sysdig or Graylog today.',
  'Chapter break, and a change of subject: from the model to why any of this is packaged the way it is. One line is enough — opentide ran in production for years as a git submodule, and it is now a versioned CLI on PyPI. The reason matters for the next two slides: a submodule cannot be pinned, cannot be installed by an agent, and cannot be checked in CI without copying glue around.',
  'The number slide, and the reason the project exists. Trace the dark curve with your hand: intel volume compounds — advisories, CVEs, campaigns, thousands a month. Then the lighter line: engineering throughput, almost flat, because every TTP costs hours of human work to read, model, write, tune and deploy. The shaded area between them is the gap, and it widens on its own. Land the honest framing: the bottleneck was never the strategy, it was capacity. Tens of production-ready rules a month against thousands of intel items is not a discipline problem, it is an arithmetic problem — which is why agents matter, and why the spec has to keep them aligned.',
  'And this is the answer to "so do you let the agent deploy?". Two zones, and the boundary is the whole argument. Everything in the yellow zone is drafting and checking — MCP tools, skills, the CLI — and nothing in it deploys. It starts with the brief, then search for what exists, get_chaining for the graph, draft the YAML, and on the way back validation_report, validate query --live against the tenant, and a dry-run deploy. Fail goes straight back to editing, on the dashed arrow. The agent\'s output is a pull request and nothing more. Below the line every step is a human decision: review the diff, merge, STAGING on merge, approval, PRODUCTION. Close the talk\'s argument here — agents write the queries, the engine checks them, and a person still signs off.',
  'The payoff slide for everything before it, and the one that tends to win over managers rather than engineers. Three rows, top to bottom. Docs: generate docs writes a markdown page for every threat, objective and rule, with Mermaid chain diagrams and backlinks in both directions — ask the room how long a hand-drawn diagram stays accurate in their wiki, because this one is derived, not drawn. Exports: two of them, the Navigator layer, which has the next slide to itself, and the graph explorer. The graph explorer is the same catalogue as a static site: a JSON bundle plus a prebuilt search index, no backend, no database to patch. Share: one MISP Event per object, and lead with preview because it makes the decision without sending a request, so it is safe to show live. Flag max_tlp as the control that stops a TLP:AMBER object leaving, and be precise about the distinction people conflate — sharing publishes to MISP, deploying pushes to a detection platform. Land the closing line: none of this is written by hand, so none of it can drift from what you actually run.',
  'The ATT&CK Navigator layer is the one to spend time on. The covered squares, green in Navigator and pale here, are what everyone wants to screenshot; red is the honest gap — a threat you documented and never detected — and blue is the uncomfortable one, a rule running with no threat behind it. Nobody builds that blue view by hand, which is why nobody has it.',
  'Two things to leave them with. Left: opentide.org — hold the slide long enough for the room to actually scan the QR, and mention the library, because reusable objects are the fastest way to get value without authoring from scratch. Right: the workshop, Friday 23 October, 13:45 to 15:15, Vianden & Wiltz — ninety minutes, hands on, and the only prerequisite is a laptop with a coding agent already working. Say the invitation out loud: come with your agent.',
  'Close here: the same current as on the cover, with the threats caught, in yellow. Thank them and take questions. If someone asks for the QR code, go back one slide.',
];

export default [
  TitleLT,
  Sources,
  AttackOnly,
  OneTechnique,
  WithOpentide,
  ObjectModelLT,
  UseCases,
  SignalsLT,
  Statuses,
  PlatformsLT,
  DividerWhyNowLT,
  GapLT,
  AgentLoopLT,
  GeneratedArtefacts,
  NavigatorLayer,
  WhereNext,
  ThankYou,
] satisfies Page[];
