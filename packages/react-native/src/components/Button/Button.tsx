import { useMemo } from 'react';
import { Pressable, Text, ActivityIndicator } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import { getButtonColors, getSizeStyle, createButtonContainerStyle, createButtonLabelStyle } from './Button.styles';
import type { ButtonProps } from './Button.types';

/**
 * Renders a themed button with variant colors, optional icons, and loading state.
 * Uses Pressable for press feedback with style delegation to Button.styles.
 * @param props - Button configuration.
 * @returns Styled Pressable button element.
 */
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
  const labelStyle = useMemo(() => createButtonLabelStyle(colors, sizeStyle, theme), [colors, sizeStyle, theme]);
  const isDisabled = disabled || loading;

  return (
    <Pressable
      disabled={isDisabled}
      style={({ pressed }) => [
        createButtonContainerStyle(colors, sizeStyle, theme, pressed, isDisabled, fullWidth),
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
          {typeof children === 'string' ? <Text style={labelStyle}>{children}</Text> : children}
          {iconEnd && <LattyIcon name={iconEnd} size={sizeStyle.iconSize} color={colors.text} />}
        </>
      )}
    </Pressable>
  );
}
