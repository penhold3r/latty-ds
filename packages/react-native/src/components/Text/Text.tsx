import { useMemo } from 'react';
import { Text as RNText } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { getVariantStyle, createTextStyles } from './Text.styles';
import type { TextProps, TextColor } from './Text.types';

function resolveColor(color: TextColor, semantic: { text: Record<string, string> }): string | undefined {
  const map: Record<TextColor, string | undefined> = {
    default: semantic.text.default,
    subtle: semantic.text.subtle,
    disabled: semantic.text.disabled,
    primary: semantic.text.primary,
    success: semantic.text.success,
    warning: semantic.text.warning,
    error: semantic.text.error,
    info: semantic.text.info,
    inverse: semantic.text.inverse
  };
  return map[color];
}

export function Text({ variant = 'body', color, weight, align, style, children, ...rest }: TextProps) {
  const { theme } = useLatty();
  const baseStyles = useMemo(() => createTextStyles(theme), [theme]);
  const variantStyle = getVariantStyle(variant);

  const textColor = color ? resolveColor(color, theme.semantic) : undefined;

  return (
    <RNText
      style={[
        baseStyles.base,
        {
          fontSize: variantStyle.fontSize,
          fontWeight: (weight ? String(weight) : variantStyle.fontWeight) as '200' | '400' | '600',
          lineHeight: variantStyle.lineHeight,
          letterSpacing: variantStyle.letterSpacing,
          textTransform: variantStyle.textTransform,
          textAlign: align,
          color: textColor
        },
        style
      ]}
      {...rest}
    >
      {children}
    </RNText>
  );
}
