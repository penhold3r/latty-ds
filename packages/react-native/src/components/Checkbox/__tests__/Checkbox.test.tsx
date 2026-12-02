import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Checkbox } from '../Checkbox';
import { getCheckboxColors, createBoxStyle, getCheckboxSizeValues } from '../Checkbox.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown> = {}) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Checkbox, props as never)));
}

describe('Checkbox', () => {
  it('renders without crashing', () => {
    const html = render();
    expect(html).toBeTruthy();
  });

  it('renders with a label', () => {
    const html = render({ label: 'Accept terms' });
    expect(html).toContain('Accept terms');
  });

  it('renders check mark when checked', () => {
    const checked = render({ checked: true });
    const unchecked = render({ checked: false });
    expect(checked).toContain('svg');
    expect(unchecked).not.toContain('svg');
  });

  it('renders indeterminate mark when indeterminate', () => {
    const html = render({ indeterminate: true });
    expect(html).toContain('svg');
  });

  it('sets accessibility role to checkbox', () => {
    const html = render();
    expect(html).toContain('accessibilityRole="checkbox"');
  });
});

describe('Checkbox styles', () => {
  const themes = createTheme();
  const semantic = themes.light.semantic;

  it.each(['primary', 'secondary', 'success', 'error', 'info'] as const)(
    'resolves colors for %s variant',
    (variant) => {
      const colors = getCheckboxColors(variant, semantic);
      expect(colors.bg).toBeTruthy();
      expect(colors.check).toBeTruthy();
      expect(colors.borderUnchecked).toBeTruthy();
    }
  );

  it.each(['sm', 'md', 'lg'] as const)('returns size values for %s', (size) => {
    const values = getCheckboxSizeValues(size);
    expect(values.box).toBeGreaterThan(0);
    expect(values.fontSize).toBeGreaterThan(0);
  });

  it('creates different box styles for checked vs unchecked', () => {
    const colors = getCheckboxColors('primary', semantic);
    const theme = themes.light;
    const checked = createBoxStyle(colors, 'md', true, false, theme);
    const unchecked = createBoxStyle(colors, 'md', false, false, theme);
    expect(checked.backgroundColor).not.toBe(unchecked.backgroundColor);
    expect(checked.borderColor).toBe(colors.bg);
    expect(unchecked.borderColor).toBe(colors.borderUnchecked);
  });

  it('applies reduced opacity when disabled', () => {
    const colors = getCheckboxColors('primary', semantic);
    const theme = themes.light;
    const disabled = createBoxStyle(colors, 'md', false, true, theme);
    expect(disabled.opacity).toBe(0.6);
  });
});
