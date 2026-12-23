import type { DesignSystem, Page } from '@open-slide/core';
import { Arrow, Bar, Bars, Close, Code, Cover, Divider, M, Node, Prompt, Row, Rows, Slide, Stat, Status, Table, transition } from '../kit';

export { transition };

export const design: DesignSystem = {
  palette: { bg: '#ffffff', text: '#001489', accent: '#001489' },
  fonts: {
    display: "'Geist', system-ui, sans-serif",
    body: "'Geist', system-ui, sans-serif",
  },
  typeScale: { hero: 168, body: 32 },
  radius: 16,
};

const Opening: Page = () => (
  <Cover title={<>Catch the <span className="sun-t">threats</span></>} lead="The opentide theme: white pages, one blue, and yellow for the one thing to look at." meta="opentide.org" />
);

const Objects: Page = () => (
  <Slide title="Three objects answer three questions" source="opentide.org/docs/usage/concepts/object-model">
    <Rows>
      <Row head="Threat">What does the attacker do?</Row>
      <Row head="Objective">What should we be able to see?</Row>
      <Row head="Rule">How do we find it on this platform?</Row>
    </Rows>
  </Slide>
);

const Chapter: Page = () => <Divider title="A chapter is one statement" lead="Blue pages open a talk, open a chapter and close. The water runs under them." />;

const Figures: Page = () => (
  <Slide title="A number stands large, with its period" tag="Illustrative" source="themes/opentide.md" mainStyle={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 112 }}>
    <Bars>
      <Bar label="September" of={24} value="24" tone="d3" />
      <Bar label="October" of={51} value="51" tone="d2" />
      <Bar label="November" of={90} value="90" tone="hot" />
    </Bars>
    <Rows>
      <Stat value="90" label="in the busiest month" note="A value on or beside every mark" />
      <Stat value="1" label="yellow shape on a slide" note="The one thing to look at" />
    </Rows>
  </Slide>
);

const Rowed: Page = () => (
  <Slide title="Tables are rows with hairlines" source="opentide.org/docs/usage/concepts/platforms">
    <Table head={['Platform', 'Name in the command line', 'Status']} cols={['36%', '40%', 'auto']} pad={26} size={32}>
      <tr>
        <td>Microsoft Sentinel</td>
        <td>
          <M>sentinel</M>
        </td>
        <td>
          <Status tone="full">Passed</Status>
        </td>
      </tr>
      <tr>
        <td>Splunk Enterprise Security</td>
        <td>
          <M>splunk</M>
        </td>
        <td>
          <Status>Planned</Status>
        </td>
      </tr>
      <tr>
        <td>Elastic Security</td>
        <td>
          <M>elastic</M>
        </td>
        <td>
          <Status tone="fail">Failed</Status>
        </td>
      </tr>
    </Table>
  </Slide>
);

const Diagram: Page = () => (
  <Slide title="Red is a threat, yellow is where to look" source="themes/opentide.md">
    <Node x={0} y={120} w={432} h={280} kind="foe">
      Threat
      <small>What the attacker does</small>
    </Node>
    <Node x={648} y={120} w={432} h={280} kind="main">
      Objective
      <small>What we want to see</small>
    </Node>
    <Node x={1296} y={120} w={432} h={280} kind="now">
      Rule
      <small>How this platform finds it</small>
    </Node>
    <Arrow points={[[432, 260], [648, 260]]} />
    <Arrow points={[[1080, 260], [1296, 260]]} />
  </Slide>
);

const Asked: Page = () => (
  <Slide title="A prompt is what you type to an agent" source="opentide.org/docs/usage/workflows/agentic-setup">
    <Prompt title="Prompt" size={40}>
      Turn this advisory into a threat, an objective and a rule. Nothing is done until validation passes.
    </Prompt>
  </Slide>
);

const Commands: Page = () => (
  <Slide title="Code is black, with rich colours" source="opentide.org/docs/cli">
    <Code lang="shell" size={30} title="terminal" code={'pip install opentide\nopentide validate --strict'} />
  </Slide>
);

const End: Page = () => <Close title="Agents write the queries. The spec keeps them aligned." links={['opentide.org']} />;

export default [Opening, Chapter, Objects, Figures, Rowed, Diagram, Commands, Asked, End] satisfies Page[];
