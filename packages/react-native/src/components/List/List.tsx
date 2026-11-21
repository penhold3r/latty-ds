import { Children, createContext, useCallback, useContext, useMemo } from 'react';
import { Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  getListSizeValues,
  createListContainerStyle,
  createListItemRowStyle,
  createListItemTextStyle,
  createListDividerStyle
} from './List.styles';
import type { ListProps, ListItemProps, ListSize } from './List.types';

interface ListContextValue {
  size: ListSize;
  divider: boolean;
  isLast: (index: number) => boolean;
}

const ListContext = createContext<ListContextValue | null>(null);

/**
 * Renders a themed list container that provides size context to child ListItems.
 * Optionally renders dividers between items.
 * @param props - List configuration.
 * @returns Styled list container.
 */
export function List({ size = 'md', divider = false, style, children, testID }: ListProps) {
  const childCount = Children.count(children);
  const isLast = useCallback((index: number) => index >= childCount - 1, [childCount]);
  const ctx = useMemo<ListContextValue>(() => ({ size, divider, isLast }), [size, divider, isLast]);
  const containerStyle = useMemo(() => createListContainerStyle(size), [size]);

  return (
    <ListContext.Provider value={ctx}>
      <View style={[containerStyle, style]} accessibilityRole="list" testID={testID}>
        {children}
      </View>
    </ListContext.Provider>
  );
}

/**
 * Renders a themed list item with optional start/end icons and press handling.
 * When used inside a {@link List}, inherits size and divider settings.
 * @param props - List item configuration.
 * @returns Styled list item element.
 */
export function ListItem({
  iconStart,
  iconEnd,
  clickable = false,
  onPress,
  disabled = false,
  style,
  children,
  testID
}: ListItemProps) {
  const listCtx = useContext(ListContext);
  const { theme } = useLatty();

  const size = listCtx?.size ?? 'md';
  const sizeValues = useMemo(() => getListSizeValues(size), [size]);
  const rowStyle = useMemo(() => createListItemRowStyle(size, disabled, theme), [size, disabled, theme]);
  const textStyle = useMemo(() => createListItemTextStyle(size, theme), [size, theme]);
  const iconColor = theme.semantic.text.muted;

  const content = (
    <>
      {iconStart && <LattyIcon name={iconStart} size={sizeValues.iconSize} color={iconColor} />}
      {typeof children === 'string' ? (
        <Text style={textStyle}>{children}</Text>
      ) : (
        <View style={{ flex: 1 }}>{children}</View>
      )}
      {iconEnd && <LattyIcon name={iconEnd} size={sizeValues.iconSize} color={iconColor} />}
    </>
  );

  const isClickable = clickable || !!onPress;

  if (isClickable) {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={[rowStyle, style]}
        accessibilityRole="button"
        testID={testID}
      >
        {content}
      </Pressable>
    );
  }

  return (
    <View style={[rowStyle, style]} testID={testID}>
      {content}
    </View>
  );
}

/**
 * Renders a horizontal divider line for use between list items.
 * Automatically used by {@link List} when `divider` is enabled.
 * @returns Styled divider view.
 */
export function ListDivider() {
  const { theme } = useLatty();
  const dividerStyle = useMemo(() => createListDividerStyle(theme), [theme]);
  return <View style={dividerStyle} />;
}
