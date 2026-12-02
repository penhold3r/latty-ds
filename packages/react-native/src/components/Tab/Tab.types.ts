import type { ViewStyle } from 'react-native';

/** Visual appearance of the tab group. */
export type TabAppearance = 'default' | 'pills';

/** Tab group size controlling height and font size. */
export type TabSize = 'sm' | 'md' | 'lg';

/** Props for the {@link TabGroup} component. */
export interface TabGroupProps {
  /** Currently active tab value. */
  value?: string;
  /** Callback fired when the active tab changes. */
  onValueChange?: (value: string) => void;
  /** Visual appearance. Defaults to `"default"`. */
  appearance?: TabAppearance;
  /** Tab size. Defaults to `"md"`. */
  size?: TabSize;
  /** Additional style applied to the tab bar container. */
  style?: ViewStyle;
  /** Tab children. */
  children?: React.ReactNode;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}

/** Props for the {@link Tab} component. */
export interface TabProps {
  /** Value that identifies this tab. */
  value: string;
  /** Tab label text. */
  label: string;
  /** Icon name displayed before the label. */
  icon?: string;
  /** Whether the tab is disabled. */
  disabled?: boolean;
  /** Additional style applied to the tab. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
