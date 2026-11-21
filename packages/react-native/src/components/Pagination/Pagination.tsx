import { useCallback, useMemo } from 'react';
import { Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  getPaginationSizeValues,
  createPaginationContainerStyle,
  createPaginationButtonStyle,
  createPaginationTextStyle
} from './Pagination.styles';
import type { PaginationProps } from './Pagination.types';

/**
 * Builds the page number list with ellipsis placeholders.
 * Shows at most 7 slots: first, last, current, and neighbors.
 * @param page - Current page (1-indexed).
 * @param total - Total number of pages.
 * @returns Array of page numbers or null (representing an ellipsis).
 */
function buildPageList(page: number, total: number): (number | null)[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages: (number | null)[] = [1];

  if (page > 3) pages.push(null);

  const start = Math.max(2, page - 1);
  const end = Math.min(total - 1, page + 1);

  for (let i = start; i <= end; i++) pages.push(i);

  if (page < total - 2) pages.push(null);

  pages.push(total);
  return pages;
}

/**
 * Renders a pagination bar with page numbers and prev/next navigation.
 * @param props - Pagination configuration.
 * @returns Styled pagination element.
 */
export function Pagination({
  page,
  totalPages,
  onPageChange,
  size = 'md',
  disabled = false,
  style,
  testID
}: PaginationProps) {
  const { theme } = useLatty();

  const sizeValues = useMemo(() => getPaginationSizeValues(size), [size]);
  const containerStyle = useMemo(() => createPaginationContainerStyle(theme), [theme]);
  const pageList = useMemo(() => buildPageList(page, totalPages), [page, totalPages]);

  const goPrev = useCallback(() => {
    if (page > 1) onPageChange?.(page - 1);
  }, [page, onPageChange]);

  const goNext = useCallback(() => {
    if (page < totalPages) onPageChange?.(page + 1);
  }, [page, totalPages, onPageChange]);

  const prevStyle = useMemo(
    () => createPaginationButtonStyle(size, false, disabled || page <= 1, theme),
    [size, disabled, page, theme]
  );
  const nextStyle = useMemo(
    () => createPaginationButtonStyle(size, false, disabled || page >= totalPages, theme),
    [size, disabled, page, totalPages, theme]
  );

  return (
    <View style={[containerStyle, style]} accessibilityRole="tablist" testID={testID}>
      <Pressable
        onPress={goPrev}
        disabled={disabled || page <= 1}
        style={prevStyle}
        accessibilityRole="button"
        accessibilityLabel="Previous page"
      >
        <LattyIcon name="nav-arrow-left" size={sizeValues.iconSize} color={theme.semantic.text.default} />
      </Pressable>

      {pageList.map((p, i) => {
        if (p === null) {
          return (
            <Text key={`ellipsis-${i}`} style={{ fontSize: sizeValues.fontSize, color: theme.semantic.text.muted }}>
              ...
            </Text>
          );
        }

        const isActive = p === page;
        const btnStyle = createPaginationButtonStyle(size, isActive, disabled, theme);
        const textStyle = createPaginationTextStyle(size, isActive, theme);

        return (
          <Pressable
            key={p}
            onPress={() => onPageChange?.(p)}
            disabled={disabled || isActive}
            style={btnStyle}
            accessibilityRole="button"
            accessibilityLabel={`Page ${p}`}
            accessibilityState={{ selected: isActive }}
          >
            <Text style={textStyle}>{p}</Text>
          </Pressable>
        );
      })}

      <Pressable
        onPress={goNext}
        disabled={disabled || page >= totalPages}
        style={nextStyle}
        accessibilityRole="button"
        accessibilityLabel="Next page"
      >
        <LattyIcon name="nav-arrow-right" size={sizeValues.iconSize} color={theme.semantic.text.default} />
      </Pressable>
    </View>
  );
}
