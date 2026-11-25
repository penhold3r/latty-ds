import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  createAccordionContainerStyle,
  createAccordionHeaderStyle,
  createAccordionLabelStyle,
  createAccordionBodyStyle,
  createAccordionPressedStyle
} from './Accordion.styles';
import type { AccordionProps } from './Accordion.types';

/**
 * Renders an expandable/collapsible content panel with animated height transition.
 * @param props - Accordion configuration.
 * @returns Styled accordion element.
 */
export function Accordion({
  label,
  appearance = 'default',
  open = false,
  onToggle,
  disabled = false,
  uppercase = false,
  iconStart,
  children,
  style,
  testID
}: AccordionProps) {
  const { theme } = useLatty();
  const progress = useRef(new Animated.Value(open ? 1 : 0)).current;
  const [bodyHeight, setBodyHeight] = useState(0);
  const [pressed, setPressed] = useState(false);
  const isFirstRender = useRef(true);
  const duration = theme.duration.moderate;

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    Animated.timing(progress, {
      toValue: open ? 1 : 0,
      duration,
      useNativeDriver: false
    }).start();
  }, [open, progress, duration]);

  const onContentLayout = (e: { nativeEvent: { layout: { height: number } } }) => {
    const h = Math.round(e.nativeEvent.layout.height);
    if (h > bodyHeight) {
      setBodyHeight(h);
    }
  };

  const containerStyle = useMemo(() => createAccordionContainerStyle(appearance, theme), [appearance, theme]);
  const pressedStyle = useMemo(() => createAccordionPressedStyle(appearance, theme), [appearance, theme]);
  const headerStyle = useMemo(() => createAccordionHeaderStyle(disabled, theme), [disabled, theme]);
  const labelStyle = useMemo(() => createAccordionLabelStyle(uppercase, theme), [uppercase, theme]);
  const bodyStyle = useMemo(() => createAccordionBodyStyle(theme), [theme]);

  const chevronRotation = progress.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const chevronColor = pressed ? theme.semantic.text.default : theme.semantic.text.subtle;

  const wrapperStyle =
    bodyHeight > 0
      ? {
          overflow: 'hidden' as const,
          height: progress.interpolate({ inputRange: [0, 1], outputRange: [0, bodyHeight] })
        }
      : { overflow: 'hidden' as const };

  return (
    <View style={[containerStyle, pressed && pressedStyle, style]} testID={testID}>
      <Pressable
        onPress={disabled ? undefined : onToggle}
        onPressIn={disabled ? undefined : () => setPressed(true)}
        onPressOut={() => setPressed(false)}
        disabled={disabled}
        style={headerStyle}
        accessibilityRole="button"
        accessibilityState={{ expanded: open, disabled }}
      >
        {iconStart && <LattyIcon name={iconStart} size={20} color={theme.semantic.text.subtle} />}
        <Text style={labelStyle}>{label}</Text>
        <Animated.View style={{ transform: [{ rotate: chevronRotation }] }}>
          <LattyIcon name="caret-down" size={20} color={chevronColor} />
        </Animated.View>
      </Pressable>
      <Animated.View style={wrapperStyle}>
        <View onLayout={onContentLayout} style={bodyStyle}>
          {children}
        </View>
      </Animated.View>
    </View>
  );
}
