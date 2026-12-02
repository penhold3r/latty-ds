import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Progress } from '../Progress';
import { getProgressHeight, getProgressColor, createProgressFillStyle } from '../Progress.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown> = {}) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Progress, props as never)));
}

describe('Progress', () => {
  it('renders without crashing', () => {
    const html = render({ value: 50 });
    expect(html).toBeTruthy();
  });

  it('sets accessibility role to progressbar', () => {
    const html = render({ value: 50 });
    expect(html).toContain('accessibilityRole="progressbar"');
  });

  it('renders accessible label', () => {
    const html = render({ value: 25, label: 'Loading' });
    expect(html).toContain('accessibilityLabel="Loading"');
  });
});

describe('Progress styles', () => {
  const themes = createTheme();
  const semantic = themes.light.semantic;

  it.each(['sm', 'md', 'lg'] as const)('returns height for %s', (size) => {
    expect(getProgressHeight(size)).toBeGreaterThan(0);
  });

  it.each(['primary', 'success', 'warning', 'error', 'neutral'] as const)(
    'resolves color for %s variant',
    (variant) => {
      const color = getProgressColor(variant, semantic);
      expect(color).toBeTruthy();
    }
  );

  it('clamps fill percentage to 0-100', () => {
    const fill150 = createProgressFillStyle(150, '#000', 'md');
    expect(fill150.width).toBe('100%');

    const fillNeg = createProgressFillStyle(-10, '#000', 'md');
    expect(fillNeg.width).toBe('0%');
  });

  it('uses correct percentage width', () => {
    const fill = createProgressFillStyle(60, '#000', 'md');
    expect(fill.width).toBe('60%');
  });
});
