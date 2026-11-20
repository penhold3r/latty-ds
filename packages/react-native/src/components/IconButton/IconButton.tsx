import { useMemo } from 'react';
import { Pressable, ActivityIndicator } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import { getButtonColors, getSizeStyle, createIconButtonContainerStyle } from '../Button/Button.styles';
import type { IconButtonProps } from './IconButton.types';

/**
 * Renders a square icon-only button with themed variant colors and loading state.
 * Reuses Button.styles for consistent sizing and color resolution.
 * @param props - Icon button configuration.
 * @returns Styled square Pressable element.
 */
export function IconButton({
  icon,
  variant = 'primary',
  appearance = 'filled',
  size = 'md',
  loading = false,
  disabled = false,
  style,
  accessibilityLabel,
  ...rest
}: IconButtonProps) {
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
      style={({ pressed }) => [createIconButtonContainerStyle(colors, sizeStyle, theme, pressed, isDisabled), style]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator size="small" color={colors.text} />
      ) : (
        <LattyIcon name={icon} size={sizeStyle.iconSize} color={colors.text} />
      )}
    </Pressable>
  );
}
