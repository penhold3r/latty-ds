import type { TextStyle, ViewStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { RadioVariant, RadioSize, RadioGroupOrientation } from './Radio.types';

interface RadioColors {
  ring: string;
  ringUnchecked: string;
  dot: string;
}

const SIZE_MAP: Record<
  RadioSize,
  {
    outer: number;
    dot: number;
    borderWidth: number;
    fontSize: number;
    lineHeight: number;
  }
> = {
  sm: { outer: 16, dot: 8, borderWidth: 1.5, fontSize: 14, lineHeight: 18 },
  md: { outer: 20, dot: 10, borderWidth: 2, fontSize: 16, lineHeight: 20 },
  lg: { outer: 24, dot: 12, borderWidth: 2, fontSize: 17, lineHeight: 22 }
};

/**
 * Resolves the color set for a radio based on variant.
 * @param variant - Semantic color variant.
 * @param semantic - Resolved semantic tokens from the active theme.
 * @returns Color set for selected and unselected states.
 */
export function getRadioColors(variant: RadioVariant, semantic: SemanticTokens): RadioColors {
  const bgKey = `${variant}Bg` as keyof SemanticTokens['interactive'];
  return {
    ring: semantic.interactive[bgKey] ?? semantic.interactive.primaryBg,
    ringUnchecked: semantic.border.input,
    dot: semantic.interactive[bgKey] ?? semantic.interactive.primaryBg
  };
}

/**
 * Returns the dimension constants for a given radio size.
 * @param size - Radio size key.
 * @returns Outer ring, inner dot, border width, and label dimension values.
 */
export function getRadioSizeValues(size: RadioSize) {
  return SIZE_MAP[size];
}

/**
 * Creates the outer ring ViewStyle for the radio.
 * @param colors - Resolved radio colors.
 * @param size - Radio size key.
 * @param checked - Whether the radio is selected.
 * @param disabled - Whether the radio is disabled.
 * @returns Outer ring style object.
 */
export function createOuterRingStyle(
  colors: RadioColors,
  size: RadioSize,
  checked: boolean,
  disabled: boolean
): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    width: s.outer,
    height: s.outer,
    borderRadius: s.outer / 2,
    borderWidth: s.borderWidth,
    borderColor: checked ? colors.ring : colors.ringUnchecked,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: disabled ? 0.4 : 1
  };
}

/**
 * Creates the inner dot ViewStyle for a selected radio.
 * @param colors - Resolved radio colors.
 * @param size - Radio size key.
 * @returns Inner dot style object.
 */
export function createDotStyle(colors: RadioColors, size: RadioSize): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    width: s.dot,
    height: s.dot,
    borderRadius: s.dot / 2,
    backgroundColor: colors.dot
  };
}

/**
 * Creates the root container ViewStyle for a single radio row.
 * @param labelPosition - Whether the label is left or right of the circle.
 * @returns Root container style object.
 */
export function createRadioRootStyle(labelPosition: 'left' | 'right'): ViewStyle {
  return {
    flexDirection: labelPosition === 'left' ? 'row-reverse' : 'row',
    alignItems: 'center',
    gap: 10
  };
}

/**
 * Creates the label TextStyle for a radio.
 * @param size - Radio size key.
 * @param disabled - Whether the radio is disabled.
 * @param theme - Active Latty theme.
 * @returns Label text style object.
 */
export function createRadioLabelStyle(size: RadioSize, disabled: boolean, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    fontSize: s.fontSize,
    lineHeight: s.lineHeight,
    fontFamily: theme.typography.fontFamily,
    color: disabled ? theme.semantic.text.disabled : theme.semantic.text.default
  };
}

/**
 * Creates the container ViewStyle for a radio group.
 * @param orientation - Layout direction of the group.
 * @returns Group container style object.
 */
export function createRadioGroupStyle(orientation: RadioGroupOrientation): ViewStyle {
  return {
    flexDirection: orientation === 'horizontal' ? 'row' : 'column',
    gap: orientation === 'horizontal' ? 16 : 10
  };
}
