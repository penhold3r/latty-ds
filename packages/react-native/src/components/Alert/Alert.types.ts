import type { ViewStyle } from 'react-native';

/** Semantic color variant for the alert. */
export type AlertVariant = 'default' | 'success' | 'warning' | 'error' | 'info';

/** Visual appearance of the alert. */
export type AlertAppearance = 'filled' | 'outlined' | 'solid';

/** Props for the {@link Alert} component. */
export interface AlertProps {
  /** Semantic color variant. Defaults to `"default"`. */
  variant?: AlertVariant;
  /** Visual appearance. Defaults to `"filled"`. */
  appearance?: AlertAppearance;
  /** Bold heading displayed above the body content. */
  heading?: string;
  /** Icon name displayed at the start of the alert. */
  icon?: string;
  /** Whether a close button is shown. Defaults to `false`. */
  closable?: boolean;
  /** Callback fired when the close button is pressed. */
  onClose?: () => void;
  /** Additional style applied to the alert container. */
  style?: ViewStyle;
  /** Alert body content. */
  children?: React.ReactNode;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
