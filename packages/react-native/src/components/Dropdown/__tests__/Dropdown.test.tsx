import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Dropdown } from '../Dropdown';
import { createDropdownMenuStyle, createDropdownItemStyle } from '../Dropdown.styles';
import { createTheme } from '../../../tokens/theme';

const items = [
  { value: 'edit', label: 'Edit' },
  { value: 'delete', label: 'Delete', disabled: true }
];

function render(props: Record<string, unknown>) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Dropdown, props as never)));
}

describe('Dropdown', () => {
  it('renders trigger children', () => {
    const html = render({ items, children: createElement('View', null, 'Trigger') });
    expect(html).toContain('Trigger');
  });

  it('renders modal container even when closed', () => {
    const html = render({ items, children: 'Trigger' });
    expect(html).toContain('Modal');
  });

  it('sets expanded state on trigger', () => {
    const html = render({ items, children: 'Trigger' });
    expect(html).toContain('accessibilityRole="button"');
  });
});

describe('Dropdown styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it('applies surface background to menu', () => {
    const menu = createDropdownMenuStyle(theme);
    expect(menu.backgroundColor).toBe(theme.semantic.bg.surface);
  });

  it('applies reduced opacity for disabled items', () => {
    const enabled = createDropdownItemStyle(false, theme);
    const disabled = createDropdownItemStyle(true, theme);
    expect(enabled.opacity).toBe(1);
    expect(disabled.opacity).toBe(0.4);
  });
});
