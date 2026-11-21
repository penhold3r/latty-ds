import type { TextStyle, ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { AvatarSize } from '../Avatar/Avatar.types';

const SIZE_DIMENSION: Record<AvatarSize, number> = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 48,
  xl: 64
};

const OVERFLOW_FONT: Record<AvatarSize, number> = {
  xs: 9,
  sm: 11,
  md: 13,
  lg: 15,
  xl: 18
};

/**
 * Returns the overlap offset for a given avatar size.
 * @param size - Avatar size.
 * @returns Negative margin to create overlap.
 */
export function getOverlap(size: AvatarSize): number {
  return Math.round(SIZE_DIMENSION[size] * -0.25);
}

/**
 * Creates the group container ViewStyle.
 * @returns Container style object.
 */
export function createAvatarGroupContainerStyle(): ViewStyle {
  return {
    flexDirection: 'row',
    alignItems: 'center'
  };
}

/**
 * Creates the style for each avatar wrapper to create overlap.
 * @param index - Avatar index (0 = no negative margin).
 * @param size - Avatar size.
 * @param theme - Active Latty theme.
 * @returns Avatar wrapper style object.
 */
export function createAvatarWrapperStyle(index: number, size: AvatarSize, theme: LattyTheme): ViewStyle {
  return {
    marginLeft: index > 0 ? getOverlap(size) : 0,
    borderWidth: 2,
    borderColor: theme.semantic.bg.default,
    borderRadius: SIZE_DIMENSION[size] / 2,
    zIndex: 100 - index
  };
}

/**
 * Creates the overflow counter ViewStyle.
 * @param size - Avatar size.
 * @param theme - Active Latty theme.
 * @returns Overflow badge style object.
 */
export function createOverflowBadgeStyle(size: AvatarSize, theme: LattyTheme): ViewStyle {
  const dim = SIZE_DIMENSION[size];
  return {
    width: dim,
    height: dim,
    borderRadius: dim / 2,
    backgroundColor: theme.semantic.bg.subtle,
    borderWidth: 2,
    borderColor: theme.semantic.bg.default,
    marginLeft: getOverlap(size),
    justifyContent: 'center',
    alignItems: 'center'
  };
}

/**
 * Creates the overflow counter TextStyle.
 * @param size - Avatar size.
 * @param theme - Active Latty theme.
 * @returns Overflow text style object.
 */
export function createOverflowTextStyle(size: AvatarSize, theme: LattyTheme): TextStyle {
  return {
    fontSize: OVERFLOW_FONT[size],
    fontWeight: '600',
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.muted
  };
}
