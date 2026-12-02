import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { AppBar } from '../AppBar';
import {
  getAppBarColors,
  getAppBarSizeValues,
  createAppBarContainerStyle,
  createAppBarTitleStyle
} from '../AppBar.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown> = {}) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(AppBar, props as never)));
}

describe('AppBar', () => {
  it('renders title text', () => {
    const html = render({ title: 'My App' });
    expect(html).toContain('My App');
  });

  it('sets accessibility role to header', () => {
    const html = render({ title: 'App' });
    expect(html).toContain('accessibilityRole="header"');
  });

  it('renders leading content', () => {
    const html = render({ title: 'App', leading: createElement('View', null, 'Back') });
    expect(html).toContain('Back');
  });

  it('renders trailing content', () => {
    const html = render({ title: 'App', trailing: createElement('View', null, 'Menu') });
    expect(html).toContain('Menu');
  });

  it('renders without title', () => {
    const html = render({ leading: createElement('View', null, 'Logo') });
    expect(html).toContain('Logo');
  });
});

describe('AppBar styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it.each(['sm', 'md', 'lg'] as const)('returns size values for %s', (size) => {
    const values = getAppBarSizeValues(size);
    expect(values.height).toBeGreaterThan(0);
    expect(values.fontSize).toBeGreaterThan(0);
  });

  it('uses primary background by default', () => {
    const colors = getAppBarColors('primary', theme);
    expect(colors.bg).toBe(theme.semantic.interactive.primaryBg);
    expect(colors.text).toBe(theme.semantic.text.onPrimary);
  });

  it('uses surface background', () => {
    const colors = getAppBarColors('surface', theme);
    expect(colors.bg).toBe(theme.semantic.bg.surface);
    expect(colors.text).toBe(theme.semantic.text.default);
  });

  it('uses transparent background', () => {
    const colors = getAppBarColors('transparent', theme);
    expect(colors.bg).toBe('transparent');
  });

  it('applies border when bordered and surface', () => {
    const colors = getAppBarColors('surface', theme);
    const style = createAppBarContainerStyle('md', colors, true, false, 0, theme);
    expect(style.borderBottomWidth).toBe(1);
  });

  it('skips border for primary background', () => {
    const colors = getAppBarColors('primary', theme);
    const style = createAppBarContainerStyle('md', colors, true, false, 0, theme);
    expect(style.borderBottomWidth).toBeUndefined();
  });

  it('applies elevation when elevated', () => {
    const colors = getAppBarColors('surface', theme);
    const style = createAppBarContainerStyle('md', colors, false, true, 0, theme);
    expect(style.elevation).toBe(3);
  });

  it('centers title text when centerTitle', () => {
    const colors = getAppBarColors('primary', theme);
    const centered = createAppBarTitleStyle('md', colors, true, theme);
    const left = createAppBarTitleStyle('md', colors, false, theme);
    expect(centered.textAlign).toBe('center');
    expect(left.textAlign).toBe('left');
  });
});
