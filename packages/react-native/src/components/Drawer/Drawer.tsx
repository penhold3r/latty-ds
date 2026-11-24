import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Modal, Platform, Pressable, StatusBar, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import {
  createDrawerPanelStyle,
  createDrawerHeaderStyle,
  createDrawerLabelStyle,
  createDrawerBodyStyle,
  createDrawerHandleStyle
} from './Drawer.styles';
import type { DrawerProps } from './Drawer.types';

const DEFAULT_SIZE = 300;

/**
 * Returns the top safe-area inset for the status bar.
 * @returns Top inset in pixels.
 */
function getTopInset(): number {
  if (Platform.OS === 'android') {
    return StatusBar.currentHeight ?? 0;
  }
  return 44;
}

/**
 * Renders a slide-in panel overlay from any screen edge.
 * @param props - Drawer configuration.
 * @returns Styled drawer modal element.
 */
export function Drawer({
  open = false,
  onClose,
  anchor = 'start',
  size = DEFAULT_SIZE,
  label,
  closeButton = true,
  children,
  style,
  testID
}: DrawerProps) {
  const { theme } = useLatty();
  const [visible, setVisible] = useState(open);
  const anim = useRef(new Animated.Value(0)).current;
  const isHorizontal = anchor === 'start' || anchor === 'end';
  const topInset = anchor === 'bottom' ? 0 : getTopInset();

  useEffect(() => {
    if (open) {
      setVisible(true);
      Animated.timing(anim, {
        toValue: 1,
        duration: theme.duration.slow,
        useNativeDriver: true
      }).start();
    } else {
      Animated.timing(anim, {
        toValue: 0,
        duration: theme.duration.moderate,
        useNativeDriver: true
      }).start(({ finished }) => {
        if (finished) setVisible(false);
      });
    }
  }, [open, anim, theme.duration.slow, theme.duration.moderate]);

  const panelStyle = useMemo(
    () => createDrawerPanelStyle(anchor, size, topInset, theme),
    [anchor, size, topInset, theme]
  );
  const headerStyle = useMemo(() => createDrawerHeaderStyle(theme), [theme]);
  const labelStyle = useMemo(() => createDrawerLabelStyle(theme), [theme]);
  const bodyStyle = useMemo(() => createDrawerBodyStyle(theme), [theme]);
  const handleStyle = useMemo(() => createDrawerHandleStyle(theme), [theme]);

  const handleOverlayPress = useCallback(() => {
    onClose?.();
  }, [onClose]);

  const backdropOpacity = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.45]
  });

  const getTransform = () => {
    if (isHorizontal) {
      const slideFrom = anchor === 'start' ? -size : size;
      return { translateX: anim.interpolate({ inputRange: [0, 1], outputRange: [slideFrom, 0] }) };
    }
    const panelHeight = anchor === 'top' ? size + topInset : size;
    const slideFrom = anchor === 'top' ? -panelHeight : panelHeight;
    return { translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [slideFrom, 0] }) };
  };

  const transform = getTransform();
  const transformStyle =
    'translateX' in transform
      ? { transform: [{ translateX: transform.translateX }] }
      : { transform: [{ translateY: transform.translateY }] };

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
        <Animated.View style={[panelStyle, transformStyle, style]}>
          {anchor === 'bottom' && <View style={handleStyle} />}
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
