import { type DesignSystem, type Page, type SlideMeta, Step, Steps } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';
import { Arrow, At, Close, Code, Cover, Divider, LoopWays, M as Mono, Node, Panel, Prompt, Row, Rows, Slide, Status, Table } from '../../kit';
import qrOpentide from './assets/qr-opentide-org.svg';
import socPrime from './assets/soc_prime.jpg';

// The workshop: detection engineering with a coding agent, 90 minutes, hands on.
// Its look is the slide kit in kit/; the rules are in themes/opentide.md.
// The ten pages with a prompt share one layout (`Lab`): what you type on the left, in yellow, and
// what comes back on the right.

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
/** A command or a path in a sentence: it never breaks at its dashes. */
const M = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => <Mono style={{ whiteSpace: 'nowrap', ...style }}>{children}</Mono>;

/** Rows that share the height they are given. */
const FILL: CSSProperties = { height: '100%', display: 'grid', gridAutoRows: '1fr', ['--row' as string]: '0px' };

/** What to expect from the agent, and the call or the path it goes with. */
const Expect = ({ cmd, children }: { cmd?: string; children: ReactNode }) => (
  <div style={{ display: 'grid', alignContent: 'center', gap: 12 }}>
    <span style={{ fontSize: cmd ? 34 : 42, fontWeight: 600, lineHeight: 1.22, letterSpacing: '-0.026em', textWrap: 'pretty' }}>{children}</span>
    {cmd && <M style={{ color: 'var(--mut)', fontSize: 24, lineHeight: 1.35 }}>{cmd}</M>}
  </div>
);

/** A wide row: a name, and what it means. */
const Wide = ({ head, children, cols = '660px 1fr', size = 32 }: { head: ReactNode; children: ReactNode; cols?: string; size?: number }) => (
  <div style={{ display: 'grid', gridTemplateColumns: cols, gap: 56, alignItems: 'center' }}>
    <span className="slide-sub" style={{ lineHeight: 1.16 }}>
      {head}
    </span>
    <span style={{ fontSize: size, lineHeight: 1.38, color: 'var(--mut)', textWrap: 'balance' }}>{children}</span>
  </div>
);

/** A lab page: the prompt to type, the one thing to know about it, and what comes back. */
const Lab = ({
  title,
  source,
  n,
  name,
  lab,
  prompt,
  note,
  size = 36,
  cols = '816px 1fr',
  under,
  children,
}: {
  title: string;
  source: string;
  n: string;
  name: string;
  lab: string;
  prompt: ReactNode;
  note?: ReactNode;
  size?: number;
  cols?: string;
  /** Goes under the prompt, before the note. */
  under?: ReactNode;
  children: ReactNode;
}) => (
  <Slide title={title} source={source} mainStyle={{ display: 'grid', gridTemplateColumns: cols, gap: 72 }}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, minWidth: 0 }}>
      <Prompt
        size={size}
        style={{ alignSelf: 'stretch', flex: under ? undefined : 1 }}
        title={
          <span style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>
              Prompt {n}, {name}
            </span>
            <span style={{ fontWeight: 400 }}>Lab {lab}</span>
          </span>
        }
      >
        {prompt}
      </Prompt>
      {under}
      {note && <p style={{ lineHeight: 1.38 }}>{note}</p>}
    </div>
    <div style={{ minWidth: 0 }}>{children}</div>
  </Slide>
);

// ── Overview ─────────────────────────────────────────────────────────────────
const Opening: Page = () => (
  <Cover
    size={148}
    title={
      <>
        Detection engineering with a <span className="sun-t">coding agent</span>
      </>
    }
    lead="Ninety minutes, hands on: from an empty folder to one threat-aligned, validated rule in a pull request."
    meta="Workshop, 90 minutes, opentide 1.4.1"
  />
);

const Bring: Page = () => (
  <Slide title="What to bring. Check it now." lead="Everything runs on your laptop. These four are required." source="opentide.org/docs/usage/quickstart">
    <Rows style={FILL}>
      <Wide head="Python 3.11 or later">And the rights to install packages: a laptop where pip install is allowed.</Wide>
      <Wide head="git">Enough familiarity to push a branch: branch, commit, pull request.</Wide>
      <Wide head="An editor that checks the YAML">VS Code with the opentide extension, or any editor that reads JSON Schema.</Wide>
      <Wide head="Network egress">
        Test your proxy before the session: <M>pypi.org</M>, <M>github.com</M>, <M>raw.githubusercontent.com</M>, <M>opentide.org</M>.
      </Wide>
    </Rows>
  </Slide>
);

const BringMore: Page = () => (
  <Slide title="Bring these if you want the full loop" lead="The agent is the fast path, not the requirement." source="opentide.org/docs/usage/quickstart">
    <div style={{ height: 460 }}>
      <Rows style={FILL}>
        <Wide head="An agent: any harness, any model" size={30}>
          Claude Code, Cursor, Codex, Kiro, VS Code with Copilot, Continue with a local model. MCP support is what wires the opentide tools in.
        </Wide>
        <Wide head="A git account" size={30}>
          To push a branch and watch CI run: GitHub or GitLab, SaaS or self-managed.
        </Wide>
        <Wide head="Platform or MISP credentials" size={30}>
          For a real deploy: your tenant, never ours. A dry run needs nothing.
        </Wide>
        <Wide head="A threat report you care about" size={30}>
          Otherwise we hand you one.
        </Wide>
      </Rows>
    </div>
    <Panel style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '22px 40px', display: 'grid', gridTemplateColumns: '620px 1fr', gap: 56, alignItems: 'center' }}>
      <span className="slide-sub">No agent? It still works.</span>
      <span style={{ fontSize: 28, lineHeight: 1.34, textWrap: 'balance' }}>
        Every prompt maps to a CLI command and the slides show both, so you can type what the agent would have typed. Or pair up with
        someone who brought one.
      </span>
    </Panel>
  </Slide>
);

const Agenda: Page = () => (
  <Slide
    title="One detection, end to end, built by your agent"
    source="opentide.org/docs/usage/workflows/agentic-setup"
    mainStyle={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'auto 1fr', columnGap: 96, rowGap: 24 }}
  >
    <p className="slide-sub">What you leave with</p>
    <p className="slide-sub">Five chapters</p>
    <Rows style={FILL}>
      <Take>A detection repo your agent scaffolded: Sentinel, Splunk, GitHub CI, hooks</Take>
      <Take>The opentide MCP server and skills wired into your agent</Take>
      <Take>
        A threat, objective and rule chain that passes <M>validate --strict</M>
      </Take>
      <Take>A dry-run deploy plan and a pull request CI re-checks</Take>
      <Take>A prompt playbook you can reuse on Monday</Take>
    </Rows>
    <Rows style={FILL}>
      <Chapter name="Set up">One prompt: repo, MCP, skills, house rules</Chapter>
      <Chapter name="Spec first">Threat, objective, rule, in that order</Chapter>
      <Chapter name="Close the loop">Validate, fix, coverage, dry run</Chapter>
      <Chapter name="Ship it">Pull request, CI gates, promotion</Chapter>
      <Chapter name="Your playbook">Prompts to keep, patterns, labs</Chapter>
    </Rows>
  </Slide>
);
const Take = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'center' }}>
    <p style={{ lineHeight: 1.32, textWrap: 'balance' }}>{children}</p>
  </div>
);
const Chapter = ({ name, children }: { name: string; children: ReactNode }) => (
  <div style={{ display: 'grid', alignContent: 'center' }}>
    <Row head={<span style={{ fontSize: 36 }}>{name}</span>}>{children}</Row>
  </div>
);

const LabColumn = ({ at, mins, name, done, children }: { at: string; mins: string; name: string; done: ReactNode; children: ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', borderTop: '3px solid var(--ink)', paddingTop: 20 }}>
    <div className="num" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28 }}>
      <b>{at}</b>
      <span className="mut">{mins}</span>
    </div>
    <p style={{ margin: '10px 0 14px', fontSize: 52, fontWeight: 620, lineHeight: 1.1, letterSpacing: '-0.042em' }}>{name}</p>
    <ol>{children}</ol>
    <div style={{ marginTop: 'auto', height: 190, padding: '18px 22px', borderRadius: 'var(--r)', background: 'var(--wash)', fontSize: 26, lineHeight: 1.32 }}>
      <b>Done when</b>
      <p style={{ textWrap: 'balance' }}>{done}</p>
    </div>
  </div>
);
const Do = ({ n, children }: { n: string; children: ReactNode }) => (
  <li style={{ display: 'grid', gridTemplateColumns: '30px 1fr', gap: 8, padding: '10px 0', borderTop: '2px solid var(--line)', fontSize: 27, lineHeight: 1.25 }}>
    <b className="num">{n}</b>
    <span>{children}</span>
  </li>
);
// The lab plan, shown twice: in the overview so the room knows what the session is, and again in the
// last chapter when the labs start. One body, so the two cannot drift.
const LabPlan = () => (
  <Slide
    title="Four labs. Seventy-five minutes."
    lead="Pair up: one person prompts, one person reviews. Swap at every lab. Debrief at 01:15."
    source="opentide.org/docs/usage/tutorial"
    gap={40}
    mainStyle={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 36 }}
  >
    <LabColumn at="00:00" mins="15 min" name="1. Set up" done="Strict validation exits&nbsp;0 and the agent lists the opentide tools">
      <Do n="1">Prompt 01: scaffold the repo</Do>
      <Do n="2">Restart the agent, prompt 02</Do>
      <Do n="3">Prompt 03: house rules</Do>
    </LabColumn>
    <LabColumn at="00:15" mins="30 min" name="2. First chain" done="A threat, an objective and a rule, linked by UUID, all green">
      <Do n="1">Pick an advisory</Do>
      <Do n="2">Prompt 04: the threat</Do>
      <Do n="3">Prompt 05: choose the signals</Do>
      <Do n="4">Prompt 06: the rule</Do>
    </LabColumn>
    <LabColumn at="00:45" mins="10 min" name="3. Break it" done="Green again, with no new UUIDs and no invented objects">
      <Do n="1">Set an impact to ‘Data Breaches’</Do>
      <Do n="2">
        Point <M>detection_model</M> at a UUID that does not exist
      </Do>
      <Do n="3">Prompt: ‘fix the build’</Do>
    </LabColumn>
    <LabColumn at="00:55" mins="20 min" name="4. Ship it" done="A pull request with the chain in its description, Validate job green">
      <Do n="1">Prompt 07: coverage</Do>
      <Do n="2">Prompt 08: preview the deploy</Do>
      <Do n="3">Prompt 09: the pull request</Do>
      <Do n="4">Prompt 10: the artefacts</Do>
    </LabColumn>
  </Slide>
);
const LabsPreview: Page = () => <LabPlan />;
const Labs: Page = () => <LabPlan />;

const Who = ({ tone, name, line, children }: { tone?: 'sun' | 'main'; name: string; line: string; children: ReactNode }) => (
  <Panel tone={tone}>
    <p style={{ fontSize: 60, fontWeight: 620, lineHeight: 1, letterSpacing: '-0.045em' }}>{name}</p>
    <p style={{ marginTop: 14, fontSize: 30 }}>{line}</p>
    <div style={{ marginTop: 24, borderTop: '3px solid currentColor' }}>{children}</div>
  </Panel>
);
const Duty = ({ last, children }: { last?: boolean; children: ReactNode }) => <p style={{ padding: '17px 0', borderBottom: last ? undefined : '2px solid var(--line)', fontSize: 28, lineHeight: 1.3 }}>{children}</p>;
const Roles: Page = () => (
  <Slide title="Three roles. Keep them separate." lead="The workshop works because nobody does someone else’s job." source="opentide.org/docs/usage/choosing-an-interface">
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, height: 476 }}>
      <Who name="You" line="Intent and judgment" tone="main">
        <Duty>Bring the intel and pick the platform</Duty>
        <Duty>Choose which signals are worth building</Duty>
        <Duty last>Review the diff, approve promotion</Duty>
      </Who>
      <Who name="The agent" line="Drafts and runs" tone="sun">
        <Duty>Searches the catalogue before writing</Duty>
        <Duty>Drafts YAML from the templates</Duty>
        <Duty last>Runs the CLI, fixes what the engine flags</Duty>
      </Who>
      <Who name="opentide" line="The spec and the gates">
        <Duty>Ontology and taxonomy: schemas, vocabularies</Duty>
        <Duty>Validation, chaining, coverage</Duty>
        <Duty last>Deploy plans, CI pipelines, docs</Duty>
      </Who>
    </div>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 8, display: 'grid', gridTemplateColumns: '360px 1fr', gap: 40, alignItems: 'baseline' }}>
      <span className="slide-sub">No agent?</span>
      <span style={{ lineHeight: 1.4 }}>
        You take the first two columns: you draft the YAML and run the CLI yourself. The third column does not change, and neither does a
        single gate in it.
      </span>
    </div>
  </Slide>
);

// ── Set up ───────────────────────────────────────────────────────────────────
const DividerSetup: Page = () => <Divider title="Set up" lead="One prompt turns an empty folder into a detection repo your agent understands." />;

const PromptSetup: Page = () => (
  <Lab
    title="Let the agent scaffold the repo"
    source="opentide.org/docs/cli/setup, run against opentide 1.4.1"
    n="01"
    name="scaffold"
    lab="1"
    size={30}
    cols="1200px 1fr"
    prompt={
      <>
        <p>
          Install <M>opentide==1.4.1</M> in a virtualenv.
        </p>
        <p>
          Create an empty folder <M>Hacklu2026_ws</M>, do <M>git init</M> and, by using only opentide CLI in this empty folder:
        </p>
        <Dash>set up an opentide detection repository called “SOC Detections” for Example Corp.</Dash>
        <Dash>Configure Microsoft Sentinel and Splunk as platforms and GitHub Actions.</Dash>
        <Dash>Wire the opentide MCP server for Claude Code and Generic agent.</Dash>
        <Dash>
          Install the skills <M>detection-engineering</M>, <M>opentide-threat</M>, <M>opentide-objective</M> and <M>opentide-detection-rule</M>.
        </Dash>
        <p>
          Add the pre-commit hook, run <M>generate</M> and <M>validate --strict --allow-empty</M>, then commit to main. Use non-interactive flags.
        </p>
      </>
    }
  >
    <Rows style={FILL}>
      <Expect>The interactive wizard needs a terminal</Expect>
      <Expect>
        Agents pass explicit flags and <M>--yes</M>
      </Expect>
      <Expect>Without them opentide exits 2 and names the flags to pass</Expect>
    </Rows>
  </Lab>
);
const Dash = ({ children }: { children: ReactNode }) => (
  <p style={{ display: 'grid', gridTemplateColumns: '28px 1fr' }}>
    <span>-</span>
    <span>{children}</span>
  </p>
);

const T_SETUP = `$ pip install 'opentide==1.4.1'
$ opentide setup --yes --name "SOC Detections" --org "Example Corp" \\
    --platform sentinel --platform splunk --ci github --hooks \\
    --mcp claude-code --mcp generic
✓ Created SOC Detections here
$ opentide setup skills --yes --claude-code --generic \\
    --name "SOC Detections" --org "Example Corp" \\
    --install detection-engineering --install opentide-threat \\
    --install opentide-objective --install opentide-detection-rule
✓ Wrote 10 files
$ opentide generate
✓ Generated 26 files in 0.3s · 6 phases
$ opentide validate --strict --allow-empty
✓ Validation passed, but no detection objects were found under ./`;
const SetupRuns: Page = () => (
  <Slide title="What the agent runs, and what opentide prints" source="opentide.org/docs/cli/setup, run against opentide 1.4.1">
    <Code lang="cli" size={28} leading={1.44} title="Real output, trimmed to the outcome lines" code={T_SETUP} style={{ height: 720 }} />
  </Slide>
);

const Folder = ({ path, children }: { path: string; children: ReactNode }) => (
  <Panel tone="main" style={{ padding: '26px 32px' }}>
    <M style={{ fontSize: 32, fontWeight: 600 }}>{path}</M>
    <p style={{ marginTop: 6, fontSize: 28 }}>{children}</p>
  </Panel>
);
const Path = ({ path, children }: { path: ReactNode; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '880px 1fr', gap: 32, alignItems: 'center', fontSize: 28 }}>
    <M style={{ fontSize: 28, fontWeight: 500 }}>{path}</M>
    <span className="mut">{children}</span>
  </div>
);
const WhatYouGet: Page = () => (
  <Slide title="What the agent just built" lead="A repository the engine, the CI and the agent all read the same way." source="The tree opentide 1.4.1 writes for the prompt above" gap={44}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
      <Folder path="objects/threats/">What you defend against</Folder>
      <Folder path="objects/objectives/">What you must see</Folder>
      <Folder path="objects/rules/">How a platform sees it</Folder>
    </div>
    <div style={{ marginTop: 36, height: 470 }}>
      <Rows style={FILL}>
        <Path path=".opentide/templates/">Object templates the agent drafts from</Path>
        <Path path=".opentide/schemas/">JSON schemas your editor checks against</Path>
        <Path path=".opentide/configurations/platforms/">sentinel.toml, splunk.toml: config and tenants</Path>
        <Path path=".github/workflows/opentide.yml">Validate, generate, deploy</Path>
        <Path path=".pre-commit-config.yaml">
          <M>validate --strict</M> on every commit
        </Path>
        <Path path=".mcp.json, opentide.mcp.json">The MCP server, for Claude Code and any other host</Path>
        <Path path="CLAUDE.md, AGENTS.md, .claude/skills/">House rules and opentide skills</Path>
      </Rows>
    </div>
  </Slide>
);

const MCP_JSON = `{
  "mcpServers": {
    "opentide": {
      "command": "opentide",
      "args": [
        "mcp",
        "start"
      ],
      "env": {
        "OPENTIDE_REPO_ROOT": "\${CLAUDE_PROJECT_DIR}"
      }
    }
  }
}`;
const WireAgent: Page = () => (
  <Lab
    title="Restart the agent. Check its tools."
    source="opentide.org/docs/usage/workflows/agentic-setup"
    n="02"
    name="sanity check"
    lab="1"
    size={50}
    cols="700px 1fr"
    prompt={<p>List the opentide MCP tools and skills you can use, and say which ones you would use to add a detection.</p>}
    note={
      <>
        <b>Start it from the shell where the virtualenv is active,</b> or it will not find <M>opentide</M>. If the agent cannot name its
        tools, fix the wiring now, not in lab 2.
      </>
    }
  >
    <Code lang="json" size={28} leading={1.5} inset={32} title=".mcp.json" tag="written by setup" code={MCP_JSON} style={{ height: '100%' }} />
  </Lab>
);

const Tool = ({ name, children }: { name: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '560px 1fr', gap: 32, alignItems: 'center' }}>
    <M style={{ fontSize: 32, fontWeight: 600 }}>{name}</M>
    <span>{children}</span>
  </div>
);
const McpTool = ({ name, children }: { name: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '370px 1fr', gap: 24, alignItems: 'center' }}>
    <M style={{ fontSize: 28, fontWeight: 600 }}>{name}</M>
    <span style={{ fontSize: 28, lineHeight: 1.3 }}>{children}</span>
  </div>
);
const Tools: Page = () => (
  <Slide title="The twelve opentide tools your agent gets" source="opentide.org/docs/mcp/tools, tools/list of opentide 1.4.1" mainStyle={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'auto 1fr', columnGap: 72, rowGap: 24 }}>
    <p className="slide-sub">Read your files, no tenant needed</p>
    <p className="slide-sub">Can reach a tenant: the agent asks</p>
    <Rows style={FILL}>
      <McpTool name="search()">Objects by text, technique, actor</McpTool>
      <McpTool name="get_chaining()">Threat to objective to rule links</McpTool>
      <McpTool name="coverage()">Rules per ATT&amp;CK technique</McpTool>
      <McpTool name="graph()">What has no rule yet</McpTool>
      <McpTool name="validation_report()">Every issue, with its line and fix</McpTool>
      <McpTool name="validate_rule()">One rule, by UUID</McpTool>
      <McpTool name="explain()">What an error code means</McpTool>
      <McpTool name="deployment_status()">Where a rule is deployed</McpTool>
    </Rows>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      <Rows style={{ ...FILL, flex: 1, height: undefined }}>
        <McpTool name="validate_query()">
          Offline, or on the tenant with <M>live: true</M>
        </McpTool>
        <McpTool name="run_query()">Read-only query, rows back</McpTool>
        <McpTool name="backtest_rule()">Alerts a rule would have raised</McpTool>
        <McpTool name="deploy_rule()">
          Deploy plan: <M>dry_run</M> is the default
        </McpTool>
      </Rows>
      <Panel>
        <p style={{ lineHeight: 1.36 }}>
          <b>Skills come next to the tools.</b> Two by default, more with <M>setup skills --install</M>.
        </p>
      </Panel>
    </div>
  </Slide>
);

const PRIME_MCP_JSON = `{
  "mcpServers": {
    "soc-prime-architect": {
      "type": "http",
      "url": "https://pubmcps.socprime.com/mcp",
      "headers": {
        "Authorization": "Bearer \${SOC_PRIME_MCP_TOKEN}"
      }
    }
  }
}`;
const PrimeArchitect: Page = () => (
  <Slide
    title="Add Prime Architect too"
    lead="A second MCP server next to opentide. I hand out accounts; you make your own token."
    source="help.socprime.com/en/articles/16150919-mcp, tdm.socprime.com"
    mainStyle={{ display: 'grid', gridTemplateColumns: '1040px 1fr', gap: 72 }}
  >
    <Code lang="json" size={28} leading={1.74} title=".mcp.json" tag="add next to opentide" code={PRIME_MCP_JSON} style={{ height: '100%' }} />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
      <img src={socPrime} alt="SOC Prime, Prime Architect" style={{ width: 216, display: 'block', borderRadius: 'var(--r)' }} />
      <div style={{ flex: 1 }}>
        <Rows style={FILL}>
          <Account label="Sign in">tdm.socprime.com</Account>
          <Account label="Token">Platform Settings, then MCP Tokens</Account>
          <Account label="Auth">Bearer token only</Account>
          <Account label="Limit">10 requests a minute</Account>
        </Rows>
      </div>
    </div>
  </Slide>
);
const Account = ({ label, children }: { label: string; children: ReactNode }) => (
  <div style={{ display: 'grid', alignContent: 'center', gap: 4 }}>
    <span style={{ fontSize: 28, color: 'var(--mut)' }}>{label}</span>
    <span style={{ fontSize: 34, fontWeight: 600, letterSpacing: '-0.022em' }}>{children}</span>
  </div>
);
const PrimeTools: Page = () => (
  <Slide title="What the agent gains from Prime Architect" source="help.socprime.com/en/articles/16150919-mcp">
    <div style={{ height: 570 }}>
      <Rows style={FILL}>
        <Tool name="deep_threat_research">A report becomes a summary, a flow, rules, a simulation</Tool>
        <Tool name="generate_attack_flow">ATT&amp;CK techniques and a diagram</Tool>
        <Tool name="generate_behavior_rule">Sigma rules from the report</Tool>
        <Tool name="translate">
          Between platforms, including <M>opentide-mdr</M>
        </Tool>
        <Tool name="optimize_query">Recommendations for one SIEM</Tool>
        <Tool name="generate_decision_tree">How a rule’s logic runs, step by step</Tool>
        <Tool name="search_skills, get_skill">The agentic skills catalogue</Tool>
        <Tool name="run_architect">Run one skill, by id</Tool>
      </Rows>
    </div>
    <Panel style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '30px 40px' }}>
      <p>
        <b>The gate does not move.</b> Prime Architect drafts: a translated rule still has to pass <M>validate --strict</M>.
      </p>
    </Panel>
  </Slide>
);

const HOUSE_RULES = `## Detection workflow
- Order: threat → objective → rule,
  linked by UUID.
- Vocabulary values come from
  .opentide/schemas, never from memory.
- New UUIDs come from \`opentide new\`.
  Never edit existing ones.
- Done means validation_report is clean and
  \`opentide validate --strict\` exits 0.
- New rules start in STAGING.
- Deploys are dry_run=true. A human promotes.
- Never edit .opentide/configurations/
  credentials.`;
const HouseRules: Page = () => (
  <Lab
    title="Write the house rules once, not in every prompt"
    source="opentide.org/docs/usage/workflows/agentic-setup, recommended guardrails"
    n="03"
    name="house rules"
    lab="1"
    size={37}
    prompt={
      <p>
        Add a “Detection workflow” section to the relevant file: AGENTS.md or CLAUDE.md. Threats, then objectives, then rules. Never invent
        vocabulary values or UUIDs. Nothing is done until <M>validate --strict</M> passes. Rules start in STAGING, deploys are dry-run
        only, and you never touch credentials or promote to PRODUCTION.
      </p>
    }
    note={
      <>
        <M>setup skills</M> also writes CLAUDE.md. Pass <M>--name</M> and <M>--org</M>, or the header falls back to the folder name.
      </>
    }
  >
    <Code lang="markdown" size={28} leading={1.68} inset={36} title="CLAUDE.md, read at the start of every session" code={HOUSE_RULES} style={{ height: '100%' }} />
  </Lab>
);

// ── Spec first ───────────────────────────────────────────────────────────────
const DividerSpec: Page = () => (
  <Divider title="Spec first" lead="Threat, then objective, then rule. The agent drafts each one; the ontology and the taxonomy keep them aligned." />
);

const Kind = ({ x, kind, name, schema, question, prompt, children }: { x: number; kind?: 'foe' | 'main'; name: string; schema: string; question: string; prompt: string; children: ReactNode }) => (
  <>
    <Node x={x} y={0} w={464} h={424} kind={kind} style={{ justifyContent: 'flex-start', gap: 0, padding: '34px 34px 0' }}>
      <span style={{ fontSize: 60, letterSpacing: '-0.045em', lineHeight: 1 }}>{name}</span>
      <M style={{ marginTop: 14, fontSize: 24, fontWeight: 500 }}>{schema}</M>
      <span style={{ marginTop: 28, fontSize: 34, lineHeight: 1.22, minHeight: 84, textWrap: 'balance' }}>{question}</span>
      <small style={{ marginTop: 24, lineHeight: 1.45, textWrap: 'balance' }}>{children}</small>
    </Node>
    <At x={x + 34} y={456} size={44} style={{ fontWeight: 620, letterSpacing: '-0.035em' }}>
      {prompt}
    </At>
  </>
);
const ObjectModel: Page = () => (
  <Slide
    title="Three objects. Three questions. Ask in this order."
    lead="A rule without an objective is a query with no reason to exist. Make the agent earn each step."
    source="opentide.org/docs/usage/concepts/object-model"
  >
    <Kind x={0} kind="foe" name="Threat" schema="threat::1.1" question="What are we defending against?" prompt="Prompt 04">
      Severity, impact, leverage, surface, mitre_attack, actors (vocabulary ids)
    </Kind>
    <Steps>
      <Step>
        <Kind x={632} kind="main" name="Objective" schema="objective::1.1" question="What must we be able to see?" prompt="Prompt 05">
          Priority, threats[uuid], signals, methodology, entities, data requirements
        </Kind>
        <Arrow points={[[632, 212], [464, 212]]} />
        <At x={464} y={168} w={168} align="center" size={26} style={{ fontWeight: 600 }}>
          covers
        </At>
        <At x={464} y={228} w={168} align="center">
          by UUID
        </At>
        <Arrow points={[[290, 486], [642, 486]]} dashed />
      </Step>
      <Step>
        <Kind x={1264} name="Rule" schema="rule::1.1" question="How does a platform see it?" prompt="Prompt 06">
          Severity, techniques, detection_model[uuid], sentinel: status, query
        </Kind>
        <Arrow points={[[1264, 212], [1096, 212]]} />
        <At x={1096} y={168} w={168} align="center" size={26} style={{ fontWeight: 600, letterSpacing: '-0.02em' }}>
          implements
        </At>
        <At x={1096} y={228} w={168} align="center">
          by UUID
        </At>
        <Arrow points={[[922, 486], [1274, 486]]} dashed />
      </Step>
    </Steps>
    <At x={0} y={566} w={1728} size={32} style={{ borderTop: '3px solid var(--ink)', paddingTop: 24 }}>
      Each prompt starts from the UUID the previous one produced.
    </At>
  </Slide>
);

const PromptThreat: Page = () => (
  <Lab
    title="From intel to a threat object"
    source="skill: opentide-threat, opentide.org/docs/usage/tutorial"
    n="04"
    name="threat"
    lab="2"
    size={36}
    prompt={
      <p>
        Here is the advisory: <M>[paste the text or the URL]</M>. Using the opentide-threat skill, create one threat object under{' '}
        <M>objects/threats/</M>. Map the ATT&amp;CK techniques the text supports, and take impact, leverage, surface and actors from the
        opentide vocabularies only. Validate it and fix anything the engine reports.
      </p>
    }
    note={
      <>
        <b>Watch for</b> techniques the advisory never mentions. Ask the agent to quote the sentence behind each one.
      </>
    }
  >
    <Rows style={FILL}>
      <Expect cmd={'search(query="LSASS")'}>It searches first, so it does not duplicate a threat you already have</Expect>
      <Expect cmd={'opentide new threat --name "…"'}>It scaffolds the file: fresh UUID, date, author, organisation</Expect>
      <Expect cmd=".opentide/schemas/threat.1.1.schema.json">It replaces each placeholder with a value the vocabulary has</Expect>
      <Expect cmd="validation_report(file=…)">It validates and loops until the report is clean</Expect>
    </Rows>
  </Lab>
);

const PromptObjective: Page = () => (
  <Lab
    title="Ask for the plan before the YAML"
    source="skill: opentide-objective, opentide.org/docs/usage/concepts/object-model"
    n="05"
    name="objective"
    lab="2"
    cols="740px 1fr"
    size={37}
    prompt={
      <p>
        Design a detection objective for that threat. Before writing any file, propose the signals: for each one the methodology, the
        entities, the data it needs, and whether Sentinel has that data. Wait for my OK, then write it under <M>objects/objectives/</M> and
        link the threat by UUID.
      </p>
    }
    note={
      <>
        <b>The signals decide what gets built.</b> This is where your judgment matters most, so make the agent stop and ask.
      </>
    }
  >
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
      <div>
        <p className="slide-sub" style={{ marginBottom: 30 }}>
          What comes back first
        </p>
        <Table head={['Signal', 'Method', 'Entities', 'Data']} cols={['35.5%', '19.5%', '30%', '15%']} pad={38} size={27}>
          <tr>
            <td>LSASS process access</td>
            <td>Behavioural</td>
            <td>Host::Process, Host::Hostname</td>
            <td>
              <Status tone="full">Have it</Status>
            </td>
          </tr>
          <tr>
            <td>Dump file written</td>
            <td>Behavioural</td>
            <td>Host::File, Host::Hostname</td>
            <td>
              <Status tone="full">Have it</Status>
            </td>
          </tr>
          <tr className="mut">
            <td style={{ textDecoration: 'line-through' }}>Web shell spawn</td>
            <td>Behavioural</td>
            <td>Host::Process, Network::URL</td>
            <td>
              <Status tone="fail">No data</Status>
            </td>
          </tr>
        </Table>
      </div>
      <Panel tone="main">
        <p style={{ fontSize: 36, fontWeight: 600, lineHeight: 1.3, letterSpacing: '-0.025em' }}>You: keep the first two, log the third as a data gap.</p>
      </Panel>
    </div>
  </Lab>
);

const OBJECTIVE_ID = 'f8817f95-c43e-…';
const YAML_RULE = `name: LSASS process access
metadata:
  uuid: c8f282eb-0286-…
  schema: rule::1.1
severity: High
techniques: [T1003.001]
detection_model: ${OBJECTIVE_ID}
configurations:
  sentinel:
    enabled: true
    status: STAGING
    query: |
      DeviceEvents
      | where ActionType == "OpenProcessApiCall"
      | where FileName =~ "lsass.exe"
    scheduling:
      frequency: 1h
      lookback: 2h`;
const PromptRule: Page = () => (
  <Lab
    title="Then the rule, in STAGING"
    source="skill: opentide-detection-rule, opentide.org/docs/usage/tutorial"
    n="06"
    name="rule"
    lab="2"
    size={34}
    prompt={
      <p>
        Implement the “LSASS process access” signal as a Sentinel rule under <M>objects/rules/</M>, schema <M>rule::1.1</M>, its
        Sentinel block enabled and in STAGING. Set <M>detection_model</M> to the objective’s UUID and take techniques from the threat. Schedule it hourly with a two-hour
        lookback. Validate, then show me the dry-run deploy plan.
      </p>
    }
    note={
      <>
        <b>The engine checks that the KQL parses,</b> offline. What it returns in your tenant is yours to check, with{' '}
        <M>opentide query</M> or <M>opentide backtest</M>.
      </>
    }
  >
    <Code lang="yaml" size={26} leading={1.28} inset={36} title="lsass-process-access.yaml" tag="trimmed" mark={[OBJECTIVE_ID, 'STAGING']} code={YAML_RULE} style={{ height: '100%' }} />
  </Lab>
);

// ── Close the loop ───────────────────────────────────────────────────────────
const DividerLoop: Page = () => <Divider title="Close the loop" lead="The agent is done when the engine says so, not when the YAML exists." />;

const Stage = ({ x, y, name, children }: { x: number; y: number; name: string; children: ReactNode }) => (
  <Node x={x} y={y} w={368} h={112} style={{ background: '#ffffff', padding: '0 26px' }}>
    <span className="mono" style={{ whiteSpace: 'nowrap' }}>
      {name}
    </span>
    <small>{children}</small>
  </Node>
);
const Gate = ({ x, name, kind, children }: { x: number; name: string; kind?: 'main'; children: ReactNode }) => (
  <Node x={x} y={524} w={296} h={112} kind={kind} style={{ padding: '0 26px' }}>
    {name}
    <small>{children}</small>
  </Node>
);
const AgentLoop: Page = () => (
  <Slide title="The loop: the agent drafts, the engine checks, you promote" source="opentide.org/docs/usage/workflows/agentic-setup" gap={44}>
    <Panel tone="sun" style={{ position: 'absolute', left: 0, top: 0, width: 1728, height: 412 }}>
      <At x={32} y={20} size={28}>
        <b>Agent zone.</b> MCP tools, skills, CLI: nothing here deploys
      </At>
    </Panel>
    <Stage x={32} y={80} name="your prompt">
      Intel or ask
    </Stage>
    <Steps>
      <Step>
        <Arrow points={[[400, 136], [464, 136]]} />
        <Stage x={464} y={80} name="search()">
          MCP: what exists
        </Stage>
        <Arrow points={[[832, 136], [896, 136]]} />
        <Stage x={896} y={80} name="get_chaining()">
          MCP: threat to rule
        </Stage>
        <Arrow points={[[1264, 136], [1328, 136]]} />
        <Stage x={1328} y={80} name="draft YAML">
          Skills, opentide new
        </Stage>
      </Step>
      <Step>
        <Arrow points={[[1420, 192], [1420, 268]]} />
        <Stage x={1328} y={268} name="validation_report()">
          MCP: concrete errors
        </Stage>
        <Arrow points={[[1600, 268], [1600, 192]]} dashed />
        <At x={1040} y={213} w={356} align="right">
          If it fails, edit again
        </At>
      </Step>
      <Step>
        <Arrow points={[[1328, 324], [1264, 324]]} />
        <Stage x={896} y={268} name="validate --strict">
          CLI: the CI gate
        </Stage>
        <Arrow points={[[896, 324], [832, 324]]} />
        <Stage x={464} y={268} name="deploy_rule()">
          MCP: dry_run=true
        </Stage>
        <Arrow points={[[464, 324], [400, 324]]} />
        <Stage x={32} y={268} name="pull request">
          The diff, for review
        </Stage>
      </Step>
      <Step>
        <Arrow points={[[148, 380], [148, 524]]} />
        <At x={188} y={446} size={28}>
          <b>Your gates.</b> Every real deploy follows a human decision
        </At>
        <Gate x={0} name="Your review">
          Reads the diff
        </Gate>
        <Arrow points={[[296, 580], [358, 580]]} />
        <Gate x={358} name="STAGING">
          CI, on the PR
        </Gate>
        <Arrow points={[[654, 580], [716, 580]]} />
        <Gate x={716} name="Merge">
          A maintainer
        </Gate>
        <Arrow points={[[1012, 580], [1074, 580]]} />
        <Gate x={1074} name="Approval">
          Protected env
        </Gate>
        <Arrow points={[[1370, 580], [1432, 580]]} />
        <Gate x={1432} name="PRODUCTION" kind="main">
          Live detections
        </Gate>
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

const T_FAIL = `$ opentide validate
error[invalid_ref]: Unknown objective or signal reference "00000000-0000-4000-8002-deadbeef0000"
   ╭─▶ objects/rules/lsass-process-access.yaml:20:18
20 │ detection_model: 00000000-0000-4000-8002-deadbeef0000
   │                  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ no object has this id
   ╰─ help: opentide info objectives lists the ones that exist

error[vocab_unknown]: "Data Breaches" is not an impact value
   ╭─▶ objects/threats/ransomware-crew-dumping-lsass.yaml:20:7
20 │     - Data Breaches
   │       ━━━━━━━━━━━━━ not in impact::1.0
   ╰─ help: did you mean "Data Breach"?

✗ 2 errors in 2 files · 3 objects checked · 1 query · 0.1s`;
const Mistake = ({ head, children }: { head: ReactNode; children: ReactNode }) => (
  <div style={{ borderTop: '3px solid var(--ink)', paddingTop: 18 }}>
    <Row head={head}>{children}</Row>
  </div>
);
const Failure: Page = () => (
  <Slide title="When validation fails, the agent gets a fix list" source="opentide validate, run in the workshop repo, opentide 1.4.1">
    <Code lang="cli" size={26} leading={1.32} title="Two mistakes an agent makes" tag="real output, trimmed" code={T_FAIL} mark={'did you mean "Data Breach"?'} style={{ alignSelf: 'stretch' }} />
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72 }}>
      <Mistake head="A reference to an objective that does not exist">
        A <M>detection_model</M> that points at nothing.
      </Mistake>
      <Mistake head="A value that is not in the taxonomy">It sounds right, but ‘Data Breaches’ is not an impact.</Mistake>
    </div>
  </Slide>
);

const J_ISSUE = `{
  "code": "vocab_unknown",
  "line": 20,
  "column": 7,
  "field_path": ["threat", "impact"],
  "help": "did you mean \\"Data Breach\\"?",
  "fix": {
    "safe": false,
    "edits": [
      {
        "line": 20, "column": 7,
        "end_line": 20, "end_column": 20,
        "replacement": "Data Breach"
      }
    ]
  }
}`;
const FixList: Page = () => (
  <Slide
    title="Each issue carries a code, the line and a fix"
    source="opentide --json validate, run in the workshop repo, opentide 1.4.1"
    mainStyle={{ display: 'grid', gridTemplateColumns: '960px 1fr', gap: 80 }}
  >
    <Code lang="json" size={28} leading={1.3} title="validation_report, one issue" tag="trimmed" mark={'"replacement": "Data Breach"'} code={J_ISSUE} style={{ height: '100%' }} />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <p className="slide-sub">What a good agent does</p>
      <div style={{ flex: 1 }}>
        <Rows style={FILL}>
          <Expect>Checks the fix against the help, then applies it</Expect>
          <Expect>
            Restores the real objective UUID with <M>search()</M>
          </Expect>
          <Expect>Never invents an objective to satisfy the reference</Expect>
        </Rows>
      </div>
    </div>
  </Slide>
);

const J_COVERAGE = `{
  "coverage": {
    "technique": "T1003",
    "rules": ["c8f282eb-0286-4e9b-a6d3-1c5f7b8e2094"],
    "count": 1,
    "matched_techniques": ["T1003.001"]
  }
}`;
const Call = ({ call, children }: { call: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '452px 1fr', gap: 28, alignItems: 'baseline', padding: '20px 0' }}>
    <M style={{ fontSize: 24, fontWeight: 600, whiteSpace: 'nowrap' }}>{call}</M>
    <span style={{ fontSize: 28, lineHeight: 1.3 }}>{children}</span>
  </div>
);
const Coverage: Page = () => (
  <Lab
    title="Ask the catalogue, not the model"
    source="opentide --json info coverage --technique T1003, opentide 1.4.1"
    n="07"
    name="coverage"
    lab="4"
    size={46}
    prompt={
      <p>
        What do we cover for T1059 and T1003? For each technique, list the rules with their objectives and threats, then tell me which
        objectives still have no rule.
      </p>
    }
    note={
      <>
        <b>Coverage counts rules. Chaining tells you why each one exists.</b> Ask for both: answers come from the repository, not from the
        model’s memory.
      </>
    }
  >
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <p className="slide-sub" style={{ marginBottom: 20 }}>
        The calls behind the answer
      </p>
      <Rows style={{ ['--row' as string]: '20px' }}>
        <Call call={'coverage(technique="T1003")'}>1 rule</Call>
        <Call call={'get_chaining(uuid="…", depth=2)'}>Rule to objective to threat</Call>
        <Call call="graph()">Objectives with no rule</Call>
      </Rows>
      <Code lang="json" size={24} leading={1.56} inset={28} title="The same answer from the CLI" tag="trimmed" code={J_COVERAGE} style={{ marginTop: 'auto', alignSelf: 'stretch' }} />
    </div>
  </Lab>
);

const T_DRY = `$ opentide deploy --platform sentinel --dry-run --strategy PREVIEW --all
Deploy plan · strategy PREVIEW · 1 platform, 0 tenants · dry run, nothing is sent

sentinel · 0 tenants
  + create or update  LSASS process access  …1c5f7b8e2094  status STAGING

Plan: 0 to create, 0 to update, 1 to create or update, 0 to disable, 0 to delete
warning: sentinel has no tenants configured in .opentide/configurations/platforms/sentinel.toml,
so a real deploy would stop
dry run, nothing sent`;
const DryRun: Page = () => (
  <Slide
    title="Preview every deploy"
    source="opentide.org/docs/cli/deploy, run against opentide 1.4.1"
    mainStyle={{ display: 'grid', gridTemplateColumns: '1040px 1fr', gridTemplateRows: 'auto 1fr', columnGap: 64, rowGap: 32 }}
  >
    <Prompt
      size={34}
      style={{ alignSelf: 'stretch' }}
      title={
        <span style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Prompt 08, preview</span>
          <span style={{ fontWeight: 400 }}>Lab 4</span>
        </span>
      }
    >
      <p>Preview the Sentinel deployment for everything in STAGING. Do not deploy for real. Summarise what would change.</p>
    </Prompt>
    <p style={{ alignSelf: 'center', lineHeight: 1.38 }}>
      <b>The plan names what is missing.</b> Tenants and credentials are yours to add, never the agent’s. Through MCP, <M>deploy_rule()</M>{' '}
      previews one rule at a time.
    </p>
    <Code lang="cli" size={26} leading={1.32} title="One STAGING rule, no tenant yet" tag="real output, trimmed" code={T_DRY} style={{ gridColumn: '1 / -1', alignSelf: 'stretch' }} />
  </Slide>
);

// ── Ship it ──────────────────────────────────────────────────────────────────
const DividerShip: Page = () => <Divider title="Ship it" lead="The agent’s output is a pull request. CI runs every gate again; humans promote." />;

const PR_BODY = `detections: LSASS process access (T1003.001)

intel     advisory, ransomware crew dumping LSASS

chain     threat    aa36f6de-4cc8-…
          objective f8817f95-c43e-…
          rule      c8f282eb-0286-…  (STAGING)

skipped   web shell spawn: no web telemetry yet

gates     opentide validate --strict     exit 0
          opentide lint --strict         exit 0
          opentide deploy --dry-run      exit 0`;
const PromptPR: Page = () => (
  <Lab
    title="One chain, one pull request"
    source="opentide.org/docs/usage/workflows/detection-as-code"
    n="09"
    name="pull request"
    lab="4"
    size={42}
    prompt={
      <p>
        Create a branch, commit the threat, the objective and the rule, and open a pull request. In the description: the intel source, the
        chain with UUIDs, the signals we chose not to build and why, and the result of <M>opentide validate --strict</M>.
      </p>
    }
    note="The pre-commit hook runs validate on the commit itself, so a broken object never reaches the branch."
  >
    <Code size={24} leading={1.96} inset={36} title="What lands in the pull request description" code={PR_BODY} style={{ height: '100%' }} />
  </Lab>
);

const Job = ({ x, y, name, kind, children }: { x: number; y: number; name: string; kind?: 'main'; children?: ReactNode }) => (
  <Node x={x} y={y} w={384} h={236} kind={kind} style={{ justifyContent: 'flex-start', padding: '22px 16px 0 18px', gap: 10 }}>
    <span style={{ fontSize: 34 }}>{name}</span>
    <span style={{ fontSize: 24, fontWeight: 400, lineHeight: 1.42, letterSpacing: 0 }}>{children}</span>
  </Node>
);
const Cmd = ({ children }: { children: ReactNode }) => <M style={{ display: 'block', fontSize: 24, fontWeight: 500, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>{children}</M>;
const LaneArrows = ({ y }: { y: number }) => (
  <>
    <Arrow points={[[384, y], [448, y]]} />
    <Arrow points={[[832, y], [896, y]]} />
    <At x={1280} y={y - 18} w={64} align="center" size={26}>
      and
    </At>
  </>
);
const CI: Page = () => (
  <Slide
    title="CI runs the gates the agent already ran"
    lead="Same engine, same version pin, no agent in the loop."
    source=".github/workflows/opentide.yml, written by opentide setup --ci github (1.4.1)"
  >
    <At x={0} y={0} size={32}>
      <b style={{ fontSize: 40, letterSpacing: '-0.03em' }}>Pull request</b> <span className="mut">into main</span>
    </At>
    <Job x={0} y={68} name="Validate">
      <Cmd>validate --strict</Cmd>
      <Cmd>lint --strict</Cmd>
      <Cmd>validate query --live</Cmd>
      <Cmd>backtest --changed</Cmd>
    </Job>
    <Job x={448} y={68} name="Generate">
      <Cmd>opentide generate</Cmd>
    </Job>
    <Job x={896} y={68} name="Deploy staging">
      <Cmd>deploy --dry-run</Cmd>
      <Cmd>deploy --strategy PREVIEW</Cmd>
      To staging tenants
    </Job>
    <Job x={1344} y={68} name="Inflight shards">
      Preview of the changed objects, for reviewers
    </Job>
    <LaneArrows y={186} />
    <At x={0} y={328} size={32}>
      <b style={{ fontSize: 40, letterSpacing: '-0.03em' }}>Merge</b> <span className="mut">push to main</span>
    </At>
    <Job x={0} y={396} name="Validate">
      <Cmd>validate --strict</Cmd>
      <Cmd>lint --strict</Cmd>
      <Cmd>validate query --live</Cmd>
    </Job>
    <Job x={448} y={396} name="Generate">
      <Cmd>opentide generate</Cmd>
    </Job>
    <Job x={896} y={396} name="Deploy production" kind="main">
      <Cmd>deploy --strategy RELEASE</Cmd>
      Promotes the merged rule to PRODUCTION, by default
    </Job>
    <Job x={1344} y={396} name="Document">
      Generated object docs
    </Job>
    <LaneArrows y={514} />
  </Slide>
);

const CITrust: Page = () => (
  <Slide title="Tenant config is read from main, never from the pull request" source=".github/workflows/opentide.yml, written by opentide setup --ci github (1.4.1)">
    <Rows style={FILL}>
      <Wide size={36} head="Credentials">They come from GitHub secrets.</Wide>
      <Wide size={36} head="Tenant config">
        Before 0.16.0, a pull request could change which host received your platform credentials. Now it is read from main.
      </Wide>
      <Wide size={36} head="No tenant yet">
        <M>--skip-unconfigured</M> keeps a repo with no tenant green.
      </Wide>
      <Wide size={36} head="Production">Put it behind a protected environment.</Wide>
    </Rows>
  </Slide>
);

const Phase = ({ x, y, w = 288, kind, name, who }: { x: number; y: number; w?: number; kind?: 'main' | 'now' | 'out'; name: string; who?: string }) => (
  <Node x={x} y={y} w={w} h={116} kind={kind} style={{ padding: '0 26px' }}>
    <span style={{ whiteSpace: 'nowrap' }}>{name}</span>
    {who && <small>{who}</small>}
  </Node>
);
const Saying = ({ head, children }: { head: string; children: ReactNode }) => (
  <div style={{ display: 'grid', alignContent: 'center' }}>
    <span style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.25 }}>{head}</span>
    <span style={{ fontSize: 26, lineHeight: 1.35, color: 'var(--mut)', textWrap: 'balance' }}>{children}</span>
  </div>
);
const RuleLifecycle: Page = () => (
  <Slide
    title="No rule leaves the lifecycle silently"
    lead="From signal backlog to retirement. Under each step: who works on the merge request."
    source="EC CSOC, managed detection rule lifecycle"
  >
    <At x={0} y={0} size={28}>
      <b>Development pipeline,</b> EC-TIDE / opentide, detection as code
    </At>
    <Phase x={0} y={52} name="Backlog signals" who="CATCH" />
    <Phase x={360} y={52} name="DESIGN" who="CATCH" />
    <Phase x={720} y={52} name="DEVELOPMENT" who="CATCH" />
    <Phase x={1080} y={52} name="STAGING" who="CATCH" />
    <Phase x={1440} y={52} name="ACCEPTANCE" who="CATCH and CSIRC" kind="now" />
    <Arrow points={[[288, 110], [360, 110]]} />
    <Arrow points={[[648, 110], [720, 110]]} />
    <Arrow points={[[1008, 110], [1080, 110]]} />
    <Arrow points={[[1368, 110], [1440, 110]]} />
    <Arrow points={[[1584, 168], [1584, 288]]} />
    <At x={1264} y={204} w={300} align="right">
      ready: PRODUCTION
    </At>

    <At x={820} y={236} size={28}>
      <b>Live operation</b>
    </At>
    <Phase x={820} y={288} name="IMPROVING" who="CATCH and CSIRC" />
    <Phase x={1440} y={288} name="PRODUCTION" who="CSIRC" kind="main" />
    <Arrow points={[[1108, 322], [1440, 322]]} dashed />
    <Arrow points={[[1440, 372], [1108, 372]]} />
    <At x={1128} y={280} w={280} align="center">
      ready: PRODUCTION
    </At>
    <At x={1138} y={384} w={280} align="center">
      needs rework
    </At>
    <Arrow points={[[1584, 404], [1584, 524]]} />
    <At x={1264} y={450} w={300} align="right">
      retire
    </At>

    <At x={820} y={472} size={28}>
      <b>Retirement</b>
    </At>
    <Phase x={1440} y={524} name="DISABLED" who="CATCH" />
    <Phase x={1080} y={524} name="REMOVED" who="CATCH" />
    <Phase x={820} y={524} w={188} name="The end" kind="out" />
    <Arrow points={[[1440, 582], [1368, 582]]} />
    <Arrow points={[[1080, 582], [1008, 582]]} />

    <div style={{ position: 'absolute', left: 0, top: 236, width: 700, height: 404 }}>
      <Rows style={FILL}>
        <Saying head="ACCEPTANCE is the hand-over gate">The alert handling manager reviews the rule before it goes live.</Saying>
        <Saying head="PRODUCTION feeds the notable-event queue">CSIRC takes it into operation. IMPROVING is the loop back when it needs rework.</Saying>
        <Saying head="Retirement is explicit">DISABLED, then REMOVED.</Saying>
      </Rows>
    </div>
  </Slide>
);

const Artefact = ({ name, cmd, children }: { name: string; cmd: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '740px 1fr', gap: 56, alignItems: 'center' }}>
    <span>
      <span className="slide-sub" style={{ display: 'block' }}>
        {name}
      </span>
      <M style={{ display: 'block', marginTop: 10, fontSize: 24, color: 'var(--mut)' }}>{cmd}</M>
    </span>
    <span style={{ lineHeight: 1.36 }}>{children}</span>
  </div>
);
const Artefacts: Page = () => (
  <Slide
    title="Documentation nobody has to write"
    lead="It all falls out of the objects you just validated, so none of it can drift from what you run."
    source="opentide.org/docs/cli/generate, opentide.org/docs/cli/share"
  >
    <Rows style={FILL}>
      <Artefact name="The markdown wiki" cmd="opentide generate docs --changed">
        A page per threat, objective and rule, with Mermaid coverage and chaining diagrams, backlinked both ways.
      </Artefact>
      <Artefact name="The explorer graph" cmd="opentide generate explorer">
        The whole catalogue as a graph you can browse, with a prebuilt search index and no backend to patch.
      </Artefact>
      <Artefact name="The ATT&CK layer, 4.5" cmd="opentide generate exports navigator">
        Green is full coverage, red a threat with no rule, blue a rule with no threat behind it.
      </Artefact>
      <Artefact name="The MISP event" cmd="opentide share preview, sharing.toml">
        One MISP Event per object.
      </Artefact>
    </Rows>
  </Slide>
);

const SHARING = `[[misp]]
name = "misp-demo"
enabled = true
url = "https://misp.example.com"
api_key = "\${MISP_API_KEY}"
max_tlp = "green"`;
const PromptArtefacts: Page = () => (
  <Lab
    title="Generate it all, preview the share, push nothing"
    source="opentide.org/docs/cli/generate, opentide.org/docs/cli/share"
    n="10"
    name="artefacts"
    lab="4"
    size={33}
    prompt={
      <p>
        Generate the documentation, the exports and the explorer, then preview what sharing to MISP would publish. Show me our rule’s
        page, the ATT&amp;CK layer, and the share preview. Push nothing.
      </p>
    }
    under={
      <Code lang="toml" size={26} leading={1.36} inset={36} title="You add first: configurations/sharing.toml" code={SHARING} style={{ alignSelf: 'stretch', flex: 1 }} />
    }
  >
    <Rows style={FILL}>
      <Point head="Sharing is not deployment">A destination is a MISP instance, not a platform.</Point>
      <Point
        head={
          <>
            <M>max_tlp</M> is a hard ceiling per destination
          </>
        }
      >
        New objects start at TLP:AMBER, so a green ceiling holds them back.
      </Point>
      <Point head="Preview makes the same decision as push">No request, and no ledger write.</Point>
    </Rows>
  </Lab>
);
const Point = ({ head, children }: { head: ReactNode; children: ReactNode }) => (
  <div style={{ display: 'grid', alignContent: 'center', gap: 12 }}>
    <span style={{ fontSize: 40, fontWeight: 620, lineHeight: 1.15, letterSpacing: '-0.032em' }}>{head}</span>
    <span className="mut">{children}</span>
  </div>
);

const Side = ({ tone, name, children }: { tone?: 'sun' | 'main'; name: string; children: ReactNode }) => (
  <Panel tone={tone} style={{ display: 'flex', flexDirection: 'column', padding: '34px 44px 20px' }}>
    <p className="slide-sub" style={{ paddingBottom: 22, borderBottom: '3px solid currentColor' }}>
      {name}
    </p>
    <div style={{ flex: 1, display: 'grid', gridAutoRows: '1fr' }}>{children}</div>
  </Panel>
);
const Item = ({ last, children }: { last?: boolean; children: ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'center', borderBottom: last ? undefined : '2px solid var(--line)' }}>
    <p style={{ fontSize: 31, lineHeight: 1.26, textWrap: 'balance' }}>{children}</p>
  </div>
);
const TWO_SIDES: CSSProperties = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, height: 618 };

const Guardrails: Page = () => (
  <Slide title="What the agent does. What you keep." source="opentide.org/docs/usage/workflows/agentic-setup, safe and unsafe edit patterns" gap={44}>
    <div style={TWO_SIDES}>
      <Side tone="sun" name="Let the agent">
        <Item>Search, read and summarise objects and coverage</Item>
        <Item>Draft new objects from the templates</Item>
        <Item>Fix dangling references and vocabulary errors the validator flags</Item>
        <Item>
          Preview deploys with <M>dry_run=true</M>
        </Item>
        <Item last>Open the pull request and describe it</Item>
      </Side>
      <Side name="Keep for yourself">
        <Item>Real deploys, and any promotion to PRODUCTION</Item>
        <Item>
          Credentials and tenants in <M>.opentide/configurations/</M>
        </Item>
        <Item>Deciding that a query works: look at results in the tenant</Item>
        <Item>Resolving UUID conflicts; never regenerate UUIDs</Item>
        <Item last>Which signals are worth building</Item>
      </Side>
    </div>
    <p style={{ position: 'absolute', left: 0, right: 0, bottom: 0, lineHeight: 1.36, textWrap: 'balance' }}>
      <b>Enforce it.</b> Write the right-hand column into CLAUDE.md (prompt&nbsp;03), and protect main and the production environment in GitHub.
    </p>
  </Slide>
);

// ── Your playbook ────────────────────────────────────────────────────────────
const DividerPlay: Page = () => <Divider title="Your playbook" lead="Prompts that work, what to expect from them, and four labs to run today." />;

const Recipe = ({ name, expect, last, children }: { name: string; expect: ReactNode; last?: boolean; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '290px 1fr 420px', gap: 40, alignItems: 'center', borderBottom: last ? undefined : '2px solid var(--line)' }}>
    <span style={{ fontSize: 32, fontWeight: 640, letterSpacing: '-0.025em' }}>{name}</span>
    <span style={{ fontSize: 28, lineHeight: 1.3 }}>“{children}”</span>
    <span style={{ fontSize: 27, lineHeight: 1.35, textWrap: 'balance' }}>{expect}</span>
  </div>
);
const Cookbook: Page = () => (
  <Slide title="Six prompts to keep" source="opentide.org/docs/mcp/tools, agent workflows" gap={44}>
    <Panel tone="sun" style={{ height: '100%', padding: '12px 44px', display: 'grid', gridAutoRows: '1fr' }}>
      <Recipe name="Intel to detection" expect="Threat, objective, rules, one PR">
        Here is an advisory. Build the threat, propose objectives and signals, wait for my OK, then write the rules. One pull request.
      </Recipe>
      <Recipe name="Coverage gaps" expect={<M style={{ whiteSpace: 'normal' }}>graph(), coverage()</M>}>
        Which ATT&amp;CK techniques in our threats have no rule yet? Rank them by threat criticality.
      </Recipe>
      <Recipe
        name="Port a rule"
        expect={
          <>
            A new config block, and <M>validate</M> checks the SPL
          </>
        }
      >
        Add a splunk configuration to rule &lt;uuid&gt;, with the same logic in SPL, in STAGING.
      </Recipe>
      <Recipe
        name="Fix the build"
        expect={
          <>
            <M>validation_report()</M> until clean
          </>
        }
      >
        CI failed. Read <M>opentide --json validate</M> and fix every issue. Do not touch any UUID.
      </Recipe>
      <Recipe
        name="Review sweep"
        expect={
          <>
            <M>opentide rules unreviewed</M>, a triage list
          </>
        }
      >
        List rules whose review date is missing or past. For each: summarise it and propose keep, tune or retire.
      </Recipe>
      <Recipe name="Calm a noisy rule" last expect={<><M>backtest_rule()</M>, on your tenant’s data</>}>
        Backtest rule &lt;uuid&gt; over 14 days. Propose one exclusion with its reason, wait for my OK, then backtest again.
      </Recipe>
    </Panel>
  </Slide>
);

const Patterns: Page = () => (
  <Slide title="Prompt like a spec, not a wish" source="opentide.org/docs/usage/workflows/agentic-setup" gap={44}>
    <div style={TWO_SIDES}>
      <Side tone="main" name="Do">
        <Item>Name the object and the order: threat, objective, rule</Item>
        <Item>Give the intel, ask for the mapping, check the mapping</Item>
        <Item>Ask for the signals before the objective is written</Item>
        <Item>
          End every prompt with the gate: <M>validate --strict</M> passes
        </Item>
        <Item last>Keep one chain per pull request</Item>
      </Side>
      <Side name="Don’t">
        <Item>Ask for “a rule for T1059” with no threat behind it</Item>
        <Item>Let it pick vocabulary values or UUIDs from memory</Item>
        <Item>Accept “done” without the validation output</Item>
        <Item>Let it deploy for real or flip a status to PRODUCTION</Item>
        <Item last>Paste credentials into the chat</Item>
      </Side>
    </div>
    <p style={{ position: 'absolute', left: 0, right: 0, bottom: 0, lineHeight: 1.36, textWrap: 'balance' }}>
      <b>The test.</b> If a prompt would not survive as a line in a pull request description, it is too vague for the agent too.
    </p>
  </Slide>
);

const T_START = `$ pip install 'opentide==1.4.1'
$ opentide setup --yes --name "SOC Detections" \\
    --platform sentinel --ci github --hooks
$ opentide setup mcp --claude-code --yes
$ opentide setup skills --yes --claude-code
$ opentide generate && opentide validate`;
const Resources: Page = () => (
  <Slide
    title="Take it home"
    lead="Five lines, then hand the keyboard to your agent."
    source="opentide.org/docs/usage/quickstart"
    mainStyle={{ display: 'grid', gridTemplateColumns: '980px 1fr', gap: 80 }}
  >
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <Code lang="cli" size={28} leading={1.56} title="A new detection repo" tag="Python 3.11+" code={T_START} style={{ alignSelf: 'stretch' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <img src={qrOpentide} alt="QR code: opentide.org" style={{ width: 244, height: 244, display: 'block', margin: '0 0 -12px -12px' }} />
        <span>
          <span style={{ display: 'block', color: 'var(--mut)' }}>Scan</span>
          <span style={{ fontSize: 68, fontWeight: 620, lineHeight: 1.1, letterSpacing: '-0.045em' }}>opentide.org</span>
        </span>
      </div>
    </div>
    <Rows style={FILL}>
      <Link name="Tutorial">opentide.org/docs/usage/tutorial</Link>
      <Link name="Agents">…/usage/workflows/agentic-setup</Link>
      <Link name="MCP tools">opentide.org/docs/mcp/tools</Link>
      <Link name="Skills">github.com/opentidehq/skills</Link>
    </Rows>
  </Slide>
);
const Link = ({ name, children }: { name: string; children: ReactNode }) => (
  <div style={{ display: 'grid', alignContent: 'center', gap: 8 }}>
    <span className="slide-sub">{name}</span>
    <span className="mut">{children}</span>
  </div>
);

const End: Page = () => (
  <Close
    title={
      <>
        Agents write the queries.
        <br />
        The spec keeps them <span className="sun-t">aligned</span>.
      </>
    }
    lead="Threat first, plan before YAML, the gate before done, a human before production."
    links={['opentide.org', 'github.com/opentidehq']}
  />
);

// ── Deck ─────────────────────────────────────────────────────────────────────
export const meta: SlideMeta = {
  title: 'opentide workshop — detection engineering with a coding agent',
  createdAt: '2026-10-16T08:30:00.000Z',
  theme: 'opentide',
};

export const notes: (string | undefined)[] = [
  // Opening
  `Welcome. This is a hands-on workshop: from an empty folder to your own operational detection platform. By the end, every pair has built one detection end to end with a coding agent.
On screen: a current with red threats loose in it. They are caught, in yellow, on the last slide.
The split we will practise all session: you bring the intent, the agent does the typing, opentide checks, and you approve.
Everything on the slides was run against opentide 1.4.1.`,
  // Bring
  `Do this slide before anything else, and tell the room to start fixing their laptop now rather than listening to me.
These four are required, and the first one is the real blocker: Python 3.11 or later on a machine where pip install actually works. Corporate laptops are where this workshop dies. Then git, an editor that checks the YAML (VS Code with the opentide extension, or anything that reads JSON Schema), and network egress to pypi.org, github.com, raw.githubusercontent.com (the skills are downloaded from there) and opentide.org. Ask out loud who is behind a proxy, and deal with it now.`,
  // BringMore
  `This page is optional and it is where the "full loop" lives. An agent: any harness, any model, there is no house preference — Claude Code, Cursor, Codex, Kiro, VS Code with Copilot, Continue against a local model. MCP support is the thing that matters, because that is what wires the opentide tools in. A git account if they want to push a branch and watch CI. Credentials only if they want a real deploy or a real share, and make the point that a dry run needs nothing at all. And their own threat report, because lab two is much better with intel they care about — we have one ready for anyone without.
Land the bottom note properly, because somebody always asks: you do not need an agent. Every prompt in this deck maps to a CLI command and the slides show both. Working by hand is slower to type and identical in result. Invite anyone without one to pair with a neighbour.`,
  // Agenda
  `Five things you leave with. A repo your agent scaffolded, the MCP server and skills wired in, one threat to objective to rule chain that passes the strict gate, a dry-run deploy and a pull request, and a set of prompts you can reuse.
Five chapters: set up, spec first, close the loop, ship it, and your playbook with the labs.`,
  // LabsPreview
  `Before anything else, show them the shape of the session, because this is what they came for. Seventy-five minutes of hands-on work in four labs: set up, the first chain, break it, ship it. Point at the times above each lab and say the switch times out loud now, so nobody is surprised later: fifteen, forty-five, fifty-five, and we debrief at one hour fifteen.
Two things to flag here. The "done when" line under each lab is the contract, so a pair knows when to stop and move on. And the pairing: one person prompts, one reviews, and you swap every lab, so everybody drives at least twice.
The same slide returns in the last chapter, right before the labs start. For now it is just the map — do not read the individual prompts, keep it to about a minute.`,
  // Roles
  `Three roles, and the workshop works because nobody does someone else's job.
You own intent and judgment: the intel, the platform, which signals are worth building, and every approval.
The agent drafts and runs: it searches before writing, drafts from templates, runs the CLI and fixes what the engine flags.
opentide owns the spec: the ontology and taxonomy, schemas and vocabularies, validation, deploy plans and CI.
Then the note at the bottom, for anyone without an agent: you absorb the middle column. You draft the YAML and run the commands yourself, and the right-hand column does not move an inch — same schemas, same gates, same exit codes. The agent changes who types, not what is checked.`,
  // DividerSetup
  `Chapter one: set up. One prompt turns an empty folder into a repository the agent understands.`,
  // PromptSetup
  `Prompt 01, verbatim. Note the details: a pinned version, a name and organisation, two platforms, one CI, MCP and four skills for your agent, the hook, then generate, validate and commit.
Two flags matter. Setup installs two skills unless you name others, and prompts 04 to 06 use the threat and objective skills, so the prompt names all four. And validate --strict fails on an empty repository; --allow-empty is what the pre-commit hook passes too.
One thing to expect: the interactive wizard needs a terminal. An agent has none, so it must pass explicit flags and --yes. opentide exits 2 and names the flags rather than hanging, which is exactly what you want from a tool an agent drives.`,
  // SetupRuns
  `This is what the agent runs and what opentide prints, captured from a real run with 1.4.1 and trimmed to the outcome line of each command: setup also lists every file it wrote, and generate prints one line per phase.
The skills command is separate because it names the four skills we need. If it fails, the laptop cannot reach raw.githubusercontent.com or api.github.com: fix the proxy.`,
  // WhatYouGet
  `Here is what that one prompt built. Three object folders, in blue, are where your work goes.
The templates and schemas are generated: the agent drafts from the templates, and your editor checks against the schemas. opentide validate carries its own copy of the model, so it needs neither.
The platform config, the GitHub workflow, the pre-commit hook, the MCP config and the house rules for the agent complete it.
Point out: the engine, CI and the agent all read the same files. That is what keeps them aligned.`,
  // WireAgent
  `Restart your agent inside the repo so it picks up .mcp.json. In Claude Code, /mcp should show opentide connected.
The usual failure: .mcp.json calls plain "opentide", so the agent must start from a shell where the virtualenv is active. The commit hook has the same need.
Prompt 02 is a sanity check. If the agent cannot name its tools, fix the wiring now, not in lab 2.`,
  // Tools
  `Twelve tools. The eight on the left only read the repository: search, chaining, coverage, the catalogue's gaps, structured validation, an explanation for each error code, and where a rule is deployed.
The four on the right can reach a tenant. validate_query is offline unless live is true, run_query and backtest_rule refuse without live, and deploy_rule is a dry run unless you say otherwise. The server tells the agent to ask you first.
Skills: opentide-detection-rule and detection-engineering come by default. --install replaces that list, so name every skill you want: kusto-query-language and microsoft-sentinel are good additions.`,
  // PrimeArchitect
  `While they are in .mcp.json, add a second server, because the two do different jobs. opentide owns your catalogue and the gates; Prime Architect brings SOC Prime's Threat Detection Marketplace to the same agent.
Do the admin here and now. I hand out the accounts, so sign in at tdm.socprime.com, then Account icon, Platform Settings, MCP Tokens, Add New MCP Token — the token is yours, not mine, and it carries an Allowed APIs list you can narrow. Bearer token is the only supported scheme today: no OAuth, no OIDC. Note the shape of the block on the left: a remote URL with an Authorization header, not a local command. Claude Code needs the "type": "http" line and skips the server without it. The token comes from the environment so it never lands in the repo or in a chat transcript. The server allows ten requests a minute, so nobody should loop on it.`,
  // PrimeTools
  `This is what the agent gains. deep_threat_research takes a report and walks through a summary, the actors, an attack flow, Sigma behaviour rules and a simulation. generate_attack_flow and generate_behavior_rule are the same steps on their own. translate moves a query between platforms, and the catalogue includes opentide-mdr, which is the one to point out: a Splunk or Sentinel query can come back in our own rule format. optimize_query and generate_decision_tree are the review-side tools. Then the skills tools: search and read the SOC Prime skills catalogue, and run_architect executes one by id.
Land the note at the bottom, because it is the whole reason this slide sits inside chapter one. Nothing here replaces the gate. A rule that arrives through translate is a draft like any other: it needs the objective link, a UUID, vocabulary from the schemas, and a clean validate --strict before anyone calls it done.`,
  // HouseRules
  `CLAUDE.md, or AGENTS.md for other agents, is read at the start of every session. Write the gates there once instead of repeating them in every prompt.
Prompt 03 asks the agent to add the section on the right: the order, vocabularies from the schemas, UUIDs from opentide new, done means validate strict passes, STAGING first, dry-run only, hands off credentials.
A real gotcha we hit while preparing this: setup skills also writes CLAUDE.md, and without --name and --org the header falls back to the folder name.`,
  // DividerSpec
  `Chapter two: spec first. Threat, then objective, then rule. The agent drafts each one; the ontology and taxonomy keep them aligned.`,
  // ObjectModel
  `Three objects, three questions. The threat: what are we defending against. The objective: what must we be able to see. The rule: how a platform sees it.
Click: the objective, then the rule. They link by UUID: the objective covers threats, the rule implements an objective through detection_model.
Make the agent earn each step. A rule with no objective is a query with no reason to exist.`,
  // PromptThreat
  `Prompt 04 turns intel into a threat object. Paste the advisory text or give the URL.
What to expect: it searches first so it does not duplicate a threat, scaffolds the file with opentide new, which brings a fresh UUID, today's date and your organisation, replaces each placeholder from the vocabularies, and validates until clean.
Your job is the mapping, not the syntax. Watch for techniques the advisory never mentions; ask the agent to quote the sentence behind each one.`,
  // PromptObjective
  `Prompt 05 is the most important prompt of the day: ask for the plan before the YAML.
The agent comes back with candidate signals, each with a methodology, entities and data needs. Here it proposes three; we keep two and log the web shell signal as a data gap because there is no web telemetry.
This is where your judgment matters most. The signals decide what gets built.`,
  // PromptRule
  `Prompt 06 writes the rule: Sentinel, rule::1.1, STAGING, detection_model pointing at the objective, techniques from the threat, a schedule.
Highlighted: the objective UUID that links the chain, and the STAGING status. It sits in the sentinel block, with enabled: true, because deploy reads the status of each platform block.
opentide validate parses the KQL offline, so a typo never reaches the tenant. Whether the query returns the right data in your workspace is a different question: opentide query shows rows, and opentide backtest counts the alerts it would have raised.`,
  // DividerLoop
  `Chapter three: close the loop. The agent is done when the engine says so, not when the YAML exists.`,
  // AgentLoop
  `The loop, walked in four clicks. The yellow band is the agent zone, where nothing deploys.
Click: from your prompt it searches, checks the chain and drafts YAML.
Click: it validates, and a failure sends it back to edit. This is the loop, and it may turn several times.
Click: once clean, it runs the strict gate, previews the deploy and opens a pull request.
Click: your gates. Review, STAGING from the pull request, merge, approval, and only then PRODUCTION.`,
  `In the loop, a person approves every step, and the work moves when they get to it. The checks take minutes; the waiting takes days.
Click: opentide today. Agents write the change. On each pull request, validation, lint, the live query check, the backtest and the staging deploy run without anyone. Only the merge waits for a person, and after it the production deploy runs and reads each rule back from the tenant. A team that wants a second stop can add reviewers to its production environment.
Click: above the loop, which is where we are going, end to end. It does not ship today. A person sets the limits, such as the alert budget and who may deploy where, and only the exceptions come up. Today, in the labs, you are at the merge: that is your one decision.`,
  // Failure
  `What failure looks like, captured from a real run with two typical agent mistakes.
One, at the bottom: a vocabulary value that sounds right but is not in the taxonomy. 'Data Breaches' is not an impact; the engine suggests 'Data Breach'. It suggests only close spellings: 'Data Leak' would get no suggestion, and the agent would have to read the vocabulary.
Two, at the top: a detection_model pointing at an objective that does not exist.`,
  // FixList
  `In JSON, each issue carries a code, the field path, the line and, where there is one, a fix with the exact edit, so the agent gets a fix list, not a vague error. The CLI and the MCP tool give the same fields.
"safe": false means the edit changes the word, so somebody should agree with it. Safe edits only respell the same word, such as 'Data breach', and opentide validate --fix applies those for you.
A good agent checks the fix, applies it, and restores the real UUID with search. It never invents an objective to make the reference resolve.`,
  // Coverage
  `Prompt 07: ask the catalogue, not the model. Coverage counts rules per technique; chaining explains why each one exists.
The calls on the right are what the agent makes: coverage, get_chaining with a depth of two so it reaches the threat, and graph for the objectives with no rule.
T1003 finds our rule through its sub-technique, T1003.001. T1059 comes back with no rule: a gap, answered from the repository.
The JSON at the bottom is the same coverage answer from the CLI, real output from the repo we just built, trimmed.`,
  // DryRun
  `Prompt 08: preview every deploy. STAGING is a status; it maps to the PREVIEW strategy, which is why the command says --strategy PREVIEW. --all reads every rule instead of only the ones in the last commit. With one rule in STAGING and no tenant yet, the dry run completes and tells you exactly what is missing: no tenant is configured, so a real deploy would stop. An empty repo only prints Skipped, because there is nothing to deploy.
Through MCP the agent previews one rule at a time with dry_run true.
Tenants and credentials are yours to add, as GitHub secrets, never in the repo or the chat. The connectors are compiled into the package, so there is nothing more to install: with credentials, validate query --live checks the catalogue queries against your workspace.`,
  // DividerShip
  `Chapter four: ship it. The agent's output is a pull request. CI runs every gate again, and humans promote.`,
  // PromptPR
  `Prompt 09: one chain, one pull request. Ask for a description a reviewer can act on: the intel, the chain with UUIDs, the signals you chose not to build, and the gate output.
The pre-commit hook validates the commit itself, so a broken object never reaches the branch.
The scaffold has to be on main first, pushed to a GitHub remote. That first push shows a red Validate job, because the pipeline runs validate --strict on a repository with no objects yet. The pull request with the chain is green.`,
  // CI
  `This is the workflow opentide setup wrote for GitHub. On a pull request: validate and lint strictly, check queries live and backtest the changed rules when a tenant is configured, generate, deploy what is in STAGING to the staging tenants, and write inflight preview shards for reviewers.
On merge to main: validate, generate, deploy with the RELEASE strategy, and publish the docs. Say this one slowly: promotion is on by default, so the merge itself turns a STAGING rule into a PRODUCTION rule. That is why the review and the protected environment matter. Pass --no-promotion to setup if merged rules should keep their status.
Not on the slide: --prune retires the rules whose file the merge deleted, and opentide setup ci github --drift adds a nightly run that compares the tenants with the repository.
The last two boxes of each lane run side by side after Generate.
Same engine and the same version pin as the laptop, with no agent in the loop.`,
  // CITrust
  `Credentials come from GitHub secrets, and a repo with no tenant stays green. Put production behind a protected environment so a human approves it.
One detail worth saying out loud: since 0.16.0, live query validation and the staging deploy read the tenant configuration from the default branch, not from the pull request. Before, a pull request could change which host received your platform credentials. A pipeline generated by an older version does not have this, so re-run opentide setup ci github with --yes once after upgrading.`,
  // RuleLifecycle
  `Zoom out from CI to the lifecycle a rule actually walks. Trace it with your hand: a signal leaves the backlog, gets a DESIGN, becomes a rule in DEVELOPMENT, then runs in STAGING against real data — that STAGING is exactly the deploy job you just saw. Stop at ACCEPTANCE and make the point of the slide — this is a hand-over gate, not a build step. The alert handling manager decides whether the rule is something their team can actually work at three in the morning: fidelity, severity, the response block. Ready means PRODUCTION; needs rework sends it back through IMPROVING. Then retirement, which is explicit: DISABLED, then REMOVED. No rule leaves silently.
The line under each step is who works on the merge request, and that part is organisation-specific — this is how the European Commission CSOC splits it between CATCH and CSIRC. Tell the room to swap the team names for their own; the shape holds. Tie it to deployment.toml: every box here is a status, and each status already maps to a deploy strategy.`,
  // Artefacts
  `The last job in that merge lane was Document, so here is what Document actually produces. Make the point first: nobody writes any of this by hand, which is why none of it can drift from what you run.
Four artefacts, all from the objects you validated in lab two. Markdown docs: a page per threat, objective and rule, with Mermaid coverage and chaining diagrams, backlinked both ways, in a GitHub, GitLab or Azure DevOps flavour. The explorer: the whole catalogue as a browsable graph plus a prebuilt search index, a static bundle with no backend to patch. It is opt-in: opentide generate does not write it, opentide generate explorer does. The ATT&CK layer, version 4.5, and read the legend out loud because it is the useful part — green is full coverage, red is a threat you have modelled with no rule behind it, so a real gap, and blue is a rule with no threat, which is a rule nobody can justify yet. Then MISP.`,
  // PromptArtefacts
  `On sharing, be precise about the thing people conflate: sharing is not deployment. A destination is a MISP instance, not a detection platform. Lead with preview, because it makes the same decision as push without sending a request or writing the ledger, so it is safe to hand to an agent and safe to run live in front of a room. And max_tlp is the control: it is a hard ceiling per destination, so a TLP:AMBER object cannot leave.
The destination is yours to add, before the prompt: without a [[misp]] block, preview stops with "No sharing target is configured". The URL can be a placeholder, because preview sends nothing. opentide new writes TLP:AMBER, so with a green ceiling the preview prints "Nothing to share, 3 skipped". Raise it to amber and the threat and the objective would be shared; the rule stays home until it is in production.
Prompt 10 is the stretch goal at the end of lab four. If the room is behind, show the slide and move on.`,
  // Guardrails
  `What the agent does, and what you keep. This list comes straight from the agentic setup guide.
Let the agent search, draft, fix what the validator flags, preview deploys and open the pull request.
Keep real deploys and promotion, credentials and tenants, the call that a query works, UUID conflicts, and which signals are worth building.
If you protect main, the pipeline's own write-backs need a way in: regenerate it with opentide setup ci github --app-token.`,
  // DividerPlay
  `Chapter five: your playbook. Prompts that work, what to expect, and the labs.`,
  // Cookbook
  `Six prompts to keep. Intel to detection, end to end, with a stop for your OK. Coverage gaps ranked by threat criticality. Porting a rule to Splunk, which we enabled in prompt 01. Fixing a red build without touching UUIDs. A review sweep using the rule::1.1 review dates. And calming a noisy rule with a backtest, which reads your tenant's data, so it needs credentials and your OK.`,
  // Patterns
  `Prompt like a spec, not a wish. Name the objects and the order, give the intel and check the mapping, ask for signals first, end with the gate, one chain per pull request.
And the don'ts: no rules without a threat, no vocabulary or UUIDs from memory, no done without the output, no real deploys, no credentials in the chat.`,
  // Labs
  `The same map as at the start, and now the labs begin. Leave it on screen while the room works, and jump back to a prompt when a pair asks for it: 01 is page 8, 02 is page 11, 03 is page 15, 04 to 06 are pages 18 to 20, 07 and 08 are pages 25 and 26, 09 is page 28, 10 is page 33.
Four labs, seventy-five minutes. Pair up: one person prompts, the other reviews, and you swap every lab.
Read the times above each lab out loud, because they are the only way the room stays together: set up at zero, the first chain at fifteen, break it at forty-five, ship it at fifty-five, and we debrief at one hour fifteen. Announce each switch yourself, and move pairs on even when they are not finished — a pair stuck in lab two will still get value from watching lab four.
The budget is deliberate: the first chain gets thirty minutes because it is the only lab where judgment is the work. Set up and break it are mechanical, so they get fifteen and ten.
Lab one: set up, done when strict validation passes, with --allow-empty while there are no objects, and the agent lists its tools. Lab two: the first chain, prompts four to six. Lab three: break a value and a reference on purpose and let the agent fix the build. validate --fix will not do it for them: neither edit is a safe one. Lab four: preview, then a pull request with a green Validate job, and prompt ten for the artefacts if the pair has time.`,
  // Resources
  `After the debrief. To take home: the same setup in five lines, then hand the keyboard to your agent. The tutorial, the agentic setup guide, the MCP tool reference and the skills catalogue are linked here. Scan for opentide.org.`,
  // End
  `Agents write the queries; the spec keeps them aligned. Threat first, plan before YAML, the gate before done, and a human before production.
Thank you.`,
];

export default [
  Opening,
  Bring,
  BringMore,
  Agenda,
  LabsPreview,
  Roles,
  // Set up
  DividerSetup,
  PromptSetup,
  SetupRuns,
  WhatYouGet,
  WireAgent,
  Tools,
  PrimeArchitect,
  PrimeTools,
  HouseRules,
  // Spec first
  DividerSpec,
  ObjectModel,
  PromptThreat,
  PromptObjective,
  PromptRule,
  // Close the loop
  DividerLoop,
  AgentLoop,
  MachineSpeed,
  Failure,
  FixList,
  Coverage,
  DryRun,
  // Ship it
  DividerShip,
  PromptPR,
  CI,
  CITrust,
  RuleLifecycle,
  Artefacts,
  PromptArtefacts,
  Guardrails,
  // Your playbook
  DividerPlay,
  Cookbook,
  Patterns,
  Labs,
  Resources,
  End,
] satisfies Page[];
