import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Tooltip } from '../Tooltip';
import { createTooltipBubbleStyle, createTooltipTextStyle } from '../Tooltip.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown>) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Tooltip, props as never)));
}

describe('Tooltip', () => {
  it('renders children', () => {
    const html = render({ text: 'Info', children: createElement('View', null, 'Target') });
    expect(html).toContain('Target');
  });

  it('hides tooltip text when not visible', () => {
    const html = render({ text: 'Info', visible: false, children: 'Target' });
    expect(html).not.toContain('Info');
  });

  it('shows tooltip text when visible', () => {
    const html = render({ text: 'Info', visible: true, children: 'Target' });
    expect(html).toContain('Info');
  });

  it('renders tooltip bubble with text role', () => {
    const html = render({ text: 'Info', visible: true, children: 'Target' });
    expect(html).toContain('accessibilityRole="text"');
  });
});

describe('Tooltip styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it('uses inverse background for bubble', () => {
    const bubble = createTooltipBubbleStyle(theme);
    expect(bubble.backgroundColor).toBe(theme.semantic.bg.inverse);
  });

  it('uses inverse text color', () => {
    const text = createTooltipTextStyle(theme);
    expect(text.color).toBe(theme.semantic.text.inverse);
  });
});
