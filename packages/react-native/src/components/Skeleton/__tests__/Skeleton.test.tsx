import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Skeleton } from '../Skeleton';
import { getSkeletonDefaults, createSkeletonStyle } from '../Skeleton.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown> = {}) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Skeleton, props as never)));
}

describe('Skeleton', () => {
  it('renders without crashing', () => {
    const html = render();
    expect(html).toBeTruthy();
  });

  it('renders a view element', () => {
    const html = render();
    expect(html).toContain('View');
    expect(html).toContain('accessibilityRole="none"');
  });
});

describe('Skeleton styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it.each(['text', 'circle', 'rect'] as const)('returns defaults for %s shape', (shape) => {
    const defaults = getSkeletonDefaults(shape);
    expect(defaults.width).toBeGreaterThan(0);
    expect(defaults.height).toBeGreaterThan(0);
  });

  it('applies circular border radius for circle shape', () => {
    const style = createSkeletonStyle('circle', 40, 40, theme);
    expect(style.borderRadius).toBe(20);
  });

  it('applies small border radius for text shape', () => {
    const style = createSkeletonStyle('text', undefined, undefined, theme);
    expect(style.borderRadius).toBe(4);
  });

  it('uses theme border radius for rect shape', () => {
    const style = createSkeletonStyle('rect', undefined, undefined, theme);
    expect(style.borderRadius).toBe(theme.border.radius);
  });

  it('uses overlay background color', () => {
    const style = createSkeletonStyle('rect', undefined, undefined, theme);
    expect(style.backgroundColor).toBe(theme.semantic.bg.overlay);
  });
});
