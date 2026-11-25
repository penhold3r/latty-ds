import type { ViewStyle } from 'react-native';
import type { SnackbarVariant } from '../Snackbar/Snackbar.types';

/** A queued snackbar entry. */
export interface SnackbarEntry {
  /** Unique key for this entry. */
  key: string;
  /** Message text. */
  message: string;
  /** Semantic color variant. */
  variant?: SnackbarVariant;
  /** Icon name. Leave empty for auto (variant icon), set to `"none"` to suppress. */
  icon?: string;
  /** Whether a close button is shown. Defaults to `true`. */
  closable?: boolean;
  /** Action button label. */
  actionLabel?: string;
  /** Action button callback. */
  onAction?: () => void;
  /** Auto-dismiss duration in milliseconds. 0 disables auto-dismiss. */
  duration?: number;
}

/** Props for the {@link SnackbarGroup} component. */
export interface SnackbarGroupProps {
  /** Queue of snackbar entries. */
  entries: SnackbarEntry[];
  /** Callback to remove an entry by key. */
  onDismiss: (key: string) => void;
  /** Maximum simultaneously visible snackbars. Defaults to `1`. */
  maxVisible?: number;
  /** Additional style applied to the container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
