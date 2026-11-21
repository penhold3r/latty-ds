import { useMemo } from 'react';
import { Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  getAlertColors,
  getDefaultAlertIcon,
  createAlertContainerStyle,
  createAlertHeadingStyle,
  createAlertBodyStyle
} from './Alert.styles';
import type { AlertProps } from './Alert.types';

/**
 * Renders a themed alert banner with icon, heading, body, and optional close button.
 * Uses variant-specific colors and a default icon per variant when none is provided.
 * @param props - Alert configuration.
 * @returns Styled alert element.
 */
export function Alert({
  variant = 'default',
  appearance = 'filled',
  heading,
  icon,
  closable = false,
  onClose,
  style,
  children,
  testID
}: AlertProps) {
  const { theme } = useLatty();

  const colors = useMemo(
    () => getAlertColors(variant, appearance, theme.semantic),
    [variant, appearance, theme.semantic]
  );
  const containerStyle = useMemo(() => createAlertContainerStyle(colors, theme), [colors, theme]);
  const headingStyle = useMemo(
    () => (heading ? createAlertHeadingStyle(colors, theme) : undefined),
    [heading, colors, theme]
  );
  const bodyStyle = useMemo(() => createAlertBodyStyle(colors, theme), [colors, theme]);

  const iconName = icon || getDefaultAlertIcon(variant);

  return (
    <View style={[containerStyle, style]} accessibilityRole="alert" testID={testID}>
      <LattyIcon name={iconName} size={20} color={colors.icon} />
      <View style={{ flex: 1, gap: 2 }}>
        {heading && <Text style={headingStyle}>{heading}</Text>}
        {typeof children === 'string' ? <Text style={bodyStyle}>{children}</Text> : children}
      </View>
      {closable && (
        <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Close">
          <LattyIcon name="xmark" size={18} color={colors.icon} />
        </Pressable>
      )}
    </View>
  );
}
