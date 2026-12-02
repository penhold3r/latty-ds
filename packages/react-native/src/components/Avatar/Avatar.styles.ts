import type { ImageStyle, TextStyle, ViewStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { AvatarSize, AvatarShape, AvatarColor, AvatarStatus } from './Avatar.types';

const SIZE_MAP: Record<AvatarSize, { dimension: number; fontSize: number; statusDot: number; statusBorder: number }> = {
  xs: { dimension: 24, fontSize: 10, statusDot: 8, statusBorder: 1.5 },
  sm: { dimension: 32, fontSize: 12, statusDot: 10, statusBorder: 2 },
  md: { dimension: 40, fontSize: 14, statusDot: 12, statusBorder: 2 },
  lg: { dimension: 48, fontSize: 16, statusDot: 14, statusBorder: 2.5 },
  xl: { dimension: 64, fontSize: 20, statusDot: 16, statusBorder: 3 }
};

const STATUS_COLOR_MAP: Record<AvatarStatus, string> = {
  online: '#22c55e',
  offline: '#a1a1aa',
  busy: '#ef4444',
  away: '#f59e0b'
};

/**
 * Returns the dimension constants for a given avatar size.
 * @param size - Avatar size key.
 * @returns Dimension, font size, and status dot values.
 */
export function getAvatarSizeValues(size: AvatarSize) {
  return SIZE_MAP[size];
}

/**
 * Resolves the background color for the avatar's initials fallback.
 * @param color - Avatar color variant.
 * @param semantic - Resolved semantic tokens from the active theme.
 * @returns Background hex color.
 */
export function getAvatarBgColor(color: AvatarColor, semantic: SemanticTokens): string {
  const bgKey = color === 'neutral' ? 'neutralSubtle' : (`${color}Subtle` as keyof SemanticTokens['bg']);
  return semantic.bg[bgKey] ?? semantic.bg.neutralSubtle;
}

/**
 * Resolves the initials text color for the avatar fallback.
 * @param color - Avatar color variant.
 * @param semantic - Resolved semantic tokens from the active theme.
 * @returns Text hex color.
 */
export function getAvatarTextColor(color: AvatarColor, semantic: SemanticTokens): string {
  const textKey = color as keyof SemanticTokens['text'];
  return semantic.text[textKey] ?? semantic.text.default;
}

/**
 * Creates the container ViewStyle for the avatar.
 * @param size - Avatar size key.
 * @param shape - Avatar shape (circle or square).
 * @param bgColor - Background color for the fallback state.
 * @param theme - Active Latty theme.
 * @returns Avatar container style object.
 */
export function createAvatarContainerStyle(
  size: AvatarSize,
  shape: AvatarShape,
  bgColor: string,
  theme: LattyTheme
): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    width: s.dimension,
    height: s.dimension,
    borderRadius: shape === 'circle' ? s.dimension / 2 : theme.border.radius,
    backgroundColor: bgColor,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  };
}

/**
 * Creates the image style sized to fill the avatar container.
 * @param size - Avatar size key.
 * @returns Image style object.
 */
export function createAvatarImageStyle(size: AvatarSize): ImageStyle {
  const s = SIZE_MAP[size];
  return {
    width: s.dimension,
    height: s.dimension
  };
}

/**
 * Creates the initials TextStyle for the avatar fallback.
 * @param size - Avatar size key.
 * @param textColor - Initials text color.
 * @param theme - Active Latty theme.
 * @returns Initials text style object.
 */
export function createAvatarInitialsStyle(size: AvatarSize, textColor: string, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    fontSize: s.fontSize,
    fontWeight: '600',
    fontFamily: theme.typography.fontFamily,
    color: textColor
  };
}

/**
 * Creates the status dot ViewStyle positioned at the bottom-right of the avatar.
 * @param size - Avatar size key.
 * @param status - Presence status.
 * @param bgDefault - Page background color for the dot border.
 * @returns Status dot style object.
 */
export function createStatusDotStyle(size: AvatarSize, status: AvatarStatus, bgDefault: string): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: s.statusDot,
    height: s.statusDot,
    borderRadius: s.statusDot / 2,
    backgroundColor: STATUS_COLOR_MAP[status],
    borderWidth: s.statusBorder,
    borderColor: bgDefault
  };
}

/**
 * Extracts up to two initials from a name string.
 * @param name - Full name string.
 * @returns One or two uppercase initials.
 */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return '';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}
