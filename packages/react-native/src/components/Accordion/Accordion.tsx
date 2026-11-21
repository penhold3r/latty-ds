import { useMemo } from 'react';
import { Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  createAccordionContainerStyle,
  createAccordionHeaderStyle,
  createAccordionLabelStyle,
  createAccordionBodyStyle
} from './Accordion.styles';
import type { AccordionProps } from './Accordion.types';

/**
 * Renders a collapsible accordion panel with a header label and expandable body.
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

  const containerStyle = useMemo(() => createAccordionContainerStyle(appearance, theme), [appearance, theme]);
  const headerStyle = useMemo(() => createAccordionHeaderStyle(disabled, theme), [disabled, theme]);
  const labelStyle = useMemo(() => createAccordionLabelStyle(theme), [theme]);
  const bodyStyle = useMemo(() => createAccordionBodyStyle(theme), [theme]);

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
        <LattyIcon name={open ? 'nav-arrow-up' : 'nav-arrow-down'} size={18} color={theme.semantic.text.muted} />
      </Pressable>
      {open && <View style={bodyStyle}>{children}</View>}
    </View>
  );
}
