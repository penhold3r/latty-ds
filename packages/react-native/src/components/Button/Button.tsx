import { useMemo } from 'react';
import { Pressable, Text, ActivityIndicator } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import { getButtonColors, getSizeStyle } from './Button.styles';
import type { ButtonProps } from './Button.types';

export function Button({
  variant = 'primary',
  appearance = 'filled',
  size = 'md',
  loading = false,
  fullWidth = false,
  disabled = false,
  iconStart,
  iconEnd,
  style,
  children,
  ...rest
}: ButtonProps) {
  const { theme } = useLatty();

  const colors = useMemo(
    () => getButtonColors(variant, appearance, theme.semantic),
    [variant, appearance, theme.semantic]
  );

  const sizeStyle = useMemo(() => getSizeStyle(size, theme), [size, theme]);

  const isDisabled = disabled || loading;

  return (
    <Pressable
      disabled={isDisabled}
      style={({ pressed }) => [
        {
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
          minWidth: 88
        },
        fullWidth && { width: '100%' },
        style
      ]}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator size="small" color={colors.text} />
      ) : (
        <>
          {iconStart && <LattyIcon name={iconStart} size={sizeStyle.iconSize} color={colors.text} />}
          {typeof children === 'string' ? (
            <Text
              style={{
                color: colors.text,
                fontSize: sizeStyle.fontSize,
                fontFamily: theme.typography.fontFamily,
                fontWeight: '400',
                lineHeight: sizeStyle.height
              }}
            >
              {children}
            </Text>
          ) : (
            children
          )}
          {iconEnd && <LattyIcon name={iconEnd} size={sizeStyle.iconSize} color={colors.text} />}
        </>
      )}
    </Pressable>
  );
}
