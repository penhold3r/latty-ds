import { useCallback, useMemo } from 'react';
import { Linking, Pressable, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { LattyIcon } from '../../icons/LattyIcon';
import { getLinkSizeValues, createLinkContainerStyle, createLinkTextStyle } from './Link.styles';
import type { LinkProps } from './Link.types';

/**
 * Renders a tappable link with optional underline, external icon, and
 * support for both `onPress` callbacks and `href` URLs via `Linking.openURL`.
 * @param props - Link configuration.
 * @returns Pressable link element.
 */
export function Link({
  children,
  onPress,
  href,
  external = false,
  underline = 'always',
  size = 'md',
  disabled = false,
  style,
  containerStyle,
  testID
}: LinkProps) {
  const { theme } = useLatty();

  const sizeValues = useMemo(() => getLinkSizeValues(size), [size]);
  const container = useMemo(() => createLinkContainerStyle(), []);
  const textStyle = useMemo(
    () => createLinkTextStyle(size, underline, disabled, theme),
    [size, underline, disabled, theme]
  );

  const handlePress = useCallback(() => {
    if (onPress) {
      onPress();
    } else if (href) {
      Linking.openURL(href);
    }
  }, [onPress, href]);

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={[container, containerStyle]}
      accessibilityRole="link"
      testID={testID}
    >
      <Text style={[textStyle, style]}>{children}</Text>
      {external && (
        <LattyIcon
          name="open-new-window"
          size={sizeValues.iconSize}
          color={disabled ? theme.semantic.text.muted : theme.semantic.interactive.primaryBg}
        />
      )}
    </Pressable>
  );
}
