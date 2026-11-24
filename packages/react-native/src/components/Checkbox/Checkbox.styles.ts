import { Platform, type TextStyle, type ViewStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { CheckboxVariant, CheckboxSize } from './Checkbox.types';

interface CheckboxColors {
  bg: string;
  bgUnchecked: string;
  check: string;
  border: string;
  borderUnchecked: string;
}

interface CheckboxSizeValues {
  box: number;
  borderRadius: number;
  checkStroke: number;
  fontSize: number;
  lineHeight: number;
  minHeight: number;
}

// Material 3: checkbox 18dp, 48dp touch target, Body Large 16sp
// Apple HIG: 44pt min touch target, Body 17pt
const SIZE_MAP: Record<CheckboxSize, CheckboxSizeValues> =
  Platform.OS === 'ios'
    ? {
        sm: { box: 18, borderRadius: 4, checkStroke: 2, fontSize: 15, lineHeight: 20, minHeight: 36 },
        md: { box: 22, borderRadius: 5, checkStroke: 2.5, fontSize: 17, lineHeight: 22, minHeight: 44 },
        lg: { box: 26, borderRadius: 6, checkStroke: 3, fontSize: 17, lineHeight: 22, minHeight: 44 }
      }
    : {
        sm: { box: 18, borderRadius: 4, checkStroke: 2, fontSize: 14, lineHeight: 20, minHeight: 40 },
        md: { box: 22, borderRadius: 5, checkStroke: 2.5, fontSize: 16, lineHeight: 24, minHeight: 48 },
        lg: { box: 26, borderRadius: 6, checkStroke: 3, fontSize: 16, lineHeight: 24, minHeight: 48 }
      };

/**
 * Resolves the color set for a checkbox based on variant.
 * @param variant - Semantic color variant.
 * @param semantic - Resolved semantic tokens from the active theme.
 * @returns Color set for checked and unchecked states.
 */
export function getCheckboxColors(variant: CheckboxVariant, semantic: SemanticTokens): CheckboxColors {
  const bgKey = `${variant}Bg` as keyof SemanticTokens['interactive'];
  const textKey = `on${variant.charAt(0).toUpperCase()}${variant.slice(1)}` as keyof SemanticTokens['text'];
  return {
    bg: semantic.interactive[bgKey] ?? semantic.interactive.primaryBg,
    bgUnchecked: 'transparent',
    check: semantic.text[textKey] ?? '#FFFFFF',
    border: 'transparent',
    borderUnchecked: semantic.border.strong
  };
}

/**
 * Returns the dimension constants for a given checkbox size.
 * @param size - Checkbox size key.
 * @returns Box, border radius, check stroke, and label dimension values.
 */
export function getCheckboxSizeValues(size: CheckboxSize) {
  return SIZE_MAP[size];
}

/**
 * Creates the box ViewStyle for the checkbox.
 * @param colors - Resolved checkbox colors.
 * @param size - Checkbox size key.
 * @param checked - Whether the checkbox is checked or indeterminate.
 * @param disabled - Whether the checkbox is disabled.
 * @returns Checkbox box style object.
 */
export function createBoxStyle(
  colors: CheckboxColors,
  size: CheckboxSize,
  checked: boolean,
  disabled: boolean
): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    width: s.box,
    height: s.box,
    borderRadius: s.borderRadius,
    backgroundColor: checked ? colors.bg : colors.bgUnchecked,
    borderWidth: checked ? 0 : 2,
    borderColor: checked ? 'transparent' : colors.borderUnchecked,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: disabled ? 0.6 : 1
  };
}

/**
 * Creates the root container ViewStyle for the checkbox row.
 * @param labelPosition - Whether the label is left or right of the box.
 * @param size - Checkbox size key for touch target height.
 * @returns Root container style object.
 */
export function createCheckboxRootStyle(labelPosition: 'left' | 'right', size: CheckboxSize): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    flexDirection: labelPosition === 'left' ? 'row-reverse' : 'row',
    alignItems: 'center',
    minHeight: s.minHeight,
    gap: 8
  };
}

/**
 * Creates the label TextStyle for the checkbox.
 * @param size - Checkbox size key.
 * @param disabled - Whether the checkbox is disabled.
 * @param theme - Active Latty theme.
 * @returns Label text style object.
 */
export function createCheckboxLabelStyle(size: CheckboxSize, disabled: boolean, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    fontSize: s.fontSize,
    lineHeight: s.lineHeight,
    fontFamily: theme.typography.fontFamily,
    color: disabled ? theme.semantic.text.disabled : theme.semantic.text.default
  };
}
