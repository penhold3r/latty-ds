import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Link } from '../Link';
import { getLinkSizeValues, createLinkTextStyle, createLinkContainerStyle } from '../Link.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown>) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Link, props as never)));
}

describe('Link', () => {
  it('renders children text', () => {
    const html = render({ children: 'Visit site' });
    expect(html).toContain('Visit site');
  });

  it('has link accessibility role', () => {
    const html = render({ children: 'Tap me' });
    expect(html).toContain('accessibilityRole="link"');
  });

  it('accepts external prop without error', () => {
    const html = render({ children: 'Docs', external: true });
    expect(html).toContain('Docs');
  });

  it('renders disabled state', () => {
    const html = render({ children: 'Disabled', disabled: true });
    expect(html).toContain('disabled');
  });
});

describe('Link styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it.each(['sm', 'md', 'lg'] as const)('returns size values for %s', (size) => {
    const values = getLinkSizeValues(size);
    expect(values.fontSize).toBeGreaterThan(0);
    expect(values.iconSize).toBeGreaterThan(0);
  });

  it('applies underline when always', () => {
    const style = createLinkTextStyle('md', 'always', false, theme);
    expect(style.textDecorationLine).toBe('underline');
  });

  it('removes underline when none', () => {
    const style = createLinkTextStyle('md', 'none', false, theme);
    expect(style.textDecorationLine).toBe('none');
  });

  it('uses primary color when enabled', () => {
    const style = createLinkTextStyle('md', 'always', false, theme);
    expect(style.color).toBe(theme.semantic.interactive.primaryBg);
  });

  it('uses muted color when disabled', () => {
    const style = createLinkTextStyle('md', 'always', true, theme);
    expect(style.color).toBe(theme.semantic.text.muted);
  });

  it('reduces opacity when disabled', () => {
    const style = createLinkTextStyle('md', 'always', true, theme);
    expect(style.opacity).toBe(theme.state.disabledOpacity);
  });

  it('creates container with row direction', () => {
    const style = createLinkContainerStyle();
    expect(style.flexDirection).toBe('row');
  });
});
