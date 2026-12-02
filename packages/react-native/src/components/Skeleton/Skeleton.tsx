import { useEffect, useMemo, useRef } from 'react';
import { Animated } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { createSkeletonStyle } from './Skeleton.styles';
import type { SkeletonProps } from './Skeleton.types';

/**
 * Renders a placeholder skeleton with optional pulse animation.
 * @param props - Skeleton configuration.
 * @returns Animated skeleton element.
 */
export function Skeleton({ shape = 'rect', width, height, animated = true, style, testID }: SkeletonProps) {
  const { theme } = useLatty();
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!animated) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 0.4, duration: 750, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 750, useNativeDriver: true })
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [animated, pulse]);

  const skeletonStyle = useMemo(() => createSkeletonStyle(shape, width, height, theme), [shape, width, height, theme]);

  return (
    <Animated.View
      style={[skeletonStyle, animated && { opacity: pulse }, style]}
      accessibilityRole="none"
      testID={testID}
    />
  );
}
