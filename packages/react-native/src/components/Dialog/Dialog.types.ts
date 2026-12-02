import type { ViewStyle } from 'react-native';

/** Size variant controlling the dialog width. */
export type DialogSize = 'sm' | 'md' | 'lg' | 'xl' | 'fullscreen';

/** Props for the {@link Dialog} component. */
export interface DialogProps {
  /** Whether the dialog is visible. */
  open?: boolean;
  /** Dialog heading text. */
  heading?: string;
  /** Width variant. Defaults to `"md"`. */
  size?: DialogSize;
  /** Whether to show a close button. Defaults to `true`. */
  closeButton?: boolean;
  /** Whether tapping the backdrop dismisses the dialog. Defaults to `true`. */
  closeOnBackdropPress?: boolean;
  /** Callback fired when the dialog is dismissed. */
  onClose?: () => void;
  /** Content rendered inside the dialog body. */
  children: React.ReactNode;
  /** Additional style applied to the dialog container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
