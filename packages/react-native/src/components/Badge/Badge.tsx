import { useMemo } from 'react';
import { View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import type { SemanticTokens } from '../../tokens/semantic';
import type { BadgeProps, BadgeVariant, BadgeAppearance, BadgeSize } from './Badge.types';

function getBadgeColors(variant: BadgeVariant, appearance: BadgeAppearance, semantic: SemanticTokens) {
  if (appearance === 'filled') {
    const bgKey = `${variant}Subtle` as keyof SemanticTokens['bg'];
    const textKey = variant as keyof SemanticTokens['text'];
    return {
      bg: semantic.bg[bgKey] ?? semantic.bg.primarySubtle,
      text: semantic.text[textKey] ?? semantic.text.primary,
      border: 'transparent'
    };
  }

  const textKey = variant as keyof SemanticTokens['text'];
  const borderKey = variant === 'neutral' ? 'strong' : (`${variant}Strong` as keyof SemanticTokens['border']);
  return {
    bg: 'transparent',
    text: semantic.text[textKey] ?? semantic.text.primary,
    border: semantic.border[borderKey] ?? semantic.border.strong
  };
}

const SIZE_MAP: Record<BadgeSize, { paddingH: number; paddingV: number; fontSize: number; lineHeight: number }> = {
  sm: { paddingH: 6, paddingV: 1, fontSize: 10, lineHeight: 14 },
  md: { paddingH: 8, paddingV: 2, fontSize: 12, lineHeight: 16 },
  lg: { paddingH: 10, paddingV: 3, fontSize: 14, lineHeight: 18 }
};

export function Badge({
  variant = 'primary',
  size = 'md',
  appearance = 'filled',
  style,
  children,
  ...rest
}: BadgeProps) {
  const { theme } = useLatty();

  const colors = useMemo(
    () => getBadgeColors(variant, appearance, theme.semantic),
    [variant, appearance, theme.semantic]
  );

  const s = SIZE_MAP[size];

  return (
    <View
      style={[
        {
          alignSelf: 'flex-start',
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.bg,
          borderRadius: 999,
          paddingHorizontal: s.paddingH,
          paddingVertical: s.paddingV,
          ...(colors.border !== 'transparent' && {
            borderWidth: theme.border.width,
            borderColor: colors.border
          })
        },
        style
      ]}
      {...rest}
    >
      {typeof children === 'string' ? (
        <Text
          style={{
            color: colors.text,
            fontSize: s.fontSize,
            lineHeight: s.lineHeight,
            fontWeight: '600',
            fontFamily: theme.typography.fontFamily
          }}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}
