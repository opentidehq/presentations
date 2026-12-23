import type { DesignSystem, Page } from '@open-slide/core';
import { Close, Code, Cover, Row, Rows, Slide, transition } from '../kit';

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

const Commands: Page = () => (
  <Slide title="Code is black, with rich colours" source="opentide.org/docs/cli">
    <Code lang="shell" size={30} title="terminal" code={'pip install opentide\nopentide validate --strict'} />
  </Slide>
);

const End: Page = () => <Close title="Agents write the queries. The spec keeps them aligned." links={['opentide.org']} />;

export default [Opening, Objects, Commands, End] satisfies Page[];
