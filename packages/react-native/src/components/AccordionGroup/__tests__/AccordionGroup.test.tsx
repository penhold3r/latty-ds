import { createElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { AccordionGroup, useAccordionGroup } from '../AccordionGroup';

function ChildProbe({ id }: { id: string }) {
  const ctx = useAccordionGroup();
  const isOpen = ctx?.value.includes(id) ?? false;
  return createElement('span', { 'data-open': String(isOpen) }, id);
}

function render(props: Record<string, unknown>, children: ReactNode) {
  return renderToStaticMarkup(
    createElement(LattyProvider, null, createElement(AccordionGroup, props as never, children))
  );
}

describe('AccordionGroup', () => {
  it('renders children', () => {
    const html = render({ value: [], onValueChange: () => {} }, createElement(ChildProbe, { id: 'a' }));
    expect(html).toContain('a');
  });

  it('provides open state via context', () => {
    const html = render({ value: ['b'], onValueChange: () => {} }, [
      createElement(ChildProbe, { key: 'a', id: 'a' }),
      createElement(ChildProbe, { key: 'b', id: 'b' })
    ]);
    expect(html).toContain('data-open="false"');
    expect(html).toContain('data-open="true"');
  });

  it('passes value array to context', () => {
    const html = render({ value: ['a', 'b'], onValueChange: () => {}, multiple: true }, [
      createElement(ChildProbe, { key: 'a', id: 'a' }),
      createElement(ChildProbe, { key: 'b', id: 'b' })
    ]);
    const matches = html.match(/data-open="true"/g);
    expect(matches).toHaveLength(2);
  });
});
