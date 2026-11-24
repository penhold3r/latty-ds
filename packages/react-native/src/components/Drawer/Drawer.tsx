import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Modal, Pressable, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  createDrawerPanelStyle,
  createDrawerHeaderStyle,
  createDrawerLabelStyle,
  createDrawerBodyStyle
} from './Drawer.styles';
import type { DrawerProps } from './Drawer.types';

/**
 * Renders a slide-in panel overlay from the screen edge.
 * @param props - Drawer configuration.
 * @returns Styled drawer modal element.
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
  const [visible, setVisible] = useState(open);
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (open) {
      setVisible(true);
      Animated.timing(anim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true
      }).start();
    } else {
      Animated.timing(anim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true
      }).start(({ finished }) => {
        if (finished) setVisible(false);
      });
    }
  }, [open, anim]);

  const panelStyle = useMemo(() => createDrawerPanelStyle(anchor, width, theme), [anchor, width, theme]);
  const headerStyle = useMemo(() => createDrawerHeaderStyle(theme), [theme]);
  const labelStyle = useMemo(() => createDrawerLabelStyle(theme), [theme]);
  const bodyStyle = useMemo(() => createDrawerBodyStyle(theme), [theme]);

  const handleOverlayPress = useCallback(() => {
    onClose?.();
  }, [onClose]);

  const backdropOpacity = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.5]
  });

  const slideFrom = anchor === 'start' ? -width : width;
  const translateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [slideFrom, 0]
  });

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose} testID={testID}>
      <View style={{ flex: 1 }}>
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
          onPress={handleOverlayPress}
          accessibilityRole="none"
        />
        <Animated.View style={[panelStyle, { transform: [{ translateX }] }, style]}>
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
        </Animated.View>
      </View>
    </Modal>
  );
}
