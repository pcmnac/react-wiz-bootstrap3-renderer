import { describe, expect, it, vi } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Wizard from 'react-wiz';
import renderer, { createRenderer } from '../src';

const Step = () => <p>step body</p>;
const steps = [
  { title: 'One', component: Step },
  { title: 'Two', component: Step },
];

const html = (options) =>
  renderToStaticMarkup(
    <Wizard
      renderer={createRenderer(options)}
      steps={steps}
      onFinish={() => {}}
    />,
  );

describe('renderer shape', () => {
  it('exposes the functions react-wiz expects, as default export and via createRenderer', () => {
    for (const r of [renderer, createRenderer()]) {
      expect(Object.keys(r).sort()).toEqual([
        'nav',
        'step',
        'stepsContainer',
        'tab',
        'tabsContainer',
        'wiz',
      ]);
    }
  });
});

describe('rendered by a real Wizard', () => {
  it('draws Bootstrap 3 markup: grid, nav pills, numbered tabs, buttons', () => {
    const out = html();

    expect(out).toContain('class="container"');
    expect(out).toContain('nav-wizard');
    expect(out).toContain('nav-pills');
    expect(out).toContain('nav-justified');
    expect(out).toContain('>One<');
    expect(out).toContain('>Two<');
    expect(out).toContain('badge');
    expect(out).toContain('step body');
  });

  it('uses the default English labels and lets options override them', () => {
    expect(html()).toContain('Next');
    const out = html({
      labels: { prev: 'Voltar', next: 'Avançar', finish: 'Fim' },
    });
    expect(out).toContain('Avançar');
    expect(out).not.toContain('>Next<');
  });

  it('honours bsTabStyle, justified and hideNumbers', () => {
    const out = renderToStaticMarkup(
      <Wizard
        renderer={createRenderer({ bsTabStyle: 'tabs', justified: false })}
        steps={steps}
        hideNumbers
        onFinish={() => {}}
      />,
    );

    expect(out).toContain('nav-tabs');
    expect(out).not.toContain('nav-justified');
    expect(out).not.toContain('badge');
  });

  it('disables "next" on an invalid step only when disableOnInvalid is set', () => {
    const invalid = [{ title: 'One', component: Step, valid: false }, steps[1]];
    const render = (options) =>
      renderToStaticMarkup(
        <Wizard
          renderer={createRenderer(options)}
          steps={invalid}
          onFinish={() => {}}
        />,
      );

    expect(render()).toMatch(/<button[^>]*disabled=""[^>]*>Next/);
    expect(render({ disableOnInvalid: false })).not.toMatch(
      /<button[^>]*disabled=""[^>]*>Next/,
    );
  });
});

describe('nav buttons', () => {
  it('wire the prev/next/finish callbacks to clicks', () => {
    const [prev, next, finish] = [vi.fn(), vi.fn(), vi.fn()];
    const element = renderer.nav(false, false, true, prev, next, finish);
    const buttons = [];
    const walk = (node) => {
      if (!node || typeof node !== 'object') return;
      if (node.props && node.props.onClick) buttons.push(node.props.onClick);
      React.Children.forEach(node.props && node.props.children, walk);
    };
    walk(element);

    buttons.forEach((fn) => fn());
    expect([prev, next, finish].map((f) => f.mock.calls.length)).toEqual([
      1, 1, 1,
    ]);
  });
});
