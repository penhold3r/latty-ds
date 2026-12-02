import { useMemo } from 'react';
import { View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { getBadgeColors, createBadgeContainerStyle, createBadgeTextStyle } from './Badge.styles';
import type { BadgeProps } from './Badge.types';

/**
 * Renders a themed pill-shaped badge for status labels and counts.
 * @param props - Badge configuration.
 * @returns Styled pill badge element.
 */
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

  const containerStyle = useMemo(() => createBadgeContainerStyle(colors, size, theme), [colors, size, theme]);
  const textStyle = useMemo(() => createBadgeTextStyle(colors, size, theme), [colors, size, theme]);

  return (
    <View style={[containerStyle, style]} {...rest}>
      {typeof children === 'string' ? <Text style={textStyle}>{children}</Text> : children}
    </View>
  );
}
