import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Snackbar } from '../Snackbar';
import {
  getSnackbarColors,
  createSnackbarContainerStyle,
  createSnackbarMessageStyle,
  createSnackbarActionStyle,
  createSnackbarCloseStyle
} from '../Snackbar.styles';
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

  it('auto-resolves icon for status variants', () => {
    const defaultHtml = render({ message: 'Plain' });
    const defaultSvgs = (defaultHtml.match(/<svg/g) || []).length;
    expect(defaultSvgs).toBe(1);

    const successHtml = render({ message: 'Done', variant: 'success' });
    const successSvgs = (successHtml.match(/<svg/g) || []).length;
    expect(successSvgs).toBe(2);
  });

  it.each(['success', 'warning', 'error', 'info'] as const)('renders variant icon SVG for %s', (variant) => {
    const html = render({ message: 'Msg', variant });
    const svgCount = (html.match(/<svg/g) || []).length;
    expect(svgCount).toBe(2);
  });

  it('shows no variant icon for default', () => {
    const html = render({ message: 'Plain' });
    const svgCount = (html.match(/<svg/g) || []).length;
    expect(svgCount).toBe(1);
  });

  it('suppresses icon when icon is "none"', () => {
    const html = render({ message: 'No icon', variant: 'success', icon: 'none' });
    const svgCount = (html.match(/<svg/g) || []).length;
    expect(svgCount).toBe(1);
  });
});

describe('Snackbar styles', () => {
  const themes = createTheme();
  const theme = themes.light;
  const semantic = theme.semantic;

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
    const container = createSnackbarContainerStyle(colors, theme);
    expect(container.elevation).toBe(5);
    expect(container.shadowColor).toBeTruthy();
  });

  it('uses vertical spacing-3 and horizontal spacing-4 for padding', () => {
    const colors = getSnackbarColors('default', semantic);
    const container = createSnackbarContainerStyle(colors, theme);
    expect(container.paddingVertical).toBe(theme.spacing['3']);
    expect(container.paddingHorizontal).toBe(theme.spacing['4']);
  });

  it('uses spacing-2 for gap', () => {
    const colors = getSnackbarColors('default', semantic);
    const container = createSnackbarContainerStyle(colors, theme);
    expect(container.gap).toBe(theme.spacing['2']);
  });

  it('action button is uppercase with 13px font', () => {
    const colors = getSnackbarColors('default', semantic);
    const action = createSnackbarActionStyle(colors, theme);
    expect(action.fontSize).toBe(13);
    expect(action.textTransform).toBe('uppercase');
    expect(action.letterSpacing).toBeGreaterThan(0);
  });

  it('close button has reduced opacity', () => {
    const close = createSnackbarCloseStyle();
    expect(close.opacity).toBe(0.7);
    expect(close.minWidth).toBe(24);
    expect(close.minHeight).toBe(24);
  });

  it('message has flex 1', () => {
    const colors = getSnackbarColors('default', semantic);
    const message = createSnackbarMessageStyle(colors, theme);
    expect(message.flex).toBe(1);
  });
});
