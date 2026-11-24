import { Platform, type TextStyle, type ViewStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { RadioVariant, RadioSize, RadioGroupOrientation } from './Radio.types';

interface RadioColors {
  ring: string;
  ringUnchecked: string;
  dot: string;
}

interface RadioSizeValues {
  outer: number;
  dot: number;
  borderWidth: number;
  fontSize: number;
  lineHeight: number;
  minHeight: number;
}

// Material 3: radio 20dp, 48dp touch target, Body Large 16sp
// Apple HIG: 44pt min touch target, Body 17pt
const SIZE_MAP: Record<RadioSize, RadioSizeValues> =
  Platform.OS === 'ios'
    ? {
        sm: { outer: 18, dot: 9, borderWidth: 2, fontSize: 15, lineHeight: 20, minHeight: 36 },
        md: { outer: 22, dot: 11, borderWidth: 2, fontSize: 17, lineHeight: 22, minHeight: 44 },
        lg: { outer: 26, dot: 13, borderWidth: 2, fontSize: 17, lineHeight: 22, minHeight: 44 }
      }
    : {
        sm: { outer: 18, dot: 9, borderWidth: 2, fontSize: 14, lineHeight: 20, minHeight: 40 },
        md: { outer: 22, dot: 11, borderWidth: 2, fontSize: 16, lineHeight: 24, minHeight: 48 },
        lg: { outer: 26, dot: 13, borderWidth: 2, fontSize: 16, lineHeight: 24, minHeight: 48 }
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
    ringUnchecked: semantic.border.strong,
    dot: '#FFFFFF'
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
    backgroundColor: checked ? colors.ring : 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: disabled ? 0.6 : 1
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
 * @param size - Radio size key.
 * @returns Root container style object.
 */
export function createRadioRootStyle(labelPosition: 'left' | 'right', size: RadioSize): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    flexDirection: labelPosition === 'left' ? 'row-reverse' : 'row',
    alignItems: 'center',
    minHeight: s.minHeight,
    gap: 8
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
