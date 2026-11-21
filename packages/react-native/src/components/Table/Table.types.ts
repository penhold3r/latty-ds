import type { ReactNode } from 'react';
import type { ViewStyle } from 'react-native';

/** Density variant affecting row padding. */
export type TableDensity = 'compact' | 'normal' | 'comfortable';

/** Sort direction for a column. */
export type SortDirection = 'asc' | 'desc';

/** Cell content alignment. */
export type CellAlign = 'left' | 'center' | 'right';

/** Current sort state. */
export interface SortState {
  /** Column key being sorted. */
  key: string;
  /** Sort direction. */
  direction: SortDirection;
}

/** Column definition for the table. */
export interface TableColumn<T = Record<string, unknown>> {
  /** Unique key to access the data value. */
  key: string;
  /** Header label text. */
  label: string;
  /** Whether this column is sortable. Defaults to `false`. */
  sortable?: boolean;
  /** Fixed width for the column. */
  width?: number;
  /** Minimum width for the column. */
  minWidth?: number;
  /** Cell content alignment. Defaults to `"left"`. */
  align?: CellAlign;
  /** Custom cell renderer. */
  renderCell?: (value: unknown, row: T, index: number) => ReactNode;
}

/** Props for the {@link Table} component. */
export interface TableProps<T = Record<string, unknown>> {
  /** Column definitions. */
  columns: TableColumn<T>[];
  /** Row data array. */
  data: T[];
  /** Density variant. Defaults to `"normal"`. */
  density?: TableDensity;
  /** Whether alternate rows have a subtle background. Defaults to `false`. */
  striped?: boolean;
  /** Whether cells have visible borders. Defaults to `false`. */
  bordered?: boolean;
  /** Whether the table shows a loading spinner. Defaults to `false`. */
  loading?: boolean;
  /** Message shown when data is empty. Defaults to `"No data available"`. */
  emptyMessage?: string;
  /** Current sort state. */
  sort?: SortState;
  /** Callback fired when a sortable column header is tapped. */
  onSortChange?: (sort: SortState) => void;
  /** Callback fired when a row is tapped. */
  onRowPress?: (row: T, index: number) => void;
  /** Key extractor for row identity. Uses index if not provided. */
  rowKey?: keyof T | ((row: T, index: number) => string);
  /** Additional style applied to the container. */
  style?: ViewStyle;
  /** Test identifier for end-to-end testing. */
  testID?: string;
}
