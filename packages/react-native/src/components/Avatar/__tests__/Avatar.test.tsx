import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Avatar } from '../Avatar';
import {
  getInitials,
  getAvatarBgColor,
  getAvatarSizeValues,
  createAvatarContainerStyle,
  createStatusDotStyle
} from '../Avatar.styles';
import { createTheme } from '../../../tokens/theme';

function render(props: Record<string, unknown> = {}) {
  return renderToStaticMarkup(createElement(LattyProvider, null, createElement(Avatar, props as never)));
}

describe('Avatar', () => {
  it('renders without crashing', () => {
    const html = render();
    expect(html).toBeTruthy();
  });

  it('renders initials from name', () => {
    const html = render({ name: 'John Doe' });
    expect(html).toContain('JD');
  });

  it('renders image when src is provided', () => {
    const html = render({ src: { uri: 'https://example.com/photo.jpg' } });
    expect(html).toContain('Image');
  });

  it('sets accessibility label from name', () => {
    const html = render({ name: 'Jane Smith' });
    expect(html).toContain('accessibilityLabel="Jane Smith"');
  });
});

describe('getInitials', () => {
  it.each([
    ['John Doe', 'JD'],
    ['Jane', 'J'],
    ['Alice Bob Charlie', 'AC'],
    ['  spaces  around  ', 'SA'],
    ['', '']
  ] as const)('extracts initials from "%s" → "%s"', (name, expected) => {
    expect(getInitials(name)).toBe(expected);
  });
});

describe('Avatar styles', () => {
  const themes = createTheme();
  const semantic = themes.light.semantic;

  it.each(['xs', 'sm', 'md', 'lg', 'xl'] as const)('returns size values for %s', (size) => {
    const values = getAvatarSizeValues(size);
    expect(values.dimension).toBeGreaterThan(0);
    expect(values.fontSize).toBeGreaterThan(0);
  });

  it.each(['neutral', 'primary', 'secondary', 'success', 'warning', 'error', 'info'] as const)(
    'resolves bg color for %s variant',
    (color) => {
      const bg = getAvatarBgColor(color, semantic);
      expect(bg).toBeTruthy();
    }
  );

  it('creates circle shape', () => {
    const theme = themes.light;
    const container = createAvatarContainerStyle('md', 'circle', '#ccc', theme);
    expect(container.borderRadius).toBe(20);
  });

  it('creates square shape with theme radius', () => {
    const theme = themes.light;
    const container = createAvatarContainerStyle('md', 'square', '#ccc', theme);
    expect(container.borderRadius).toBe(theme.border.radius);
  });

  it.each(['online', 'offline', 'busy', 'away'] as const)('creates status dot for %s status', (status) => {
    const dot = createStatusDotStyle('md', status, '#fff');
    expect(dot.backgroundColor).toBeTruthy();
    expect(dot.position).toBe('absolute');
  });
});
