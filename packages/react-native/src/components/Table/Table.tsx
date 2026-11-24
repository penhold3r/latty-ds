import { useCallback, useMemo } from 'react';
import { ActivityIndicator, Pressable, ScrollView, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  createTableContainerStyle,
  createHeaderRowStyle,
  createHeaderCellStyle,
  createHeaderLabelStyle,
  createDataRowStyle,
  createDataCellStyle,
  createCellTextStyle,
  createEmptyStyle,
  createEmptyTextStyle,
  createSortIndicatorStyle,
  createLoadingOverlayStyle
} from './Table.styles';
import type { TableColumn, TableProps } from './Table.types';

/**
 * Extracts a unique key for a row.
 * @param row - Row data.
 * @param index - Row index.
 * @param rowKey - Key extractor config.
 * @returns String key.
 */
function extractKey<T>(row: T, index: number, rowKey: TableProps<T>['rowKey']): string {
  if (!rowKey) return String(index);
  if (typeof rowKey === 'function') return rowKey(row, index);
  return String((row as Record<string, unknown>)[rowKey as string] ?? index);
}

/**
 * Renders a data-driven table with horizontal scrolling for wide content.
 * Supports sortable column headers, striped rows, bordered cells, density
 * variants, custom cell renderers, loading overlay, and empty state.
 * @param props - Table configuration.
 * @returns Scrollable table element.
 */
export function Table<T = Record<string, unknown>>({
  columns,
  data,
  density = 'normal',
  striped = false,
  bordered = false,
  loading = false,
  emptyMessage = 'No data available',
  sort,
  onSortChange,
  onRowPress,
  rowKey,
  style,
  testID
}: TableProps<T>) {
  const { theme } = useLatty();

  const containerStyle = useMemo(() => createTableContainerStyle(theme), [theme]);
  const headerRowStyle = useMemo(() => createHeaderRowStyle(bordered, theme), [bordered, theme]);
  const emptyContainerStyle = useMemo(() => createEmptyStyle(), []);
  const emptyTextStyle = useMemo(() => createEmptyTextStyle(theme), [theme]);
  const loadingStyle = useMemo(() => createLoadingOverlayStyle(theme), [theme]);

  const handleSort = useCallback(
    (col: TableColumn<T>) => {
      if (!col.sortable || !onSortChange) return;
      const direction = sort?.key === col.key && sort.direction === 'asc' ? 'desc' : 'asc';
      onSortChange({ key: col.key, direction });
    },
    [sort, onSortChange]
  );

  const sortedData = useMemo(() => {
    if (!sort) return data;
    const col = columns.find((c) => c.key === sort.key);
    if (!col) return data;
    return [...data].sort((a, b) => {
      const av = (a as Record<string, unknown>)[col.key];
      const bv = (b as Record<string, unknown>)[col.key];
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      const cmp =
        typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : String(av).localeCompare(String(bv), undefined, { numeric: true });
      return sort.direction === 'asc' ? cmp : -cmp;
    });
  }, [data, columns, sort]);

  return (
    <View style={[containerStyle, style]} testID={testID}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ minWidth: '100%', flexDirection: 'column' }}
      >
        {/* Header */}
        <View style={headerRowStyle} accessibilityRole="none">
          {columns.map((col, ci) => {
            const cellStyle = createHeaderCellStyle(
              density,
              col.width,
              col.minWidth,
              bordered && ci < columns.length - 1,
              theme
            );
            const labelStyle = createHeaderLabelStyle(col.align, theme);
            const isActive = sort?.key === col.key;
            const sortStyle = createSortIndicatorStyle(isActive, theme);

            return (
              <Pressable
                key={col.key}
                style={cellStyle}
                onPress={col.sortable ? () => handleSort(col) : undefined}
                disabled={!col.sortable}
                accessibilityRole={col.sortable ? 'button' : 'none'}
                accessibilityLabel={col.sortable ? `Sort by ${col.label}` : col.label}
              >
                <Text style={labelStyle}>{col.label}</Text>
                {col.sortable && (
                  <LattyIcon
                    name={isActive && sort!.direction === 'desc' ? 'arrow-down' : 'arrow-up'}
                    size={14}
                    color={sortStyle.color}
                  />
                )}
              </Pressable>
            );
          })}
        </View>

        {/* Body */}
        {sortedData.length === 0 && !loading ? (
          <View style={emptyContainerStyle}>
            <Text style={emptyTextStyle}>{emptyMessage}</Text>
          </View>
        ) : (
          sortedData.map((row, ri) => {
            const key = extractKey(row, ri, rowKey);
            const rowStyle = createDataRowStyle(ri, striped, bordered, theme);
            const rowContent = (
              <View style={rowStyle} key={key}>
                {columns.map((col, ci) => {
                  const cellStyle = createDataCellStyle(
                    density,
                    col.width,
                    col.minWidth,
                    bordered && ci < columns.length - 1,
                    theme
                  );
                  const textStyle = createCellTextStyle(col.align, theme);
                  const value = (row as Record<string, unknown>)[col.key];

                  return (
                    <View key={col.key} style={cellStyle}>
                      {col.renderCell ? (
                        col.renderCell(value, row, ri)
                      ) : (
                        <Text style={textStyle}>{value != null ? String(value) : ''}</Text>
                      )}
                    </View>
                  );
                })}
              </View>
            );

            if (onRowPress) {
              return (
                <Pressable key={key} onPress={() => onRowPress(row, ri)} accessibilityRole="button">
                  {rowContent}
                </Pressable>
              );
            }

            return rowContent;
          })
        )}
      </ScrollView>

      {loading && (
        <View style={loadingStyle}>
          <ActivityIndicator color={theme.semantic.interactive.primaryBg} />
        </View>
      )}
    </View>
  );
}
