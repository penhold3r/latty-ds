import type { TextStyle, ViewStyle } from 'react-native';
import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { ButtonVariant, ButtonAppearance, ButtonSize } from './Button.types';

/** Resolved color set for a button's variant and appearance combination. */
export interface ButtonColors {
  /** Background color in the default state. */
  bg: string;
  /** Label and icon color. */
  text: string;
  /** Border color (`"transparent"` when no border is shown). */
  border: string;
  /** Background color in the pressed/active state. */
  activeBg: string;
}

/**
 * Resolves the color set for a button based on its variant and appearance.
 * @param variant - Semantic color variant.
 * @param appearance - Visual appearance (filled, outlined, ghost).
 * @param semantic - Resolved semantic tokens from the active theme.
 * @returns Color set for the button.
 */
export function getButtonColors(
  variant: ButtonVariant,
  appearance: ButtonAppearance,
  semantic: SemanticTokens
): ButtonColors {
  if (appearance === 'filled') {
    const bgKey = `${variant}Bg` as keyof SemanticTokens['interactive'];
    const activeKey = `${variant}BgActive` as keyof SemanticTokens['interactive'];
    const textKey = `on${variant[0].toUpperCase()}${variant.slice(1)}` as keyof SemanticTokens['text'];
    return {
      bg: semantic.interactive[bgKey],
      text: semantic.text[textKey],
      border: 'transparent',
      activeBg: semantic.interactive[activeKey]
    };
  }

  const textKey = variant as keyof SemanticTokens['text'];
  const borderKey = variant === 'neutral' ? 'strong' : (`${variant}Strong` as keyof SemanticTokens['border']);
  const subtleBgKey = variant === 'neutral' ? 'subtle' : (`${variant}Subtle` as keyof SemanticTokens['bg']);

  if (appearance === 'outlined') {
    return {
      bg: 'transparent',
      text: semantic.text[textKey],
      border: semantic.border[borderKey],
      activeBg: semantic.bg[subtleBgKey]
    };
  }

  return {
    bg: 'transparent',
    text: semantic.text[textKey],
    border: 'transparent',
    activeBg: semantic.bg[subtleBgKey]
  };
}

const SIZE_MAP: Record<ButtonSize, { height: number; paddingHorizontal: number; fontSize: number; iconSize: number }> =
  {
    sm: { height: 32, paddingHorizontal: 12, fontSize: 14, iconSize: 16 },
    md: { height: 40, paddingHorizontal: 16, fontSize: 16, iconSize: 20 },
    lg: { height: 48, paddingHorizontal: 20, fontSize: 17, iconSize: 20 }
  };

/** Resolved size dimensions for a button including computed gap and radius. */
export interface ButtonSizeStyle {
  /** Button height in pixels. */
  height: number;
  /** Horizontal padding in pixels. */
  paddingHorizontal: number;
  /** Label font size in pixels. */
  fontSize: number;
  /** Icon dimensions in pixels. */
  iconSize: number;
  /** Gap between icon and label in pixels. */
  gap: number;
  /** Border radius in pixels. */
  borderRadius: number;
}

/**
 * Resolves the size dimensions for a button including theme-derived gap and radius.
 * @param size - Button size key.
 * @param theme - Active Latty theme.
 * @returns Resolved size dimensions.
 */
export function getSizeStyle(size: ButtonSize, theme: LattyTheme): ButtonSizeStyle {
  const s = SIZE_MAP[size];
  return {
    ...s,
    gap: theme.spacing['2'],
    borderRadius: theme.border.radius
  };
}

/**
 * Creates the container ViewStyle for a Button.
 * @param colors - Resolved button colors.
 * @param sizeStyle - Resolved size dimensions.
 * @param theme - Active Latty theme.
 * @param pressed - Whether the button is currently pressed.
 * @param isDisabled - Whether the button is disabled.
 * @param fullWidth - Whether the button stretches to full width.
 * @returns Container style object.
 */
export function createButtonContainerStyle(
  colors: ButtonColors,
  sizeStyle: ButtonSizeStyle,
  theme: LattyTheme,
  pressed: boolean,
  isDisabled: boolean,
  fullWidth: boolean
): ViewStyle {
  return {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: sizeStyle.height,
    paddingHorizontal: sizeStyle.paddingHorizontal,
    borderRadius: sizeStyle.borderRadius,
    backgroundColor: pressed ? colors.activeBg : colors.bg,
    borderWidth: colors.border !== 'transparent' ? theme.border.width : 0,
    borderColor: colors.border,
    gap: sizeStyle.gap,
    opacity: isDisabled ? 0.6 : 1,
    minWidth: 88,
    ...(fullWidth && { width: '100%' })
  };
}

/**
 * Creates the label TextStyle for a Button.
 * @param colors - Resolved button colors.
 * @param sizeStyle - Resolved size dimensions.
 * @param theme - Active Latty theme.
 * @returns Label text style object.
 */
export function createButtonLabelStyle(colors: ButtonColors, sizeStyle: ButtonSizeStyle, theme: LattyTheme): TextStyle {
  return {
    color: colors.text,
    fontSize: sizeStyle.fontSize,
    fontFamily: theme.typography.fontFamily,
    fontWeight: '400',
    lineHeight: sizeStyle.height
  };
}

/**
 * Creates the container ViewStyle for an IconButton (square button).
 * @param colors - Resolved button colors.
 * @param sizeStyle - Resolved size dimensions.
 * @param theme - Active Latty theme.
 * @param pressed - Whether the button is currently pressed.
 * @param isDisabled - Whether the button is disabled.
 * @returns Square container style object.
 */
export function createIconButtonContainerStyle(
  colors: ButtonColors,
  sizeStyle: ButtonSizeStyle,
  theme: LattyTheme,
  pressed: boolean,
  isDisabled: boolean
): ViewStyle {
  return {
    alignItems: 'center',
    justifyContent: 'center',
    width: sizeStyle.height,
    height: sizeStyle.height,
    borderRadius: sizeStyle.borderRadius,
    backgroundColor: pressed ? colors.activeBg : colors.bg,
    borderWidth: colors.border !== 'transparent' ? theme.border.width : 0,
    borderColor: colors.border,
    opacity: isDisabled ? 0.6 : 1
  };
}
