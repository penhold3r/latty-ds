import type { ViewStyle } from 'react-native';

/** Semantic color variant for the snackbar. */
export type SnackbarVariant = 'default' | 'success' | 'warning' | 'error' | 'info';

/** Props for the {@link Snackbar} component. */
export interface SnackbarProps {
  /** Semantic color variant. Defaults to `"default"`. */
  variant?: SnackbarVariant;
  /** Message text. */
  message: string;
  /** Icon name displayed before the message. */
  icon?: string;
  /** Whether the snackbar is currently visible. */
  visible?: boolean;
  /** Whether a close button is shown. Defaults to `true`. */
  closable?: boolean;
  /** Callback fired when the close button is pressed or auto-dismiss fires. */
  onDismiss?: () => void;
  /** Label for an optional action button. */
  actionLabel?: string;
  /** Callback fired when the action button is pressed. */
  onAction?: () => void;
  /** Additional style applied to the snackbar container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
