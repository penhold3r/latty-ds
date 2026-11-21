import { useMemo } from 'react';
import { Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  getSnackbarColors,
  createSnackbarContainerStyle,
  createSnackbarMessageStyle,
  createSnackbarActionStyle
} from './Snackbar.styles';
import type { SnackbarProps } from './Snackbar.types';

/**
 * Renders a themed snackbar notification with message, optional icon, action button, and close button.
 * Controlled visibility — the consumer manages show/hide via the `visible` prop.
 * @param props - Snackbar configuration.
 * @returns Styled snackbar element, or null when not visible.
 */
export function Snackbar({
  variant = 'default',
  message,
  icon,
  visible = true,
  closable = true,
  onDismiss,
  actionLabel,
  onAction,
  style,
  testID
}: SnackbarProps) {
  const { theme } = useLatty();

  const colors = useMemo(() => getSnackbarColors(variant, theme.semantic), [variant, theme.semantic]);
  const containerStyle = useMemo(() => createSnackbarContainerStyle(colors, theme), [colors, theme]);
  const messageStyle = useMemo(() => createSnackbarMessageStyle(colors, theme), [colors, theme]);
  const actionStyle = useMemo(() => createSnackbarActionStyle(colors, theme), [colors, theme]);

  if (!visible) return null;

  return (
    <View style={[containerStyle, style]} accessibilityRole="alert" testID={testID}>
      {icon && <LattyIcon name={icon} size={20} color={colors.icon} />}
      <Text style={messageStyle}>{message}</Text>
      {actionLabel && (
        <Pressable onPress={onAction} accessibilityRole="button">
          <Text style={actionStyle}>{actionLabel}</Text>
        </Pressable>
      )}
      {closable && (
        <Pressable onPress={onDismiss} accessibilityRole="button" accessibilityLabel="Dismiss">
          <LattyIcon name="xmark" size={18} color={colors.text} />
        </Pressable>
      )}
    </View>
  );
}
