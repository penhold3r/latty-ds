import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Alert } from '../Alert';
import { getAlertColors, getDefaultAlertIcon, createAlertContainerStyle } from '../Alert.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown> = {}) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Alert, props as never)));
}

describe('Alert', () => {
  it('renders without crashing', () => {
    const html = render({ children: 'Hello' });
    expect(html).toBeTruthy();
  });

  it('renders heading and body', () => {
    const html = render({ heading: 'Warning', children: 'Something happened' });
    expect(html).toContain('Warning');
    expect(html).toContain('Something happened');
  });

  it('renders close button when closable', () => {
    const html = render({ closable: true, children: 'Dismiss me' });
    expect(html).toContain('accessibilityLabel="Close"');
  });

  it('does not render close button by default', () => {
    const html = render({ children: 'No close' });
    expect(html).not.toContain('accessibilityLabel="Close"');
  });

  it('sets accessibility role to alert', () => {
    const html = render({ children: 'Alert' });
    expect(html).toContain('accessibilityRole="alert"');
  });
});

describe('Alert styles', () => {
  const themes = createTheme();
  const semantic = themes.light.semantic;

  it.each(['default', 'success', 'warning', 'error', 'info'] as const)(
    'returns a default icon for %s variant',
    (variant) => {
      const icon = getDefaultAlertIcon(variant);
      expect(icon).toBeTruthy();
    }
  );

  it.each(['filled', 'outlined', 'solid'] as const)('resolves colors for %s appearance', (appearance) => {
    const colors = getAlertColors('error', appearance, semantic);
    expect(colors.bg).toBeTruthy();
    expect(colors.text).toBeTruthy();
    expect(colors.icon).toBeTruthy();
  });

  it('uses different bg for filled vs outlined', () => {
    const filled = getAlertColors('error', 'filled', semantic);
    const outlined = getAlertColors('error', 'outlined', semantic);
    expect(filled.bg).not.toBe(outlined.bg);
  });

  it('applies border for outlined appearance', () => {
    const colors = getAlertColors('error', 'outlined', semantic);
    const theme = themes.light;
    const container = createAlertContainerStyle(colors, theme);
    expect(container.borderWidth).toBeTruthy();
    expect(container.borderColor).toBeTruthy();
  });
});
