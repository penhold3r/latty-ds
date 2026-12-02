import type { ViewStyle } from 'react-native';

/** Size variant for the pagination controls. */
export type PaginationSize = 'sm' | 'md' | 'lg';

/** Props for the {@link Pagination} component. */
export interface PaginationProps {
  /** Current 1-indexed page number. */
  page: number;
  /** Total number of pages. */
  totalPages: number;
  /** Callback fired when a page is selected. */
  onPageChange?: (page: number) => void;
  /** Size variant. Defaults to `"md"`. */
  size?: PaginationSize;
  /** Whether all controls are disabled. */
  disabled?: boolean;
  /** Additional style applied to the pagination container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
