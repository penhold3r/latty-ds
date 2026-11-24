import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  const heightAnim = useRef(new Animated.Value(open ? 1 : 0)).current;
  const chevronAnim = useRef(new Animated.Value(open ? 1 : 0)).current;
  const contentHeight = useRef(0);
  const [shouldRender, setShouldRender] = useState(open);
  const [measured, setMeasured] = useState(false);
  const [pressed, setPressed] = useState(false);
  const isFirstRender = useRef(true);
  const pendingOpen = useRef(false);
  const duration = theme.duration.moderate;

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (open) {
      setShouldRender(true);
      pendingOpen.current = true;
      Animated.timing(chevronAnim, { toValue: 1, duration, useNativeDriver: true }).start();
    } else {
      pendingOpen.current = false;
      Animated.parallel([
        Animated.timing(heightAnim, { toValue: 0, duration, useNativeDriver: false }),
        Animated.timing(chevronAnim, { toValue: 0, duration, useNativeDriver: true })
      ]).start(({ finished }) => {
        if (finished) {
          setShouldRender(false);
          setMeasured(false);
        }
      });
    }
  }, [open, heightAnim, chevronAnim, duration]);

  const onContentLayout = useCallback(
    (e: { nativeEvent: { layout: { height: number } } }) => {
      const h = e.nativeEvent.layout.height;
      if (h > 0) {
        contentHeight.current = h;
        if (pendingOpen.current) {
          pendingOpen.current = false;
          heightAnim.setValue(0);
          setMeasured(true);
          Animated.timing(heightAnim, { toValue: 1, duration, useNativeDriver: false }).start();
        } else if (!measured) {
          setMeasured(true);
        }
      }
    },
    [heightAnim, duration, measured]
  );

  const containerStyle = useMemo(() => createAccordionContainerStyle(appearance, theme), [appearance, theme]);
  const pressedStyle = useMemo(() => createAccordionPressedStyle(appearance, theme), [appearance, theme]);
  const headerStyle = useMemo(() => createAccordionHeaderStyle(disabled, theme), [disabled, theme]);
  const labelStyle = useMemo(() => createAccordionLabelStyle(uppercase, theme), [uppercase, theme]);
  const bodyStyle = useMemo(() => createAccordionBodyStyle(theme), [theme]);

  const chevronRotation = chevronAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const chevronColor = pressed ? theme.semantic.text.default : theme.semantic.text.subtle;

  const renderBody = () => {
    if (!shouldRender) return null;

    const inner = (
      <View onLayout={onContentLayout} style={bodyStyle}>
        {children}
      </View>
    );

    if (!measured && !pendingOpen.current) {
      return inner;
    }

    if (!measured && pendingOpen.current) {
      return <View style={{ position: 'absolute', opacity: 0, zIndex: -1 }}>{inner}</View>;
    }

    const animatedHeight = heightAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, contentHeight.current]
    });

    return <Animated.View style={{ height: animatedHeight, overflow: 'hidden' }}>{inner}</Animated.View>;
  };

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
      {renderBody()}
    </View>
  );
}
