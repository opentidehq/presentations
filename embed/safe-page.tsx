// Stands in for open-slide's error card, which brings the editor with it. A page that throws leaves
// its place empty, and the rest of the deck goes on.
import type { Page } from '@open-slide/core';
import { Component, type ReactNode } from 'react';

type Props = { page: Page; children: ReactNode };
type State = { page: Page; failed: boolean };

class Guard extends Component<Props, State> {
  state: State = { page: this.props.page, failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  static getDerivedStateFromProps({ page }: Props, state: State) {
    return page === state.page ? null : { page, failed: false };
  }
  componentDidCatch(error: unknown) {
    console.error('A page of this presentation could not be shown.', error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export const SafePage = ({ page: Shown }: { page: Page }) => (
  <Guard page={Shown}>
    <Shown />
  </Guard>
);
