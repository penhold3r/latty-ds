import { Platform, type TextStyle, type ViewStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { TextfieldVariant, TextfieldSize } from './Textfield.types';

interface TextfieldColors {
  border: string;
  borderFocused: string;
  bg: string;
  text: string;
  placeholder: string;
  label: string;
  helperText: string;
  icon: string;
  variantIcon: string;
}

interface SizeValues {
  height: number;
  paddingHorizontal: number;
  fontSize: number;
  lineHeight: number;
  labelFontSize: number;
  helperFontSize: number;
  iconSize: number;
}

// Material 3: TextFieldDefaults.MinHeight = 56dp, Body Large 16sp
//   Source: androidx compose/material3 TextFieldDefaults.kt
// Apple HIG: min touch target 44pt, Body 17pt
//   Source: developer.apple.com/design/human-interface-guidelines/text-fields
const SIZE_MAP: Record<TextfieldSize, SizeValues> =
  Platform.OS === 'ios'
    ? {
        sm: {
          height: 36,
          paddingHorizontal: 12,
          fontSize: 15,
          lineHeight: 20,
          labelFontSize: 13,
          helperFontSize: 12,
          iconSize: 18
        },
        md: {
          height: 44,
          paddingHorizontal: 16,
          fontSize: 17,
          lineHeight: 22,
          labelFontSize: 15,
          helperFontSize: 13,
          iconSize: 20
        },
        lg: {
          height: 50,
          paddingHorizontal: 16,
          fontSize: 17,
          lineHeight: 22,
          labelFontSize: 15,
          helperFontSize: 13,
          iconSize: 22
        }
      }
    : {
        sm: {
          height: 44,
          paddingHorizontal: 12,
          fontSize: 14,
          lineHeight: 20,
          labelFontSize: 12,
          helperFontSize: 12,
          iconSize: 18
        },
        md: {
          height: 56,
          paddingHorizontal: 16,
          fontSize: 16,
          lineHeight: 24,
          labelFontSize: 14,
          helperFontSize: 12,
          iconSize: 20
        },
        lg: {
          height: 64,
          paddingHorizontal: 16,
          fontSize: 16,
          lineHeight: 24,
          labelFontSize: 14,
          helperFontSize: 12,
          iconSize: 24
        }
      };

/**
 * Resolves the color set for a textfield based on variant and semantic tokens.
 * @param variant - Validation state variant.
 * @param semantic - Resolved semantic tokens from the active theme.
 * @returns Color set for the textfield in default and focused states.
 */
export function getTextfieldColors(variant: TextfieldVariant, semantic: SemanticTokens): TextfieldColors {
  const variantBorderMap: Record<TextfieldVariant, string> = {
    default: semantic.border.input,
    success: semantic.border.success,
    warning: semantic.border.warning,
    error: semantic.border.error
  };

  const variantFocusMap: Record<TextfieldVariant, string> = {
    default: semantic.border.focus,
    success: semantic.border.successStrong,
    warning: semantic.border.warningStrong,
    error: semantic.border.errorStrong
  };

  const helperColorMap: Record<TextfieldVariant, string> = {
    default: semantic.text.subtle,
    success: semantic.text.success,
    warning: semantic.text.warning,
    error: semantic.text.error
  };

  const variantIconMap: Record<TextfieldVariant, string> = {
    default: 'transparent',
    success: semantic.interactive.successBg,
    warning: semantic.interactive.warningBg,
    error: semantic.interactive.errorBg
  };

  return {
    border: variantBorderMap[variant],
    borderFocused: variantFocusMap[variant],
    bg: semantic.bg.subtle,
    text: semantic.text.default,
    placeholder: semantic.text.muted,
    label: semantic.text.subtle,
    helperText: helperColorMap[variant],
    icon: semantic.text.muted,
    variantIcon: variantIconMap[variant]
  };
}

/**
 * Returns the dimension constants for a given textfield size.
 * @param size - Textfield size key.
 * @returns Height, padding, font size, and icon size values.
 */
export function getTextfieldSizeValues(size: TextfieldSize) {
  return SIZE_MAP[size];
}

/**
 * Creates the outer container ViewStyle for the textfield.
 * @returns Outer wrapper style object.
 */
export function createTextfieldWrapperStyle(): ViewStyle {
  return {
    gap: 4
  };
}

/**
 * Creates the input row ViewStyle containing the TextInput and optional icons.
 * @param colors - Resolved textfield colors.
 * @param size - Textfield size key.
 * @param focused - Whether the field is currently focused.
 * @param disabled - Whether the field is disabled.
 * @param theme - Active Latty theme.
 * @returns Input row container style object.
 */
export function createInputRowStyle(
  colors: TextfieldColors,
  size: TextfieldSize,
  focused: boolean,
  disabled: boolean,
  theme: LattyTheme
): ViewStyle {
  const s = SIZE_MAP[size];
  return {
    flexDirection: 'row',
    alignItems: 'center',
    height: s.height,
    paddingHorizontal: focused ? s.paddingHorizontal - 1 : s.paddingHorizontal,
    borderRadius: theme.border.radius,
    borderWidth: focused ? 2 : 1,
    borderColor: focused ? colors.borderFocused : colors.border,
    backgroundColor: colors.bg,
    gap: 8,
    opacity: disabled ? theme.state.disabledOpacity : 1
  };
}

/**
 * Creates the TextInput style.
 * @param colors - Resolved textfield colors.
 * @param size - Textfield size key.
 * @param theme - Active Latty theme.
 * @returns TextInput style object.
 */
export function createInputStyle(colors: TextfieldColors, size: TextfieldSize, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    flex: 1,
    fontSize: s.fontSize,
    lineHeight: s.lineHeight,
    fontFamily: theme.typography.fontFamily,
    color: colors.text,
    padding: 0
  };
}

/**
 * Creates the label TextStyle displayed above the input.
 * @param colors - Resolved textfield colors.
 * @param size - Textfield size key.
 * @param theme - Active Latty theme.
 * @returns Label text style object.
 */
export function createLabelStyle(colors: TextfieldColors, size: TextfieldSize, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    fontSize: s.labelFontSize,
    lineHeight: s.labelFontSize + 4,
    fontFamily: theme.typography.fontFamily,
    fontWeight: '500',
    color: colors.label
  };
}

/**
 * Creates the helper text TextStyle displayed below the input.
 * @param colors - Resolved textfield colors.
 * @param size - Textfield size key.
 * @param theme - Active Latty theme.
 * @returns Helper text style object.
 */
export function createHelperTextStyle(colors: TextfieldColors, size: TextfieldSize, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    fontSize: s.helperFontSize,
    lineHeight: s.helperFontSize + 4,
    fontFamily: theme.typography.fontFamily,
    color: colors.helperText
  };
}
