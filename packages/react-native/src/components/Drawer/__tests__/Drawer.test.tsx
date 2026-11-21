import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Drawer } from '../Drawer';
import { createDrawerPanelStyle, createDrawerOverlayStyle } from '../Drawer.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown>) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Drawer, props as never)));
}

describe('Drawer', () => {
  it('renders children when open', () => {
    const html = render({ open: true, children: createElement('View', null, 'Content') });
    expect(html).toContain('Content');
  });

  it('renders label text', () => {
    const html = render({ open: true, label: 'Navigation', children: 'Body' });
    expect(html).toContain('Navigation');
  });

  it('renders close button by default', () => {
    const html = render({ open: true, children: 'Body' });
    expect(html).toContain('accessibilityLabel="Close"');
  });

  it('hides close button when closeButton is false', () => {
    const html = render({ open: true, closeButton: false, children: 'Body' });
    expect(html).not.toContain('accessibilityLabel="Close"');
  });

  it('renders with Modal', () => {
    const html = render({ open: true, children: 'Body' });
    expect(html).toContain('Modal');
  });
});

describe('Drawer styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it('positions panel on left for start anchor', () => {
    const style = createDrawerPanelStyle('start', 300, theme);
    expect(style.left).toBe(0);
    expect(style.right).toBeUndefined();
  });

  it('positions panel on right for end anchor', () => {
    const style = createDrawerPanelStyle('end', 300, theme);
    expect(style.right).toBe(0);
    expect(style.left).toBeUndefined();
  });

  it('applies custom width', () => {
    const style = createDrawerPanelStyle('start', 250, theme);
    expect(style.width).toBe(250);
  });

  it('applies surface background to panel', () => {
    const style = createDrawerPanelStyle('start', 300, theme);
    expect(style.backgroundColor).toBe(theme.semantic.bg.surface);
  });

  it('applies overlay background', () => {
    const style = createDrawerOverlayStyle(theme);
    expect(style.backgroundColor).toBe(theme.semantic.bg.overlay);
  });
});
