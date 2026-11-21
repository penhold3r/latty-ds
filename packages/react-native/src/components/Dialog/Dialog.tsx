import { useMemo } from 'react';
import { Modal, Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  createBackdropStyle,
  createDialogPanelStyle,
  createDialogHeaderStyle,
  createDialogHeadingStyle
} from './Dialog.styles';
import type { DialogProps } from './Dialog.types';

/**
 * Renders a modal dialog overlay with heading, close button, and body content.
 * Uses React Native `Modal` for proper layering and back-button handling.
 * @param props - Dialog configuration.
 * @returns Modal dialog element.
 */
export function Dialog({
  open = false,
  heading,
  size = 'md',
  closeButton = true,
  closeOnBackdropPress = true,
  onClose,
  children,
  style,
  testID
}: DialogProps) {
  const { theme } = useLatty();

  const backdropStyle = useMemo(() => createBackdropStyle(theme), [theme]);
  const panelStyle = useMemo(() => createDialogPanelStyle(size, theme), [size, theme]);
  const headerStyle = useMemo(() => createDialogHeaderStyle(), []);
  const headingStyle = useMemo(() => createDialogHeadingStyle(theme), [theme]);

  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose} testID={testID}>
      <Pressable style={backdropStyle} onPress={closeOnBackdropPress ? onClose : undefined} accessibilityRole="none">
        <Pressable style={[panelStyle, style]} onPress={undefined} accessibilityRole="none">
          {(heading || closeButton) && (
            <View style={headerStyle}>
              {heading ? <Text style={headingStyle}>{heading}</Text> : <View style={{ flex: 1 }} />}
              {closeButton && (
                <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Close">
                  <LattyIcon name="xmark" size={20} color={theme.semantic.text.muted} />
                </Pressable>
              )}
            </View>
          )}
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
}
