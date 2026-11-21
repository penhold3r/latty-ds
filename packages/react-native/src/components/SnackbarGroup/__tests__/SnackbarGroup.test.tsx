import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { SnackbarGroup } from '../SnackbarGroup';
import { createSnackbarGroupContainerStyle } from '../SnackbarGroup.styles';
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
});

describe('SnackbarGroup styles', () => {
  it('creates container at bottom with absolute positioning', () => {
    const style = createSnackbarGroupContainerStyle();
    expect(style.position).toBe('absolute');
    expect(style.bottom).toBe(0);
  });

  it('has horizontal padding', () => {
    const style = createSnackbarGroupContainerStyle();
    expect(style.paddingHorizontal).toBeGreaterThan(0);
  });

  it('has gap between snackbars', () => {
    const style = createSnackbarGroupContainerStyle();
    expect(style.gap).toBeGreaterThan(0);
  });
});
