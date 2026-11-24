import type { ViewStyle } from 'react-native';

/** Edge the drawer slides in from. */
export type DrawerAnchor = 'start' | 'end' | 'top' | 'bottom';

/** Props for the {@link Drawer} component. */
export interface DrawerProps {
  /** Whether the drawer is visible. */
  open?: boolean;
  /** Callback fired when the drawer should be dismissed. */
  onClose?: () => void;
  /** Edge to slide in from. Defaults to `"start"` (left in LTR). */
  anchor?: DrawerAnchor;
  /** Panel size in pixels — width for start/end, height for top/bottom. Defaults to `300`. */
  size?: number;
  /** Header label displayed at the top of the drawer. */
  label?: string;
  /** Whether to show a close button. Defaults to `true`. */
  closeButton?: boolean;
  /** Drawer content. */
  children: React.ReactNode;
  /** Additional style applied to the drawer panel. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
