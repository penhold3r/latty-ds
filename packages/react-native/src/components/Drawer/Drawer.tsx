import { useMemo } from 'react';
import { Modal, Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  createDrawerOverlayStyle,
  createDrawerPanelStyle,
  createDrawerHeaderStyle,
  createDrawerLabelStyle,
  createDrawerBodyStyle
} from './Drawer.styles';
import type { DrawerProps } from './Drawer.types';

/**
 * Renders a slide-in drawer panel from the start or end edge with overlay backdrop.
 * Uses React Native `Modal` for proper layering and back-button dismiss on Android.
 * @param props - Drawer configuration.
 * @returns Drawer overlay and panel element.
 */
export function Drawer({
  open = false,
  onClose,
  anchor = 'start',
  width = 300,
  label,
  closeButton = true,
  children,
  style,
  testID
}: DrawerProps) {
  const { theme } = useLatty();

  const overlayStyle = useMemo(() => createDrawerOverlayStyle(theme), [theme]);
  const panelStyle = useMemo(() => createDrawerPanelStyle(anchor, width, theme), [anchor, width, theme]);
  const headerStyle = useMemo(() => createDrawerHeaderStyle(theme), [theme]);
  const labelStyle = useMemo(() => createDrawerLabelStyle(theme), [theme]);
  const bodyStyle = useMemo(() => createDrawerBodyStyle(theme), [theme]);

  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose} testID={testID}>
      <Pressable style={overlayStyle} onPress={onClose} accessibilityRole="none">
        <View />
      </Pressable>
      <View style={[panelStyle, style]}>
        {(label || closeButton) && (
          <View style={headerStyle}>
            {label ? <Text style={labelStyle}>{label}</Text> : <View style={{ flex: 1 }} />}
            {closeButton && (
              <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Close">
                <LattyIcon name="xmark" size={20} color={theme.semantic.text.muted} />
              </Pressable>
            )}
          </View>
        )}
        <View style={bodyStyle}>{children}</View>
      </View>
    </Modal>
  );
}
