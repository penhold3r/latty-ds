import type { ImageSourcePropType, ViewStyle } from 'react-native';

/** Avatar size controlling dimensions. */
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** Avatar shape. */
export type AvatarShape = 'circle' | 'square';

/** Background color variant for the avatar fallback. */
export type AvatarColor = 'neutral' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

/** Online presence status indicator. */
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away';

/** Props for the {@link Avatar} component. */
export interface AvatarProps {
  /** Image source (URI or require). */
  src?: ImageSourcePropType;
  /** User name for initials fallback and accessibility label. */
  name?: string;
  /** Avatar size. Defaults to `"md"`. */
  size?: AvatarSize;
  /** Avatar shape. Defaults to `"circle"`. */
  shape?: AvatarShape;
  /** Background color variant for initials fallback. Defaults to `"neutral"`. */
  color?: AvatarColor;
  /** Optional status indicator dot. */
  status?: AvatarStatus;
  /** Additional style applied to the avatar container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
