import { Platform, type TextStyle, type ViewStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { ComboboxSize, ComboboxVariant } from './Combobox.types';

interface ComboboxSizeValues {
  height: number;
  fontSize: number;
  labelFontSize: number;
  helperFontSize: number;
  iconSize: number;
  paddingH: number;
}

// Material 3: TextFieldDefaults.MinHeight = 56dp, Body Large 16sp
// Apple HIG: min touch target 44pt, Body 17pt
const SIZE_MAP: Record<ComboboxSize, ComboboxSizeValues> =
  Platform.OS === 'ios'
    ? {
        sm: { height: 36, fontSize: 15, labelFontSize: 13, helperFontSize: 12, iconSize: 18, paddingH: 12 },
        md: { height: 44, fontSize: 17, labelFontSize: 15, helperFontSize: 13, iconSize: 20, paddingH: 16 },
        lg: { height: 50, fontSize: 17, labelFontSize: 15, helperFontSize: 13, iconSize: 22, paddingH: 16 }
      }
    : {
        sm: { height: 44, fontSize: 14, labelFontSize: 12, helperFontSize: 12, iconSize: 18, paddingH: 12 },
        md: { height: 56, fontSize: 16, labelFontSize: 14, helperFontSize: 12, iconSize: 20, paddingH: 16 },
        lg: { height: 64, fontSize: 16, labelFontSize: 14, helperFontSize: 12, iconSize: 24, paddingH: 16 }
      };

interface ComboboxColors {
  border: string;
  helperText: string;
}

/**
 * Returns dimension constants for a given combobox size.
 * @param size - Combobox size key.
 * @returns Size values.
 */
export function getComboboxSizeValues(size: ComboboxSize) {
  return SIZE_MAP[size];
}

/**
 * Resolves border and helper text colors for a variant.
 * @param variant - Semantic validation variant.
 * @param semantic - Resolved semantic tokens.
 * @returns Color set.
 */
export function getComboboxColors(variant: ComboboxVariant, semantic: SemanticTokens): ComboboxColors {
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
 * Creates the combobox trigger row ViewStyle.
 * @param size - Combobox size key.
 * @param colors - Resolved colors.
 * @param disabled - Whether the combobox is disabled.
 * @param theme - Active Latty theme.
 * @returns Trigger row style object.
 */
export function createComboboxTriggerStyle(
  size: ComboboxSize,
  colors: ComboboxColors,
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
    backgroundColor: theme.semantic.bg.subtle,
    gap: 8,
    opacity: disabled ? theme.state.disabledOpacity : 1
  };
}

/**
 * Creates the combobox trigger value TextStyle.
 * @param size - Combobox size key.
 * @param hasValue - Whether a value is selected.
 * @param theme - Active Latty theme.
 * @returns Value text style object.
 */
export function createComboboxValueStyle(size: ComboboxSize, hasValue: boolean, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    flex: 1,
    fontSize: s.fontSize,
    fontFamily: theme.typography.fontFamily,
    color: hasValue ? theme.semantic.text.default : theme.semantic.text.muted
  };
}

/**
 * Creates the combobox label TextStyle.
 * @param size - Combobox size key.
 * @param theme - Active Latty theme.
 * @returns Label text style object.
 */
export function createComboboxLabelStyle(size: ComboboxSize, theme: LattyTheme): TextStyle {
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
 * Creates the combobox helper text TextStyle.
 * @param size - Combobox size key.
 * @param colors - Resolved colors.
 * @param theme - Active Latty theme.
 * @returns Helper text style object.
 */
export function createComboboxHelperStyle(size: ComboboxSize, colors: ComboboxColors, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    fontSize: s.helperFontSize,
    fontFamily: theme.typography.fontFamily,
    color: colors.helperText,
    marginTop: 4
  };
}

/**
 * Creates the search input TextStyle inside the modal.
 * @param theme - Active Latty theme.
 * @returns Search input style object.
 */
export function createComboboxSearchStyle(theme: LattyTheme): TextStyle {
  return {
    fontSize: 15,
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.default,
    paddingHorizontal: theme.spacing['4'],
    paddingVertical: theme.spacing['3'],
    borderBottomWidth: 1,
    borderBottomColor: theme.semantic.border.subtle
  };
}

/**
 * Creates the "no results" message TextStyle.
 * @param theme - Active Latty theme.
 * @returns No results text style object.
 */
export function createComboboxNoResultsStyle(theme: LattyTheme): TextStyle {
  return {
    fontSize: 14,
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.muted,
    textAlign: 'center',
    paddingVertical: theme.spacing['4']
  };
}

/**
 * Creates the "create new" row TextStyle.
 * @param theme - Active Latty theme.
 * @returns Create row text style object.
 */
export function createComboboxCreateStyle(theme: LattyTheme): TextStyle {
  return {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.interactive.primaryBg,
    paddingHorizontal: theme.spacing['4'],
    paddingVertical: theme.spacing['3']
  };
}
