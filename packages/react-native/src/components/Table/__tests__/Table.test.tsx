import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Table } from '../Table';
import {
  getCellPadding,
  mapAlign,
  createTableContainerStyle,
  createHeaderRowStyle,
  createHeaderCellStyle,
  createHeaderLabelStyle,
  createDataRowStyle,
  createDataCellStyle,
  createCellTextStyle,
  createSortIndicatorStyle,
  createLoadingOverlayStyle
} from '../Table.styles';
import { createTheme } from '../../../tokens/theme';
import type { TableColumn } from '../Table.types';

interface Person {
  name: string;
  age: number;
  city: string;
}

const columns: TableColumn<Person>[] = [
  { key: 'name', label: 'Name' },
  { key: 'age', label: 'Age', align: 'right', width: 80 },
  { key: 'city', label: 'City' }
];

const data: Person[] = [
  { name: 'Alice', age: 30, city: 'NYC' },
  { name: 'Bob', age: 25, city: 'LA' },
  { name: 'Carol', age: 35, city: 'Chicago' }
];

function render(props: Record<string, unknown>) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Table, props as never)));
}

describe('Table', () => {
  it('renders column headers', () => {
    const html = render({ columns, data });
    expect(html).toContain('Name');
    expect(html).toContain('Age');
    expect(html).toContain('City');
  });

  it('renders row data', () => {
    const html = render({ columns, data });
    expect(html).toContain('Alice');
    expect(html).toContain('30');
    expect(html).toContain('NYC');
    expect(html).toContain('Bob');
    expect(html).toContain('Carol');
  });

  it('renders empty message when no data', () => {
    const html = render({ columns, data: [], emptyMessage: 'Nothing here' });
    expect(html).toContain('Nothing here');
  });

  it('renders default empty message', () => {
    const html = render({ columns, data: [] });
    expect(html).toContain('No data available');
  });

  it('renders loading indicator', () => {
    const html = render({ columns, data, loading: true });
    expect(html).toContain('ActivityIndicator');
  });

  it('renders ascending sort SVG path on active asc column', () => {
    const sortableColumns = [{ key: 'name', label: 'Name', sortable: true }];
    const html = render({ columns: sortableColumns, data, sort: { key: 'name', direction: 'asc' } });
    expect(html).toContain('M12 20V4');
  });

  it('renders descending sort SVG path on active desc column', () => {
    const sortableColumns = [{ key: 'name', label: 'Name', sortable: true }];
    const html = render({ columns: sortableColumns, data, sort: { key: 'name', direction: 'desc' } });
    expect(html).toContain('M12 4V20');
  });

  it('renders ascending SVG path on inactive sortable column', () => {
    const sortableColumns = [
      { key: 'name', label: 'Name', sortable: true },
      { key: 'age', label: 'Age', sortable: true }
    ];
    const html = render({ columns: sortableColumns, data, sort: { key: 'name', direction: 'asc' } });
    const paths = [...html.matchAll(/d="([^"]+)"/g)].map((m) => m[1]);
    expect(paths).toHaveLength(2);
    expect(paths[1]).toContain('M12 20V4');
  });

  it('uses primary color for active sort icon', () => {
    const sortableColumns = [{ key: 'name', label: 'Name', sortable: true }];
    const html = render({ columns: sortableColumns, data, sort: { key: 'name', direction: 'asc' } });
    const theme = createTheme().light;
    expect(html).toContain(`stroke="${theme.semantic.interactive.primaryBg}"`);
  });

  it('uses muted color for inactive sort icon', () => {
    const sortableColumns = [
      { key: 'name', label: 'Name', sortable: true },
      { key: 'age', label: 'Age', sortable: true }
    ];
    const html = render({ columns: sortableColumns, data, sort: { key: 'name', direction: 'asc' } });
    const theme = createTheme().light;
    expect(html).toContain(`stroke="${theme.semantic.text.muted}"`);
  });

  it('sorts data ascending by string column', () => {
    const sortableColumns: TableColumn<Person>[] = [{ key: 'name', label: 'Name', sortable: true }];
    const unsorted: Person[] = [
      { name: 'Carol', age: 35, city: 'Chicago' },
      { name: 'Alice', age: 30, city: 'NYC' },
      { name: 'Bob', age: 25, city: 'LA' }
    ];
    const html = render({ columns: sortableColumns, data: unsorted, sort: { key: 'name', direction: 'asc' } });
    const cells = [...html.matchAll(/font-size:14px[^>]*>([^<]+)</g)].map((m) => m[1]);
    expect(cells).toEqual(['Alice', 'Bob', 'Carol']);
  });

  it('sorts data descending by string column', () => {
    const sortableColumns: TableColumn<Person>[] = [{ key: 'name', label: 'Name', sortable: true }];
    const unsorted: Person[] = [
      { name: 'Alice', age: 30, city: 'NYC' },
      { name: 'Carol', age: 35, city: 'Chicago' },
      { name: 'Bob', age: 25, city: 'LA' }
    ];
    const html = render({ columns: sortableColumns, data: unsorted, sort: { key: 'name', direction: 'desc' } });
    const cells = [...html.matchAll(/font-size:14px[^>]*>([^<]+)</g)].map((m) => m[1]);
    expect(cells).toEqual(['Carol', 'Bob', 'Alice']);
  });

  it('sorts data ascending by numeric column', () => {
    const sortableColumns: TableColumn<Person>[] = [{ key: 'age', label: 'Age', sortable: true }];
    const unsorted: Person[] = [
      { name: 'Carol', age: 35, city: 'Chicago' },
      { name: 'Bob', age: 25, city: 'LA' },
      { name: 'Alice', age: 30, city: 'NYC' }
    ];
    const html = render({ columns: sortableColumns, data: unsorted, sort: { key: 'age', direction: 'asc' } });
    const cells = [...html.matchAll(/font-size:14px[^>]*>([^<]+)</g)].map((m) => Number(m[1]));
    expect(cells).toEqual([25, 30, 35]);
  });

  it('sorts data descending by numeric column', () => {
    const sortableColumns: TableColumn<Person>[] = [{ key: 'age', label: 'Age', sortable: true }];
    const unsorted: Person[] = [
      { name: 'Carol', age: 35, city: 'Chicago' },
      { name: 'Bob', age: 25, city: 'LA' },
      { name: 'Alice', age: 30, city: 'NYC' }
    ];
    const html = render({ columns: sortableColumns, data: unsorted, sort: { key: 'age', direction: 'desc' } });
    const cells = [...html.matchAll(/font-size:14px[^>]*>([^<]+)</g)].map((m) => Number(m[1]));
    expect(cells).toEqual([35, 30, 25]);
  });

  it('does not sort when no sort state provided', () => {
    const sortableColumns: TableColumn<Person>[] = [{ key: 'name', label: 'Name', sortable: true }];
    const unsorted: Person[] = [
      { name: 'Carol', age: 35, city: 'Chicago' },
      { name: 'Alice', age: 30, city: 'NYC' },
      { name: 'Bob', age: 25, city: 'LA' }
    ];
    const html = render({ columns: sortableColumns, data: unsorted });
    const cells = [...html.matchAll(/font-size:14px[^>]*>([^<]+)</g)].map((m) => m[1]);
    expect(cells).toEqual(['Carol', 'Alice', 'Bob']);
  });

  it('sorts null values last', () => {
    interface NullablePerson {
      name: string | null;
      age: number;
    }
    const cols: TableColumn<NullablePerson>[] = [{ key: 'name', label: 'Name', sortable: true }];
    const rows: NullablePerson[] = [
      { name: null, age: 1 },
      { name: 'Alice', age: 2 },
      { name: 'Bob', age: 3 }
    ];
    const html = render({ columns: cols, data: rows, sort: { key: 'name', direction: 'asc' } });
    const cells = [...html.matchAll(/font-size:14px[^>]*>([^<]*)</g)].map((m) => m[1]);
    expect(cells[0]).toBe('Alice');
    expect(cells[1]).toBe('Bob');
    expect(cells[2]).toBe('');
  });

  it('renders custom cell content', () => {
    const customColumns = [
      {
        key: 'name',
        label: 'Name',
        renderCell: (value: unknown) => createElement('span', null, `>> ${value}`)
      }
    ];
    const html = render({ columns: customColumns, data: [{ name: 'Test' }] });
    expect(html).toContain('<span>&gt;&gt; Test</span>');
  });

  it('renders with sortable header as button', () => {
    const sortableColumns = [{ key: 'name', label: 'Name', sortable: true }];
    const html = render({ columns: sortableColumns, data });
    expect(html).toContain('accessibilityRole="button"');
  });
});

describe('Table styles', () => {
  const themes = createTheme();
  const theme = themes.light;
  const semantic = theme.semantic;

  it.each(['compact', 'normal', 'comfortable'] as const)('returns padding for %s density', (density) => {
    const pad = getCellPadding(density);
    expect(pad.v).toBeGreaterThan(0);
    expect(pad.h).toBeGreaterThan(0);
  });

  it('compact is denser than comfortable', () => {
    expect(getCellPadding('compact').v).toBeLessThan(getCellPadding('comfortable').v);
  });

  it('maps align values', () => {
    expect(mapAlign('left')).toBe('left');
    expect(mapAlign('center')).toBe('center');
    expect(mapAlign('right')).toBe('right');
    expect(mapAlign(undefined)).toBe('left');
  });

  it('creates container with rounded corners', () => {
    const style = createTableContainerStyle(theme);
    expect(style.borderRadius).toBe(theme.border.radius);
  });

  it('creates header with subtle background', () => {
    const style = createHeaderRowStyle(false, theme);
    expect(style.backgroundColor).toBe(semantic.bg.subtle);
  });

  it('applies striped background on odd rows', () => {
    const even = createDataRowStyle(0, true, false, theme);
    const odd = createDataRowStyle(1, true, false, theme);
    expect(even.backgroundColor).toBe('transparent');
    expect(odd.backgroundColor).toBe(semantic.bg.subtle);
  });

  it('no striped bg when disabled', () => {
    const odd = createDataRowStyle(1, false, false, theme);
    expect(odd.backgroundColor).toBe('transparent');
  });

  it('applies right border when bordered', () => {
    const style = createHeaderCellStyle('normal', undefined, undefined, true, theme);
    expect(style.borderRightWidth).toBe(1);
  });

  it('no right border when not bordered', () => {
    const style = createHeaderCellStyle('normal', undefined, undefined, false, theme);
    expect(style.borderRightWidth).toBeUndefined();
  });

  it('uses fixed width when specified', () => {
    const style = createDataCellStyle('normal', 120, undefined, false, theme);
    expect(style.width).toBe(120);
    expect(style.flex).toBeUndefined();
  });

  it('uses flex when no width', () => {
    const style = createDataCellStyle('normal', undefined, undefined, false, theme);
    expect(style.flexGrow).toBe(1);
  });

  it('applies minWidth', () => {
    const style = createDataCellStyle('normal', undefined, 80, false, theme);
    expect(style.minWidth).toBe(80);
  });

  it('highlights active sort indicator', () => {
    const active = createSortIndicatorStyle(true, theme);
    const inactive = createSortIndicatorStyle(false, theme);
    expect(active.color).toBe(semantic.interactive.primaryBg);
    expect(inactive.color).toBe(semantic.text.muted);
  });

  it('creates loading overlay with absolute positioning', () => {
    const style = createLoadingOverlayStyle(theme);
    expect(style.position).toBe('absolute');
  });

  it('creates header label with uppercase', () => {
    const style = createHeaderLabelStyle(undefined, theme);
    expect(style.textTransform).toBe('uppercase');
  });

  it('creates cell text with correct alignment', () => {
    const right = createCellTextStyle('right', theme);
    expect(right.textAlign).toBe('right');
  });
});
