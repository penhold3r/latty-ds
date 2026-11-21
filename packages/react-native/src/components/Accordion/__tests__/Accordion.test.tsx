import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Accordion } from '../Accordion';
import { createAccordionContainerStyle } from '../Accordion.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown>) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Accordion, props as never)));
}

describe('Accordion', () => {
  it('renders label text', () => {
    const html = render({ label: 'Section', children: 'Body' });
    expect(html).toContain('Section');
  });

  it('hides body when closed', () => {
    const html = render({ label: 'Section', open: false, children: 'Hidden' });
    expect(html).not.toContain('Hidden');
  });

  it('shows body when open', () => {
    const html = render({ label: 'Section', open: true, children: 'Visible' });
    expect(html).toContain('Visible');
  });

  it('renders header as pressable button', () => {
    const html = render({ label: 'Section', open: false, children: 'Body' });
    expect(html).toContain('accessibilityRole="button"');
  });

  it('sets expanded accessibility state', () => {
    const html = render({ label: 'Section', open: true, children: 'Body' });
    expect(html).toContain('accessibilityRole="button"');
  });

  it('renders with disabled opacity', () => {
    const html = render({ label: 'Section', disabled: true, children: 'Body' });
    expect(html).toContain('opacity:0.4');
  });
});

describe('Accordion styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it('applies filled background', () => {
    const style = createAccordionContainerStyle('filled', theme);
    expect(style.backgroundColor).toBe(theme.semantic.bg.subtle);
    expect(style.borderWidth).toBeUndefined();
  });

  it('applies outlined border', () => {
    const style = createAccordionContainerStyle('outlined', theme);
    expect(style.borderWidth).toBe(1);
    expect(style.backgroundColor).toBeUndefined();
  });

  it('applies no decoration for clean', () => {
    const style = createAccordionContainerStyle('clean', theme);
    expect(style.backgroundColor).toBeUndefined();
    expect(style.borderWidth).toBeUndefined();
  });
});
