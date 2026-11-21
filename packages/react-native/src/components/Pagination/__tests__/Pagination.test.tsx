import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Pagination } from '../Pagination';
import { getPaginationSizeValues, createPaginationButtonStyle, createPaginationTextStyle } from '../Pagination.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown>) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Pagination, props as never)));
}

describe('Pagination', () => {
  it('renders page numbers', () => {
    const html = render({ page: 1, totalPages: 5 });
    expect(html).toContain('>1<');
    expect(html).toContain('>5<');
  });

  it('renders prev and next buttons', () => {
    const html = render({ page: 2, totalPages: 5 });
    expect(html).toContain('accessibilityLabel="Previous page"');
    expect(html).toContain('accessibilityLabel="Next page"');
  });

  it('renders page button labels', () => {
    const html = render({ page: 3, totalPages: 5 });
    expect(html).toContain('accessibilityLabel="Page 3"');
  });

  it('renders ellipsis for many pages', () => {
    const html = render({ page: 5, totalPages: 20 });
    expect(html).toContain('...');
  });
});

describe('Pagination styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it.each(['sm', 'md', 'lg'] as const)('returns size values for %s', (size) => {
    const values = getPaginationSizeValues(size);
    expect(values.buttonSize).toBeGreaterThan(0);
    expect(values.fontSize).toBeGreaterThan(0);
  });

  it('applies primary background for active button', () => {
    const active = createPaginationButtonStyle('md', true, false, theme);
    expect(active.backgroundColor).toBe(theme.semantic.interactive.primaryBg);
  });

  it('applies transparent background for inactive button', () => {
    const inactive = createPaginationButtonStyle('md', false, false, theme);
    expect(inactive.backgroundColor).toBe('transparent');
  });

  it('applies onPrimary text color for active page', () => {
    const active = createPaginationTextStyle('md', true, theme);
    expect(active.color).toBe(theme.semantic.text.onPrimary);
  });

  it('applies default text color for inactive page', () => {
    const inactive = createPaginationTextStyle('md', false, theme);
    expect(inactive.color).toBe(theme.semantic.text.default);
  });
});
