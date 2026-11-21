import type { TextStyle, ViewStyle } from 'react-native';

/** Controls when the underline is visible. */
export type LinkUnderline = 'always' | 'none';

/** Size variant for the link. */
export type LinkSize = 'sm' | 'md' | 'lg';

/** Props for the {@link Link} component. */
export interface LinkProps {
  /** Link text content. */
  children: React.ReactNode;
  /** Callback fired when the link is pressed. */
  onPress?: () => void;
  /** URL to open when pressed (uses `Linking.openURL`). Ignored if `onPress` is provided. */
  href?: string;
  /** Whether the link points to an external resource. Shows a trailing icon when true. */
  external?: boolean;
  /** Controls underline visibility. Defaults to `"always"`. */
  underline?: LinkUnderline;
  /** Size variant. Defaults to `"md"`. */
  size?: LinkSize;
  /** Whether the link is disabled. */
  disabled?: boolean;
  /** Additional style applied to the text. */
  style?: TextStyle;
  /** Additional style applied to the container. */
  containerStyle?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
