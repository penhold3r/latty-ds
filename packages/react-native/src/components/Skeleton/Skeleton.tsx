import { useMemo } from 'react';
import { View } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { createSkeletonStyle } from './Skeleton.styles';
import type { SkeletonProps } from './Skeleton.types';

/**
 * Renders a skeleton placeholder shape used as a loading indicator.
 * Supports text lines, circles, and rectangles with themed colors.
 * @param props - Skeleton configuration.
 * @returns Styled skeleton placeholder element.
 */
export function Skeleton({ shape = 'rect', width, height, style, testID }: SkeletonProps) {
  const { theme } = useLatty();
  const skeletonStyle = useMemo(() => createSkeletonStyle(shape, width, height, theme), [shape, width, height, theme]);

  return <View style={[skeletonStyle, style]} accessibilityRole="none" testID={testID} />;
}
