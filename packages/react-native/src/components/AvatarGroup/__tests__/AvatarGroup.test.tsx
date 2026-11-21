import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LattyProvider } from '../../../provider/LattyProvider';
import { Avatar } from '../../Avatar';
import { AvatarGroup } from '../AvatarGroup';
import {
  getOverlap,
  createAvatarGroupContainerStyle,
  createAvatarWrapperStyle,
  createOverflowBadgeStyle,
  createOverflowTextStyle
} from '../AvatarGroup.styles';
import { createTheme } from '../../../tokens/theme';

function makeAvatars(count: number) {
  return Array.from({ length: count }, (_, i) => createElement(Avatar, { key: `a${i}`, name: `User ${i}` }));
}

function render(props: Record<string, unknown>, avatarCount: number) {
  return renderToStaticMarkup(
    createElement(LattyProvider, null, createElement(AvatarGroup, props as never, ...makeAvatars(avatarCount)))
  );
}

describe('AvatarGroup', () => {
  it('renders all avatars when no max', () => {
    const html = render({}, 3);
    const matches = html.match(/U/g);
    expect(matches!.length).toBeGreaterThanOrEqual(3);
  });

  it('shows overflow count when max exceeded', () => {
    const html = render({ max: 2 }, 5);
    expect(html).toContain('+3');
  });

  it('does not show overflow when count within max', () => {
    const html = render({ max: 5 }, 3);
    expect(html).not.toContain('+');
  });

  it('shows overflow label accessibility', () => {
    const html = render({ max: 1 }, 4);
    expect(html).toContain('+3 more');
  });
});

describe('AvatarGroup styles', () => {
  const themes = createTheme();
  const theme = themes.light;

  it('returns negative overlap', () => {
    expect(getOverlap('md')).toBeLessThan(0);
  });

  it('larger sizes have larger overlap', () => {
    expect(Math.abs(getOverlap('xl'))).toBeGreaterThan(Math.abs(getOverlap('sm')));
  });

  it('creates row container', () => {
    const style = createAvatarGroupContainerStyle();
    expect(style.flexDirection).toBe('row');
  });

  it('first wrapper has no negative margin', () => {
    const style = createAvatarWrapperStyle(0, 'md', theme);
    expect(style.marginLeft).toBe(0);
  });

  it('subsequent wrappers have negative margin', () => {
    const style = createAvatarWrapperStyle(1, 'md', theme);
    expect(style.marginLeft).toBeLessThan(0);
  });

  it('wrapper has border for separation', () => {
    const style = createAvatarWrapperStyle(0, 'md', theme);
    expect(style.borderWidth).toBe(2);
  });

  it('overflow badge is circular', () => {
    const style = createOverflowBadgeStyle('md', theme);
    expect(style.borderRadius).toBe((style.width as number) / 2);
  });

  it('overflow text is semibold', () => {
    const style = createOverflowTextStyle('md', theme);
    expect(style.fontWeight).toBe('600');
  });
});
