import type { ViewStyle } from 'react-native';

/** A single item in the dropdown menu. */
export interface DropdownItem {
  /** Unique value identifier. */
  value: string;
  /** Display label. */
  label: string;
  /** Icon name displayed before the label. */
  icon?: string;
  /** Whether the item is disabled. */
  disabled?: boolean;
}

/** Props for the {@link Dropdown} component. */
export interface DropdownProps {
  /** Whether the dropdown menu is visible. */
  open?: boolean;
  /** Callback fired when the menu should be dismissed. */
  onClose?: () => void;
  /** Menu items to display. */
  items: DropdownItem[];
  /** Callback fired when an item is selected. */
  onSelect?: (value: string) => void;
  /** Content rendered as the trigger (the element that opens the dropdown). */
  children: React.ReactNode;
  /** Additional style applied to the dropdown container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
