import type { TextStyle, ViewStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { DatePickerSize, DatePickerVariant } from './DatePicker.types';

const SIZE_MAP: Record<
  DatePickerSize,
  {
    height: number;
    fontSize: number;
    labelFontSize: number;
    helperFontSize: number;
    iconSize: number;
    paddingH: number;
  }
> = {
  sm: { height: 36, fontSize: 13, labelFontSize: 12, helperFontSize: 11, iconSize: 16, paddingH: 10 },
  md: { height: 44, fontSize: 15, labelFontSize: 13, helperFontSize: 12, iconSize: 18, paddingH: 12 },
  lg: { height: 52, fontSize: 16, labelFontSize: 14, helperFontSize: 13, iconSize: 20, paddingH: 14 }
};

interface DatePickerColors {
  border: string;
  helperText: string;
}

/**
 * Returns dimension constants for a given date picker size.
 * @param size - Date picker size key.
 * @returns Size values.
 */
export function getDatePickerSizeValues(size: DatePickerSize) {
  return SIZE_MAP[size];
}

/**
 * Resolves border and helper text colors for a variant.
 * @param variant - Semantic validation variant.
 * @param semantic - Resolved semantic tokens.
 * @returns Color set.
 */
export function getDatePickerColors(variant: DatePickerVariant, semantic: SemanticTokens): DatePickerColors {
  if (variant === 'default') {
    return { border: semantic.border.input, helperText: semantic.text.muted };
  }
  const borderKey = `${variant}Strong` as keyof SemanticTokens['border'];
  return {
    border: semantic.border[borderKey] ?? semantic.border.input,
    helperText: semantic.text[variant as keyof SemanticTokens['text']] ?? semantic.text.muted
  };
}

/**
 * Creates the date picker input row ViewStyle.
 * @param size - Date picker size key.
 * @param colors - Resolved colors.
 * @param disabled - Whether the picker is disabled.
 * @param theme - Active Latty theme.
 * @returns Input row style object.
 */
export function createDatePickerInputStyle(
  size: DatePickerSize,
  colors: DatePickerColors,
  disabled: boolean,
  theme: LattyTheme
): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    flexDirection: 'row',
    alignItems: 'center',
    height: s.height,
    paddingHorizontal: s.paddingH,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: theme.border.radius,
    backgroundColor: theme.semantic.bg.default,
    gap: 8,
    opacity: disabled ? theme.state.disabledOpacity : 1
  };
}

/**
 * Creates the date picker value TextStyle.
 * @param size - Date picker size key.
 * @param hasValue - Whether a date is currently selected.
 * @param theme - Active Latty theme.
 * @returns Value text style object.
 */
export function createDatePickerValueStyle(size: DatePickerSize, hasValue: boolean, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    flex: 1,
    fontSize: s.fontSize,
    fontFamily: theme.typography.fontFamily,
    color: hasValue ? theme.semantic.text.default : theme.semantic.text.muted
  };
}

/**
 * Creates the date picker label TextStyle.
 * @param size - Date picker size key.
 * @param theme - Active Latty theme.
 * @returns Label text style object.
 */
export function createDatePickerLabelStyle(size: DatePickerSize, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    fontSize: s.labelFontSize,
    fontWeight: '500',
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.default,
    marginBottom: 4
  };
}

/**
 * Creates the date picker helper text TextStyle.
 * @param size - Date picker size key.
 * @param colors - Resolved colors.
 * @param theme - Active Latty theme.
 * @returns Helper text style object.
 */
export function createDatePickerHelperStyle(
  size: DatePickerSize,
  colors: DatePickerColors,
  theme: LattyTheme
): TextStyle {
  const s = SIZE_MAP[size];
  return {
    fontSize: s.helperFontSize,
    fontFamily: theme.typography.fontFamily,
    color: colors.helperText,
    marginTop: 4
  };
}

/**
 * Creates the modal backdrop ViewStyle for the calendar popup.
 * @param theme - Active Latty theme.
 * @returns Backdrop style object.
 */
export function createDatePickerBackdropStyle(theme: LattyTheme): ViewStyle {
  return {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.semantic.bg.overlay,
    padding: theme.spacing['4']
  };
}
