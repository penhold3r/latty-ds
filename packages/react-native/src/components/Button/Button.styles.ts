import type { SemanticTokens } from '../../tokens/semantic';
import type { LattyTheme } from '../../tokens/theme';
import type { ButtonVariant, ButtonAppearance, ButtonSize } from './Button.types';

interface ButtonColors {
  bg: string;
  text: string;
  border: string;
  activeBg: string;
}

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

export function getSizeStyle(size: ButtonSize, theme: LattyTheme) {
  const s = SIZE_MAP[size];
  return {
    height: s.height,
    paddingHorizontal: s.paddingHorizontal,
    fontSize: s.fontSize,
    iconSize: s.iconSize,
    gap: theme.spacing['2'],
    borderRadius: theme.border.radius
  };
}
