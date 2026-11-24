import { useEffect, useMemo, useRef } from 'react';
import { Animated, LayoutAnimation, Platform, Pressable, UIManager, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  createAccordionContainerStyle,
  createAccordionHeaderStyle,
  createAccordionLabelStyle,
  createAccordionBodyStyle
} from './Accordion.styles';
import type { AccordionProps } from './Accordion.types';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const toggleAnimation = {
  duration: 200,
  update: { type: LayoutAnimation.Types.easeInEaseOut, property: LayoutAnimation.Properties.scaleY },
  create: { type: LayoutAnimation.Types.easeInEaseOut, property: LayoutAnimation.Properties.opacity },
  delete: { type: LayoutAnimation.Types.easeInEaseOut, property: LayoutAnimation.Properties.opacity }
};

/**
 * Renders an expandable/collapsible content panel with animated transitions.
 * @param props - Accordion configuration.
 * @returns Styled accordion element.
 */
export function Accordion({
  label,
  appearance = 'default',
  open = false,
  onToggle,
  disabled = false,
  iconStart,
  children,
  style,
  testID
}: AccordionProps) {
  const { theme } = useLatty();
  const chevronAnim = useRef(new Animated.Value(open ? 1 : 0)).current;
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    LayoutAnimation.configureNext(toggleAnimation);
    Animated.timing(chevronAnim, { toValue: open ? 1 : 0, duration: 200, useNativeDriver: true }).start();
  }, [open, chevronAnim]);

  const containerStyle = useMemo(() => createAccordionContainerStyle(appearance, theme), [appearance, theme]);
  const headerStyle = useMemo(() => createAccordionHeaderStyle(disabled, theme), [disabled, theme]);
  const labelStyle = useMemo(() => createAccordionLabelStyle(theme), [theme]);
  const bodyStyle = useMemo(() => createAccordionBodyStyle(theme), [theme]);

  const chevronRotation = chevronAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });

  return (
    <View style={[containerStyle, style]} testID={testID}>
      <Pressable
        onPress={disabled ? undefined : onToggle}
        disabled={disabled}
        style={headerStyle}
        accessibilityRole="button"
        accessibilityState={{ expanded: open, disabled }}
      >
        {iconStart && <LattyIcon name={iconStart} size={18} color={theme.semantic.text.muted} />}
        <Text style={labelStyle}>{label}</Text>
        <Animated.View style={{ transform: [{ rotate: chevronRotation }] }}>
          <LattyIcon name="caret-down" size={18} color={theme.semantic.text.muted} />
        </Animated.View>
      </Pressable>
      {open && <View style={bodyStyle}>{children}</View>}
    </View>
  );
}
