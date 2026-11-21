import type { ViewStyle } from 'react-native';

/** Background appearance of the app bar. */
export type AppBarBackground = 'primary' | 'surface' | 'transparent';

/** Size variant controlling the app bar height. */
export type AppBarSize = 'sm' | 'md' | 'lg';

/** Props for the {@link AppBar} component. */
export interface AppBarProps {
  /** Title text displayed in the center or start. */
  title?: string;
  /** Whether the title is centered. Defaults to `false` (start-aligned). */
  centerTitle?: boolean;
  /** Background appearance. Defaults to `"primary"`. */
  background?: AppBarBackground;
  /** Size variant. Defaults to `"md"`. */
  size?: AppBarSize;
  /** Content rendered at the leading position (e.g., back button). */
  leading?: React.ReactNode;
  /** Content rendered at the trailing position (e.g., action icons). */
  trailing?: React.ReactNode;
  /** Whether to show a bottom border. Defaults to `true`. */
  bordered?: boolean;
  /** Whether to show an elevation shadow. Defaults to `false`. */
  elevated?: boolean;
  /** Additional style applied to the app bar container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
