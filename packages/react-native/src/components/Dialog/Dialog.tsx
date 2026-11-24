import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Modal, Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  createDialogPanelStyle,
  createDialogHeaderStyle,
  createDialogHeadingStyle,
  createDialogBodyStyle
} from './Dialog.styles';
import type { DialogProps } from './Dialog.types';

/**
 * Renders a modal dialog with backdrop, animated enter/exit, and optional close button.
 * @param props - Dialog configuration.
 * @returns Styled dialog modal element.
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
  const [visible, setVisible] = useState(open);
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (open) {
      setVisible(true);
      Animated.timing(anim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true
      }).start();
    } else {
      Animated.timing(anim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true
      }).start(({ finished }) => {
        if (finished) setVisible(false);
      });
    }
  }, [open, anim]);

  const panelStyle = useMemo(() => createDialogPanelStyle(size, theme), [size, theme]);
  const headerStyle = useMemo(() => createDialogHeaderStyle(theme), [theme]);
  const headingStyle = useMemo(() => createDialogHeadingStyle(theme), [theme]);
  const bodyStyle = useMemo(() => createDialogBodyStyle(theme), [theme]);

  const handleBackdropPress = useCallback(() => {
    if (closeOnBackdropPress) onClose?.();
  }, [closeOnBackdropPress, onClose]);

  const backdropOpacity = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.5]
  });

  const panelTranslateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [16, 0]
  });

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose} testID={testID}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Animated.View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: '#000',
            opacity: backdropOpacity
          }}
        />
        <Pressable
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
          onPress={handleBackdropPress}
          accessibilityRole="none"
        />
        <Animated.View style={[panelStyle, { opacity: anim, transform: [{ translateY: panelTranslateY }] }, style]}>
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
          <View style={bodyStyle}>{children}</View>
        </Animated.View>
      </View>
    </Modal>
  );
}
