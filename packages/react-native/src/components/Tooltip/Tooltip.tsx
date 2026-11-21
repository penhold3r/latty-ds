import { useMemo } from 'react';
import { View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { createTooltipBubbleStyle, createTooltipTextStyle } from './Tooltip.styles';
import type { TooltipProps } from './Tooltip.types';

/**
 * Renders a tooltip bubble positioned above the wrapped child content.
 * Visibility is controlled externally via the `visible` prop.
 * @param props - Tooltip configuration.
 * @returns Child content with a conditional tooltip overlay.
 */
export function Tooltip({ text, visible = false, children, style, testID }: TooltipProps) {
  const { theme } = useLatty();
  const bubbleStyle = useMemo(() => createTooltipBubbleStyle(theme), [theme]);
  const textStyle = useMemo(() => createTooltipTextStyle(theme), [theme]);

  return (
    <View style={[{ position: 'relative' }, style]} testID={testID}>
      {visible && (
        <View style={bubbleStyle} accessibilityRole="text">
          <Text style={textStyle}>{text}</Text>
        </View>
      )}
      {children}
    </View>
  );
}
