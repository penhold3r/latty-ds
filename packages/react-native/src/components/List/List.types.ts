import type { ViewStyle } from 'react-native';

/** List size controlling font and spacing. */
export type ListSize = 'sm' | 'md' | 'lg';

/** Props for the {@link List} component. */
export interface ListProps {
  /** List size. Defaults to `"md"`. */
  size?: ListSize;
  /** Whether to show a divider between items. Defaults to `false`. */
  divider?: boolean;
  /** Additional style applied to the list container. */
  style?: ViewStyle;
  /** ListItem children. */
  children: React.ReactNode;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}

/** Props for the {@link ListItem} component. */
export interface ListItemProps {
  /** Icon name displayed at the start of the item. */
  iconStart?: string;
  /** Icon name displayed at the end of the item. */
  iconEnd?: string;
  /** Whether the item is pressable. */
  clickable?: boolean;
  /** Callback fired when a clickable item is pressed. */
  onPress?: () => void;
  /** Whether the item is disabled. */
  disabled?: boolean;
  /** Additional style applied to the item container. */
  style?: ViewStyle;
  /** Item content. */
  children?: React.ReactNode;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
