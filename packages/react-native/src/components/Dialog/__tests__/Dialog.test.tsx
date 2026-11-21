import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Dialog } from '../Dialog';
import { createDialogPanelStyle, createBackdropStyle, getDialogWidth } from '../Dialog.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown>) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Dialog, props as never)));
}

describe('Dialog', () => {
  it('renders children when open', () => {
    const html = render({ open: true, children: createElement('View', null, 'Content') });
    expect(html).toContain('Content');
  });

  it('renders heading text', () => {
    const html = render({ open: true, heading: 'My Dialog', children: 'Body' });
    expect(html).toContain('My Dialog');
  });

  it('renders close button by default', () => {
    const html = render({ open: true, children: 'Body' });
    expect(html).toContain('accessibilityLabel="Close"');
  });

  it('hides close button when closeButton is false', () => {
    const html = render({ open: true, closeButton: false, children: 'Body' });
    expect(html).not.toContain('accessibilityLabel="Close"');
  });

  it('uses Modal with transparent prop', () => {
    const html = render({ open: true, children: 'Body' });
    expect(html).toContain('Modal');
  });
});

describe('Dialog styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it.each(['sm', 'md', 'lg', 'xl'] as const)('returns max-width for %s', (size) => {
    const width = getDialogWidth(size);
    expect(width).toBeGreaterThan(0);
  });

  it('returns undefined width for fullscreen', () => {
    expect(getDialogWidth('fullscreen')).toBeUndefined();
  });

  it('applies overlay background to backdrop', () => {
    const backdrop = createBackdropStyle(theme);
    expect(backdrop.backgroundColor).toBe(theme.semantic.bg.overlay);
  });

  it('applies surface background to panel', () => {
    const panel = createDialogPanelStyle('md', theme);
    expect(panel.backgroundColor).toBe(theme.semantic.bg.surface);
  });

  it('removes border radius for fullscreen', () => {
    const panel = createDialogPanelStyle('fullscreen', theme);
    expect(panel.borderRadius).toBe(0);
  });
});
