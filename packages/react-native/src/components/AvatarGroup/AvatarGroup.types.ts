import type { ReactNode } from 'react';
import type { ViewStyle } from 'react-native';
import type { AvatarSize, AvatarShape } from '../Avatar/Avatar.types';

/** Props for the {@link AvatarGroup} component. */
export interface AvatarGroupProps {
  /** Avatar children. */
  children: ReactNode;
  /** Size applied to all avatars in the group. Defaults to `"md"`. */
  size?: AvatarSize;
  /** Shape applied to all avatars in the group. Defaults to `"circle"`. */
  shape?: AvatarShape;
  /** Maximum visible avatars before showing overflow count. */
  max?: number;
  /** Additional style applied to the container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
