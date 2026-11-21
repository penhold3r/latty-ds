import type { ReactNode } from 'react';
import type { ViewStyle } from 'react-native';

/** Props for the {@link AccordionGroup} component. */
export interface AccordionGroupProps {
  /** Keys of currently expanded accordions. */
  value: string[];
  /** Callback fired when expansion state changes. */
  onValueChange: (value: string[]) => void;
  /** Whether multiple panels can be open simultaneously. Defaults to `false`. */
  multiple?: boolean;
  /** Accordion children. */
  children: ReactNode;
  /** Additional style applied to the container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}

/** Context value provided to child accordions. */
export interface AccordionGroupContextValue {
  /** Currently expanded keys. */
  value: string[];
  /** Toggle a key's expanded state. */
  toggle: (key: string) => void;
}
