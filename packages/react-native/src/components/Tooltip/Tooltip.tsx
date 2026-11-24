import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Pressable, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { createTooltipBubbleStyle, createTooltipTextStyle } from './Tooltip.styles';
import type { TooltipProps } from './Tooltip.types';

/**
 * Renders a tooltip popup on long press with animated fade in/out.
 * @param props - Tooltip configuration.
 * @returns Styled tooltip element.
 */
export function Tooltip({ text, visible: controlledVisible, children, style, testID }: TooltipProps) {
  const { theme } = useLatty();
  const [internalVisible, setInternalVisible] = useState(false);
  const anim = useRef(new Animated.Value(0)).current;
  const hideTimer = useRef<ReturnType<typeof setTimeout>>();

  const isVisible = controlledVisible ?? internalVisible;

  useEffect(() => {
    if (isVisible) {
      Animated.timing(anim, { toValue: 1, duration: 150, useNativeDriver: true }).start();
    } else {
      Animated.timing(anim, { toValue: 0, duration: 100, useNativeDriver: true }).start();
    }
  }, [isVisible, anim]);

  const handleLongPress = useCallback(() => {
    if (controlledVisible !== undefined) return;
    setInternalVisible(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setInternalVisible(false), 2000);
  }, [controlledVisible]);

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  const bubbleStyle = useMemo(() => createTooltipBubbleStyle(theme), [theme]);
  const textStyle = useMemo(() => createTooltipTextStyle(theme), [theme]);

  return (
    <Pressable onLongPress={handleLongPress} style={[{ position: 'relative' }, style]} testID={testID}>
      {isVisible && (
        <Animated.View
          style={[
            bubbleStyle,
            {
              opacity: anim,
              transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [4, 0] }) }]
            }
          ]}
          accessibilityRole="text"
          pointerEvents="none"
        >
          <Text style={textStyle}>{text}</Text>
        </Animated.View>
      )}
      {children}
    </Pressable>
  );
}
