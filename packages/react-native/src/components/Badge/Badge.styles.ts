import type { TextStyle, ViewStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { BadgeVariant, BadgeAppearance, BadgeSize } from './Badge.types';

interface BadgeColors {
  bg: string;
  text: string;
  border: string;
}

/**
 * Resolves the color set for a badge based on its variant and appearance.
 * @param variant - Semantic color variant.
 * @param appearance - Visual appearance (filled or outlined).
 * @param semantic - Resolved semantic tokens from the active theme.
 * @returns Color set for the badge.
 */
export function getBadgeColors(
  variant: BadgeVariant,
  appearance: BadgeAppearance,
  semantic: SemanticTokens
): BadgeColors {
  if (appearance === 'filled') {
    const bgKey = `${variant}Subtle` as keyof SemanticTokens['bg'];
    const textKey = variant as keyof SemanticTokens['text'];
    return {
      bg: semantic.bg[bgKey] ?? semantic.bg.primarySubtle,
      text: semantic.text[textKey] ?? semantic.text.primary,
      border: 'transparent'
    };
  }

  const textKey = variant as keyof SemanticTokens['text'];
  const borderKey = variant === 'neutral' ? 'strong' : (`${variant}Strong` as keyof SemanticTokens['border']);
  return {
    bg: 'transparent',
    text: semantic.text[textKey] ?? semantic.text.primary,
    border: semantic.border[borderKey] ?? semantic.border.strong
  };
}

const SIZE_MAP: Record<BadgeSize, { paddingH: number; paddingV: number; fontSize: number; lineHeight: number }> = {
  sm: { paddingH: 6, paddingV: 2, fontSize: 11, lineHeight: 14 },
  md: { paddingH: 8, paddingV: 2, fontSize: 12, lineHeight: 16 },
  lg: { paddingH: 10, paddingV: 3, fontSize: 14, lineHeight: 18 }
};

/**
 * Creates the container ViewStyle for a Badge with pill shape.
 * @param colors - Resolved badge colors.
 * @param size - Badge size key.
 * @param theme - Active Latty theme.
 * @returns Badge container style object.
 */
export function createBadgeContainerStyle(colors: BadgeColors, size: BadgeSize, theme: LattyTheme): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg,
    borderRadius: theme.border.radiusScale.full,
    paddingHorizontal: s.paddingH,
    paddingVertical: s.paddingV,
    ...(colors.border !== 'transparent' && {
      borderWidth: theme.border.width,
      borderColor: colors.border
    })
  };
}

/**
 * Creates the label TextStyle for a Badge.
 * @param colors - Resolved badge colors.
 * @param size - Badge size key.
 * @param theme - Active Latty theme.
 * @returns Badge label text style object.
 */
export function createBadgeTextStyle(colors: BadgeColors, size: BadgeSize, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    color: colors.text,
    fontSize: s.fontSize,
    lineHeight: s.lineHeight,
    fontWeight: '600',
    fontFamily: theme.typography.fontFamily
  };
}
