import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { SnackbarGroup } from '../SnackbarGroup';
import { createSnackbarGroupContainerStyle } from '../SnackbarGroup.styles';
import { createTheme } from '../../../tokens/theme';
import type { SnackbarEntry } from '../SnackbarGroup.types';

const entries: SnackbarEntry[] = [
  { key: '1', message: 'First notification' },
  { key: '2', message: 'Second notification' },
  { key: '3', message: 'Third notification' }
];

function render(props: Record<string, unknown>) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(SnackbarGroup, props as never)));
}

describe('SnackbarGroup', () => {
  it('renders visible snackbars up to maxVisible', () => {
    const html = render({ entries, onDismiss: () => {}, maxVisible: 2 });
    expect(html).toContain('First notification');
    expect(html).toContain('Second notification');
    expect(html).not.toContain('Third notification');
  });

  it('defaults to showing 1 snackbar', () => {
    const html = render({ entries, onDismiss: () => {} });
    expect(html).toContain('First notification');
    expect(html).not.toContain('Second notification');
  });

  it('renders nothing when no entries', () => {
    const html = render({ entries: [], onDismiss: () => {} });
    expect(html).toBe('');
  });

  it('renders snackbar with variant', () => {
    const variantEntries = [{ key: 'e', message: 'Error!', variant: 'error' }];
    const html = render({ entries: variantEntries, onDismiss: () => {} });
    expect(html).toContain('Error!');
  });

  it('renders snackbar with action label', () => {
    const actionEntries = [{ key: 'a', message: 'Msg', actionLabel: 'Undo' }];
    const html = render({ entries: actionEntries, onDismiss: () => {} });
    expect(html).toContain('Undo');
  });

  it('passes closable to snackbar', () => {
    const closableEntries = [{ key: 'c', message: 'No close', closable: false }];
    const html = render({ entries: closableEntries, onDismiss: () => {} });
    expect(html).not.toContain('accessibilityLabel="Dismiss"');
  });

  it('auto-resolves variant icons in entries', () => {
    const iconEntries = [{ key: 's', message: 'Saved', variant: 'success' }];
    const html = render({ entries: iconEntries, onDismiss: () => {} });
    const svgCount = (html.match(/<svg/g) || []).length;
    expect(svgCount).toBe(2);
  });
});

describe('SnackbarGroup styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it('positions container as absolute overlay at bottom', () => {
    const style = createSnackbarGroupContainerStyle(theme);
    expect(style.position).toBe('absolute');
    expect(style.bottom).toBe(0);
    expect(style.left).toBe(0);
    expect(style.right).toBe(0);
  });

  it('uses theme tokens for padding', () => {
    const style = createSnackbarGroupContainerStyle(theme);
    expect(style.paddingHorizontal).toBe(theme.spacing['4']);
    expect(style.paddingBottom).toBe(theme.spacing['6']);
  });

  it('uses theme spacing-2 for gap', () => {
    const style = createSnackbarGroupContainerStyle(theme);
    expect(style.gap).toBe(theme.spacing['2']);
  });

  it('centers items horizontally', () => {
    const style = createSnackbarGroupContainerStyle(theme);
    expect(style.alignItems).toBe('center');
  });
});
