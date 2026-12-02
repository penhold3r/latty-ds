import { useMemo } from 'react';
import { Image, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import {
  getAvatarBgColor,
  getAvatarTextColor,
  getInitials,
  createAvatarContainerStyle,
  createAvatarImageStyle,
  createAvatarInitialsStyle,
  createStatusDotStyle
} from './Avatar.styles';
import type { AvatarProps } from './Avatar.types';

/**
 * Renders a themed avatar with image source, initials fallback, and optional status indicator.
 * Displays the image when `src` is provided, otherwise shows initials derived from `name`.
 * @param props - Avatar configuration.
 * @returns Styled avatar element.
 */
export function Avatar({
  src,
  name,
  size = 'md',
  shape = 'circle',
  color = 'neutral',
  status,
  style,
  testID
}: AvatarProps) {
  const { theme } = useLatty();

  const bgColor = useMemo(() => getAvatarBgColor(color, theme.semantic), [color, theme.semantic]);
  const textColor = useMemo(() => getAvatarTextColor(color, theme.semantic), [color, theme.semantic]);
  const containerStyle = useMemo(
    () => createAvatarContainerStyle(size, shape, bgColor, theme),
    [size, shape, bgColor, theme]
  );
  const imageStyle = useMemo(() => createAvatarImageStyle(size), [size]);
  const initialsStyle = useMemo(() => createAvatarInitialsStyle(size, textColor, theme), [size, textColor, theme]);
  const statusDotStyle = useMemo(
    () => (status ? createStatusDotStyle(size, status, theme.semantic.bg.default) : undefined),
    [status, size, theme.semantic.bg.default]
  );

  const initials = name ? getInitials(name) : '';

  return (
    <View style={style} testID={testID}>
      <View style={containerStyle} accessibilityRole="image" accessibilityLabel={name ?? 'Avatar'}>
        {src ? <Image source={src} style={imageStyle} /> : <Text style={initialsStyle}>{initials}</Text>}
      </View>
      {statusDotStyle && <View style={statusDotStyle} />}
    </View>
  );
}
