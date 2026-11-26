import type { TextStyle, ViewStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { ChipVariant, ChipAppearance, ChipSize } from './Chip.types';

interface ChipColors {
  bg: string;
  text: string;
  border: string;
  deleteBg: string;
}

const SIZE_MAP: Record<
  ChipSize,
  {
    height: number;
    paddingHorizontal: number;
    fontSize: number;
    lineHeight: number;
    iconSize: number;
  }
> = {
  sm: { height: 24, paddingHorizontal: 8, fontSize: 12, lineHeight: 16, iconSize: 14 },
  md: { height: 32, paddingHorizontal: 10, fontSize: 14, lineHeight: 18, iconSize: 16 },
  lg: { height: 40, paddingHorizontal: 14, fontSize: 16, lineHeight: 20, iconSize: 18 }
};

/**
 * Resolves the color set for a chip based on variant and appearance.
 * @param variant - Semantic color variant.
 * @param appearance - Visual appearance (filled or outlined).
 * @param semantic - Resolved semantic tokens from the active theme.
 * @returns Color set for the chip.
 */
export function getChipColors(variant: ChipVariant, appearance: ChipAppearance, semantic: SemanticTokens): ChipColors {
  if (appearance === 'filled') {
    const bgKey = variant === 'neutral' ? 'neutralSubtle' : (`${variant}Subtle` as keyof SemanticTokens['bg']);
    const textKey = variant as keyof SemanticTokens['text'];
    return {
      bg: semantic.bg[bgKey] ?? semantic.bg.neutralSubtle,
      text: semantic.text[textKey] ?? semantic.text.default,
      border: 'transparent',
      deleteBg: semantic.text[textKey] ?? semantic.text.default
    };
  }

  const textKey = variant as keyof SemanticTokens['text'];
  const borderKey = variant === 'neutral' ? 'strong' : (`${variant}Strong` as keyof SemanticTokens['border']);
  return {
    bg: 'transparent',
    text: semantic.text[textKey] ?? semantic.text.default,
    border: semantic.border[borderKey] ?? semantic.border.strong,
    deleteBg: semantic.text[textKey] ?? semantic.text.default
  };
}

/**
 * Returns the dimension constants for a given chip size.
 * @param size - Chip size key.
 * @returns Height, padding, font, and icon dimensions.
 */
export function getChipSizeValues(size: ChipSize) {
  return SIZE_MAP[size];
}

/**
 * Creates the container ViewStyle for the chip.
 * @param colors - Resolved chip colors.
 * @param size - Chip size key.
 * @param disabled - Whether the chip is disabled.
 * @param theme - Active Latty theme.
 * @returns Chip container style object.
 */
export function createChipContainerStyle(
  colors: ChipColors,
  size: ChipSize,
  disabled: boolean,
  theme: LattyTheme
): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    height: s.height,
    paddingHorizontal: s.paddingHorizontal,
    borderRadius: s.height / 2,
    backgroundColor: colors.bg,
    gap: 6,
    opacity: disabled ? theme.state.disabledOpacity : 1,
    ...(colors.border !== 'transparent' && {
      borderWidth: theme.border.width,
      borderColor: colors.border
    })
  };
}

/**
 * Creates the label TextStyle for the chip.
 * @param colors - Resolved chip colors.
 * @param size - Chip size key.
 * @param theme - Active Latty theme.
 * @returns Chip label text style object.
 */
export function createChipLabelStyle(colors: ChipColors, size: ChipSize, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    fontSize: s.fontSize,
    lineHeight: s.lineHeight,
    fontFamily: theme.typography.fontFamily,
    fontWeight: '500',
    color: colors.text
  };
}
