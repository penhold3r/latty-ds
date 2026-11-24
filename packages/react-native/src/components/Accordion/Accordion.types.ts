import type { ViewStyle } from 'react-native';

/** Visual appearance of the accordion. */
export type AccordionAppearance = 'default' | 'filled' | 'outlined' | 'clean';

/** Props for the {@link Accordion} component. */
export interface AccordionProps {
  /** Header label text. */
  label: string;
  /** Visual appearance variant. Defaults to `"default"`. */
  appearance?: AccordionAppearance;
  /** Whether the panel is expanded. */
  open?: boolean;
  /** Callback fired when the header is pressed. */
  onToggle?: () => void;
  /** Whether the accordion is disabled. */
  disabled?: boolean;
  /** Renders the header label in small caps with wider letter spacing. */
  uppercase?: boolean;
  /** Icon name displayed before the label. */
  iconStart?: string;
  /** Collapsible content. */
  children: React.ReactNode;
  /** Additional style applied to the accordion container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
