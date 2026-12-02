import { Children, cloneElement, isValidElement, useMemo } from 'react';
import { View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import {
  createAvatarGroupContainerStyle,
  createAvatarWrapperStyle,
  createOverflowBadgeStyle,
  createOverflowTextStyle
} from './AvatarGroup.styles';
import type { AvatarGroupProps } from './AvatarGroup.types';

/**
 * Renders a horizontal stack of overlapping avatars with an optional
 * overflow counter when the count exceeds `max`.
 * @param props - AvatarGroup configuration.
 * @returns Overlapping avatar row.
 */
export function AvatarGroup({ children, size = 'md', shape = 'circle', max, style, testID }: AvatarGroupProps) {
  const { theme } = useLatty();

  const containerStyle = useMemo(() => createAvatarGroupContainerStyle(), []);

  const items = Children.toArray(children).filter(isValidElement);
  const visible = max != null && max < items.length ? items.slice(0, max) : items;
  const overflowCount = max != null ? Math.max(0, items.length - max) : 0;

  const overflowBadgeStyle = useMemo(() => createOverflowBadgeStyle(size, theme), [size, theme]);
  const overflowTextStyle = useMemo(() => createOverflowTextStyle(size, theme), [size, theme]);

  return (
    <View style={[containerStyle, style]} testID={testID} accessibilityRole="none">
      {visible.map((child, i) => {
        const wrapperStyle = createAvatarWrapperStyle(i, size, theme);
        const cloned = cloneElement(child as React.ReactElement, { size, shape });
        return (
          <View key={(child as React.ReactElement).key ?? i} style={wrapperStyle}>
            {cloned}
          </View>
        );
      })}
      {overflowCount > 0 && (
        <View style={overflowBadgeStyle} accessibilityLabel={`+${overflowCount} more`}>
          <Text style={overflowTextStyle}>+{overflowCount}</Text>
        </View>
      )}
    </View>
  );
}
