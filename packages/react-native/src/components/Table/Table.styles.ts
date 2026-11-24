import type { TextStyle, ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { CellAlign, TableDensity } from './Table.types';

const DENSITY_PADDING: Record<TableDensity, { v: number; h: number }> = {
  compact: { v: 6, h: 8 },
  normal: { v: 10, h: 12 },
  comfortable: { v: 14, h: 16 }
};

/**
 * Returns cell padding for a density.
 * @param density - Density variant.
 * @returns Vertical and horizontal padding.
 */
export function getCellPadding(density: TableDensity) {
  return DENSITY_PADDING[density];
}

/**
 * Maps a CellAlign to a TextStyle textAlign value.
 * @param align - Cell alignment.
 * @returns TextStyle textAlign.
 */
export function mapAlign(align: CellAlign | undefined): TextStyle['textAlign'] {
  return align ?? 'left';
}

/**
 * Creates the outer table container ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Container style object.
 */
export function createTableContainerStyle(theme: LattyTheme): ViewStyle {
  return {
    width: '100%',
    borderRadius: theme.border.radius,
    overflow: 'hidden',
    backgroundColor: theme.semantic.bg.default
  };
}

/**
 * Creates the header row ViewStyle.
 * @param bordered - Whether borders are visible.
 * @param theme - Active Latty theme.
 * @returns Header row style object.
 */
export function createHeaderRowStyle(bordered: boolean, theme: LattyTheme): ViewStyle {
  return {
    flexDirection: 'row',
    backgroundColor: theme.semantic.bg.subtle,
    borderBottomWidth: 1,
    borderBottomColor: theme.semantic.border.subtle,
    ...(bordered && {
      borderTopWidth: 1,
      borderTopColor: theme.semantic.border.subtle
    })
  };
}

/**
 * Creates a header cell ViewStyle.
 * @param density - Density variant.
 * @param width - Optional fixed width.
 * @param minWidth - Optional minimum width.
 * @param bordered - Whether side borders are visible.
 * @param theme - Active Latty theme.
 * @returns Header cell style object.
 */
export function createHeaderCellStyle(
  density: TableDensity,
  width: number | undefined,
  minWidth: number | undefined,
  bordered: boolean,
  theme: LattyTheme
): ViewStyle {
  const pad = DENSITY_PADDING[density];
  return {
    paddingVertical: pad.v,
    paddingHorizontal: pad.h,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    ...(width != null ? { width } : { width: 0, flexGrow: 1 }),
    ...(minWidth != null && { minWidth }),
    overflow: 'hidden',
    ...(bordered && {
      borderRightWidth: 1,
      borderRightColor: theme.semantic.border.subtle
    })
  };
}

/**
 * Creates the header label TextStyle.
 * @param align - Cell alignment.
 * @param theme - Active Latty theme.
 * @returns Header label style object.
 */
export function createHeaderLabelStyle(align: CellAlign | undefined, theme: LattyTheme): TextStyle {
  return {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    textAlign: mapAlign(align)
  };
}

/**
 * Creates a data row ViewStyle.
 * @param index - Row index.
 * @param striped - Whether striping is active.
 * @param bordered - Whether borders are visible.
 * @param theme - Active Latty theme.
 * @returns Data row style object.
 */
export function createDataRowStyle(index: number, striped: boolean, bordered: boolean, theme: LattyTheme): ViewStyle {
  return {
    flexDirection: 'row',
    backgroundColor: striped && index % 2 === 1 ? theme.semantic.bg.subtle : 'transparent',
    borderBottomWidth: 1,
    borderBottomColor: theme.semantic.border.subtle,
    ...(bordered && {
      borderLeftWidth: 1,
      borderLeftColor: theme.semantic.border.subtle,
      borderRightWidth: 1,
      borderRightColor: theme.semantic.border.subtle
    })
  };
}

/**
 * Creates a data cell ViewStyle.
 * @param density - Density variant.
 * @param width - Optional fixed width.
 * @param minWidth - Optional minimum width.
 * @param bordered - Whether side borders are visible.
 * @param theme - Active Latty theme.
 * @returns Data cell style object.
 */
export function createDataCellStyle(
  density: TableDensity,
  width: number | undefined,
  minWidth: number | undefined,
  bordered: boolean,
  theme: LattyTheme
): ViewStyle {
  const pad = DENSITY_PADDING[density];
  return {
    paddingVertical: pad.v,
    paddingHorizontal: pad.h,
    flexDirection: 'row',
    alignItems: 'center',
    ...(width != null ? { width } : { width: 0, flexGrow: 1 }),
    ...(minWidth != null && { minWidth }),
    overflow: 'hidden',
    ...(bordered && {
      borderRightWidth: 1,
      borderRightColor: theme.semantic.border.subtle
    })
  };
}

/**
 * Creates the cell text TextStyle.
 * @param align - Cell alignment.
 * @param theme - Active Latty theme.
 * @returns Cell text style object.
 */
export function createCellTextStyle(align: CellAlign | undefined, theme: LattyTheme): TextStyle {
  return {
    flex: 1,
    fontSize: 14,
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.default,
    textAlign: mapAlign(align)
  };
}

/**
 * Creates the empty message container ViewStyle.
 * @returns Empty container style object.
 */
export function createEmptyStyle(): ViewStyle {
  return {
    paddingVertical: 32,
    alignItems: 'center'
  };
}

/**
 * Creates the empty message TextStyle.
 * @param theme - Active Latty theme.
 * @returns Empty text style object.
 */
export function createEmptyTextStyle(theme: LattyTheme): TextStyle {
  return {
    fontSize: 14,
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.muted
  };
}

/**
 * Creates the sort indicator TextStyle.
 * @param active - Whether this column is actively sorted.
 * @param theme - Active Latty theme.
 * @returns Sort indicator style object.
 */
export function createSortIndicatorStyle(active: boolean, theme: LattyTheme): TextStyle {
  return {
    fontSize: 10,
    color: active ? theme.semantic.interactive.primaryBg : theme.semantic.text.muted,
    fontWeight: active ? '700' : '400'
  };
}

/**
 * Creates the loading overlay ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Loading overlay style object.
 */
export function createLoadingOverlayStyle(theme: LattyTheme): ViewStyle {
  return {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.semantic.bg.overlay,
    justifyContent: 'center',
    alignItems: 'center'
  };
}
