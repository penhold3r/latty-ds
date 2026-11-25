import { useMemo } from 'react';
import { Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  getSnackbarColors,
  createSnackbarContainerStyle,
  createSnackbarMessageStyle,
  createSnackbarActionStyle,
  createSnackbarCloseStyle
} from './Snackbar.styles';
import type { SnackbarProps, SnackbarVariant } from './Snackbar.types';

const VARIANT_ICON_MAP: Partial<Record<SnackbarVariant, string>> = {
  success: 'check-circle',
  warning: 'warning-triangle',
  error: 'xmark-circle',
  info: 'info-circle'
};

/**
 * Resolves the icon name for a snackbar based on explicit prop or variant.
 * @param icon - Explicit icon name, or `"none"` to suppress.
 * @param variant - Semantic variant for auto-resolution.
 * @returns Resolved icon name, or empty string for no icon.
 */
function resolveIcon(icon: string | undefined, variant: SnackbarVariant): string {
  if (icon === 'none') return '';
  if (icon) return icon;
  if (variant === 'default') return '';
  return VARIANT_ICON_MAP[variant] ?? '';
}

/**
 * Renders a themed snackbar notification with optional icon, action, and close button.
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
  const closeStyle = useMemo(() => createSnackbarCloseStyle(), []);

  const resolvedIcon = resolveIcon(icon, variant);

  if (!visible) return null;

  return (
    <View style={[containerStyle, style]} accessibilityRole="alert" testID={testID}>
      {resolvedIcon !== '' && <LattyIcon name={resolvedIcon} size={18} color={colors.icon} />}
      <Text style={messageStyle}>{message}</Text>
      {actionLabel && (
        <Pressable onPress={onAction} accessibilityRole="button">
          <Text style={actionStyle}>{actionLabel}</Text>
        </Pressable>
      )}
      {closable && (
        <Pressable onPress={onDismiss} accessibilityRole="button" accessibilityLabel="Dismiss" style={closeStyle}>
          <LattyIcon name="xmark" size={18} color={colors.text} />
        </Pressable>
      )}
    </View>
  );
}
