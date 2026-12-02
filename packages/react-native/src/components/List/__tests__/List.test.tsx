import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { List, ListItem, ListDivider } from '../List';
import { getListSizeValues, createListItemRowStyle, createListDividerStyle } from '../List.styles';
import { createTheme } from '../../../tokens/theme';

function render(element: React.ReactElement) {
  return renderToStaticMarkup(createElement(LattyProvider, null, element));
}

describe('List', () => {
  it('renders without crashing', () => {
    const html = render(createElement(List, null, createElement(ListItem, null, 'Item 1')));
    expect(html).toBeTruthy();
  });

  it('renders items with text', () => {
    const html = render(
      createElement(List, null, createElement(ListItem, null, 'First'), createElement(ListItem, null, 'Second'))
    );
    expect(html).toContain('First');
    expect(html).toContain('Second');
  });

  it('sets accessibility role to list', () => {
    const html = render(createElement(List, null, createElement(ListItem, null, 'Item')));
    expect(html).toContain('accessibilityRole="list"');
  });
});

describe('ListItem', () => {
  it('renders as button when clickable', () => {
    const html = render(createElement(List, null, createElement(ListItem, { clickable: true }, 'Click me')));
    expect(html).toContain('accessibilityRole="button"');
  });

  it('renders as view when not clickable', () => {
    const html = render(createElement(List, null, createElement(ListItem, null, 'Static')));
    expect(html).not.toContain('accessibilityRole="button"');
  });
});

describe('ListDivider', () => {
  it('renders a divider line', () => {
    const html = render(createElement(ListDivider));
    expect(html).toContain('height:1px');
  });
});

describe('List styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it.each(['sm', 'md', 'lg'] as const)('returns size values for %s', (size) => {
    const values = getListSizeValues(size);
    expect(values.fontSize).toBeGreaterThan(0);
    expect(values.iconSize).toBeGreaterThan(0);
  });

  it('applies reduced opacity when disabled', () => {
    const row = createListItemRowStyle('md', true, theme);
    expect(row.opacity).toBe(0.4);
  });

  it('creates divider with subtle border color', () => {
    const divider = createListDividerStyle(theme);
    expect(divider.height).toBe(1);
    expect(divider.backgroundColor).toBe(theme.semantic.border.subtle);
  });
});
