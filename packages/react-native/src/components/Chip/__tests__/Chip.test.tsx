import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Chip } from '../Chip';
import { getChipColors, getChipSizeValues, createChipContainerStyle } from '../Chip.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown> = {}) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Chip, props as never)));
}

describe('Chip', () => {
  it('renders without crashing', () => {
    const html = render({ children: 'Tag' });
    expect(html).toBeTruthy();
  });

  it('renders label text', () => {
    const html = render({ children: 'React Native' });
    expect(html).toContain('React Native');
  });

  it('renders delete button when deletable', () => {
    const html = render({ deletable: true, children: 'Remove me' });
    expect(html).toContain('accessibilityLabel="Remove"');
  });

  it('does not render delete button by default', () => {
    const html = render({ children: 'Plain' });
    expect(html).not.toContain('accessibilityLabel="Remove"');
  });
});

describe('Chip styles', () => {
  const themes = createTheme();
  const semantic = themes.light.semantic;

  it.each(['primary', 'secondary', 'neutral', 'success', 'warning', 'error', 'info'] as const)(
    'resolves colors for %s variant',
    (variant) => {
      const colors = getChipColors(variant, 'filled', semantic);
      expect(colors.bg).toBeTruthy();
      expect(colors.text).toBeTruthy();
    }
  );

  it.each(['sm', 'md', 'lg'] as const)('returns size values for %s', (size) => {
    const values = getChipSizeValues(size);
    expect(values.height).toBeGreaterThan(0);
    expect(values.fontSize).toBeGreaterThan(0);
  });

  it('uses different bg for filled vs outlined', () => {
    const filled = getChipColors('primary', 'filled', semantic);
    const outlined = getChipColors('primary', 'outlined', semantic);
    expect(filled.bg).not.toBe(outlined.bg);
  });

  it('creates pill-shaped container', () => {
    const colors = getChipColors('primary', 'filled', semantic);
    const theme = themes.light;
    const container = createChipContainerStyle(colors, 'md', false, theme);
    expect(container.borderRadius).toBe(16);
  });

  it('applies reduced opacity when disabled', () => {
    const colors = getChipColors('primary', 'filled', semantic);
    const theme = themes.light;
    const container = createChipContainerStyle(colors, 'md', true, theme);
    expect(container.opacity).toBe(0.4);
  });
});
