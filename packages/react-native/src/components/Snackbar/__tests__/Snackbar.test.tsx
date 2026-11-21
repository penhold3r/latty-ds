import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Snackbar } from '../Snackbar';
import { getSnackbarColors, createSnackbarContainerStyle } from '../Snackbar.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown>) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Snackbar, props as never)));
}

describe('Snackbar', () => {
  it('renders message when visible', () => {
    const html = render({ message: 'Item saved', visible: true });
    expect(html).toContain('Item saved');
  });

  it('returns null when not visible', () => {
    const html = render({ message: 'Hidden', visible: false });
    expect(html).toBe('');
  });

  it('renders action button when actionLabel is provided', () => {
    const html = render({ message: 'Deleted', actionLabel: 'Undo' });
    expect(html).toContain('Undo');
  });

  it('renders close button when closable', () => {
    const html = render({ message: 'Info', closable: true });
    expect(html).toContain('accessibilityLabel="Dismiss"');
  });

  it('hides close button when closable is false', () => {
    const html = render({ message: 'Info', closable: false });
    expect(html).not.toContain('accessibilityLabel="Dismiss"');
  });

  it('sets accessibility role to alert', () => {
    const html = render({ message: 'Alert' });
    expect(html).toContain('accessibilityRole="alert"');
  });
});

describe('Snackbar styles', () => {
  const themes = createTheme();
  const semantic = themes.light.semantic;

  it.each(['default', 'success', 'warning', 'error', 'info'] as const)('resolves colors for %s variant', (variant) => {
    const colors = getSnackbarColors(variant, semantic);
    expect(colors.bg).toBeTruthy();
    expect(colors.text).toBeTruthy();
  });

  it('uses inverse colors for default variant', () => {
    const colors = getSnackbarColors('default', semantic);
    expect(colors.bg).toBe(semantic.bg.inverse);
    expect(colors.text).toBe(semantic.text.inverse);
  });

  it('applies elevation shadow', () => {
    const colors = getSnackbarColors('default', semantic);
    const container = createSnackbarContainerStyle(colors, themes.light);
    expect(container.elevation).toBe(6);
    expect(container.shadowColor).toBeTruthy();
  });
});
