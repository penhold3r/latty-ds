import { useMemo } from 'react';
import { Pressable, ActivityIndicator } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import { getButtonColors, getSizeStyle } from '../Button/Button.styles';
import type { IconButtonProps } from './IconButton.types';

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
      style={({ pressed }) => [
        {
          alignItems: 'center',
          justifyContent: 'center',
          width: sizeStyle.height,
          height: sizeStyle.height,
          borderRadius: sizeStyle.borderRadius,
          backgroundColor: pressed ? colors.activeBg : colors.bg,
          borderWidth: colors.border !== 'transparent' ? theme.border.width : 0,
          borderColor: colors.border,
          opacity: isDisabled ? 0.6 : 1
        },
        style
      ]}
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
