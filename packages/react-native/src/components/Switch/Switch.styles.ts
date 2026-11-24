import type { TextStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { SwitchVariant, SwitchSize } from './Switch.types';

export interface SwitchColors {
  track: string;
  trackChecked: string;
  trackDisabled: string;
  trackCheckedDisabled: string;
}

const SIZE_MAP: Record<
  SwitchSize,
  {
    trackWidth: number;
    trackHeight: number;
    thumbSize: number;
    padding: number;
    fontSize: number;
    lineHeight: number;
  }
> = {
  sm: { trackWidth: 36, trackHeight: 22, thumbSize: 16, padding: 3, fontSize: 14, lineHeight: 18 },
  md: { trackWidth: 46, trackHeight: 28, thumbSize: 22, padding: 3, fontSize: 16, lineHeight: 22 },
  lg: { trackWidth: 52, trackHeight: 32, thumbSize: 26, padding: 3, fontSize: 17, lineHeight: 24 }
};

/**
 * Returns track color tokens for a switch variant.
 * @param variant - Switch color variant.
 * @param semantic - Semantic design tokens.
 * @returns Track color values for each state.
 */
export function getSwitchColors(variant: SwitchVariant, semantic: SemanticTokens): SwitchColors {
  const bgKey = `${variant}Bg` as keyof SemanticTokens['interactive'];
  const subtleKey = `${variant}Subtle` as keyof SemanticTokens['bg'];
  return {
    track: semantic.border.strong,
    trackChecked: semantic.interactive[bgKey] ?? semantic.interactive.primaryBg,
    trackDisabled: semantic.border.default,
    trackCheckedDisabled: (semantic.bg[subtleKey] as string) ?? semantic.bg.primarySubtle
  };
}

/**
 * Returns dimension values for a switch size.
 * @param size - Switch size variant.
 * @returns Track and thumb dimensions.
 */
export function getSwitchSizeValues(size: SwitchSize) {
  return SIZE_MAP[size];
}

/**
 * Creates the switch root container style.
 * @param labelPosition - Position of the label relative to the toggle.
 * @returns Root layout style object.
 */
export function createSwitchRootStyle(labelPosition: 'left' | 'right') {
  return {
    flexDirection: labelPosition === 'left' ? ('row-reverse' as const) : ('row' as const),
    alignItems: 'center' as const,
    gap: 12
  };
}

/**
 * Creates the switch label TextStyle.
 * @param size - Switch size variant.
 * @param disabled - Whether the switch is disabled.
 * @param theme - Active Latty theme.
 * @returns Label text style object.
 */
export function createSwitchLabelStyle(size: SwitchSize, disabled: boolean, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    fontSize: s.fontSize,
    lineHeight: s.lineHeight,
    fontFamily: theme.typography.fontFamily,
    color: disabled ? theme.semantic.text.disabled : theme.semantic.text.default
  };
}
