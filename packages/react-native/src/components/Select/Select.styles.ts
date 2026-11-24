import { Platform, type TextStyle, type ViewStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { SelectSize, SelectVariant } from './Select.types';

interface SelectSizeValues {
  height: number;
  fontSize: number;
  labelFontSize: number;
  helperFontSize: number;
  iconSize: number;
  paddingH: number;
}

// Material 3: TextFieldDefaults.MinHeight = 56dp, Body Large 16sp
// Apple HIG: min touch target 44pt, Body 17pt
const SIZE_MAP: Record<SelectSize, SelectSizeValues> =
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

interface SelectColors {
  border: string;
  helperText: string;
}

/**
 * Returns dimension constants for a given select size.
 * @param size - Select size key.
 * @returns Size values.
 */
export function getSelectSizeValues(size: SelectSize) {
  return SIZE_MAP[size];
}

/**
 * Resolves border and helper text colors for a variant.
 * @param variant - Semantic validation variant.
 * @param semantic - Resolved semantic tokens.
 * @returns Color set.
 */
export function getSelectColors(variant: SelectVariant, semantic: SemanticTokens): SelectColors {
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
 * Creates the select trigger row ViewStyle.
 * @param size - Select size key.
 * @param colors - Resolved colors.
 * @param disabled - Whether the select is disabled.
 * @param theme - Active Latty theme.
 * @returns Trigger row style object.
 */
export function createSelectTriggerStyle(
  size: SelectSize,
  colors: SelectColors,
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
    opacity: disabled ? 0.4 : 1
  };
}

/**
 * Creates the select trigger value TextStyle.
 * @param size - Select size key.
 * @param hasValue - Whether a value is selected.
 * @param theme - Active Latty theme.
 * @returns Value text style object.
 */
export function createSelectValueStyle(size: SelectSize, hasValue: boolean, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    flex: 1,
    fontSize: s.fontSize,
    fontFamily: theme.typography.fontFamily,
    color: hasValue ? theme.semantic.text.default : theme.semantic.text.muted
  };
}

/**
 * Creates the select label TextStyle.
 * @param size - Select size key.
 * @param theme - Active Latty theme.
 * @returns Label text style object.
 */
export function createSelectLabelStyle(size: SelectSize, theme: LattyTheme): TextStyle {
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
 * Creates the select helper text TextStyle.
 * @param size - Select size key.
 * @param colors - Resolved colors.
 * @param theme - Active Latty theme.
 * @returns Helper text style object.
 */
export function createSelectHelperStyle(size: SelectSize, colors: SelectColors, theme: LattyTheme): TextStyle {
  const s = SIZE_MAP[size];
  return {
    fontSize: s.helperFontSize,
    fontFamily: theme.typography.fontFamily,
    color: colors.helperText,
    marginTop: 4
  };
}

/**
 * Creates the options list modal container ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Options list container style object.
 */
export function createSelectListStyle(theme: LattyTheme): ViewStyle {
  return {
    backgroundColor: theme.semantic.bg.surface,
    borderRadius: theme.border.radius,
    paddingVertical: theme.spacing['2'],
    maxHeight: 320,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4
  };
}

/**
 * Creates an individual option row ViewStyle.
 * @param selected - Whether the option is currently selected.
 * @param disabled - Whether the option is disabled.
 * @param theme - Active Latty theme.
 * @returns Option row style object.
 */
export function createSelectOptionStyle(selected: boolean, disabled: boolean, theme: LattyTheme): ViewStyle {
  return {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing['3'],
    paddingHorizontal: theme.spacing['4'],
    gap: theme.spacing['3'],
    backgroundColor: selected ? theme.semantic.bg.primarySubtle : 'transparent',
    opacity: disabled ? 0.4 : 1
  };
}

/**
 * Creates the option label TextStyle.
 * @param selected - Whether the option is currently selected.
 * @param theme - Active Latty theme.
 * @returns Option label text style object.
 */
export function createSelectOptionLabelStyle(selected: boolean, theme: LattyTheme): TextStyle {
  return {
    flex: 1,
    fontSize: 15,
    fontWeight: selected ? '600' : '400',
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.default
  };
}

/**
 * Creates the option description TextStyle.
 * @param theme - Active Latty theme.
 * @returns Option description text style object.
 */
export function createSelectOptionDescStyle(theme: LattyTheme): TextStyle {
  return {
    fontSize: 12,
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.muted,
    marginTop: 2
  };
}

/**
 * Creates the group heading TextStyle.
 * @param theme - Active Latty theme.
 * @returns Group heading text style object.
 */
export function createSelectGroupHeadingStyle(theme: LattyTheme): TextStyle {
  return {
    fontSize: 11,
    fontWeight: '600',
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: theme.spacing['4'],
    paddingTop: theme.spacing['3'],
    paddingBottom: theme.spacing['1']
  };
}
