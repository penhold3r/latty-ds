import { useMemo } from 'react';
import { Platform, StatusBar, View, Text } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { getAppBarColors, createAppBarContainerStyle, createAppBarTitleStyle } from './AppBar.styles';
import type { AppBarProps } from './AppBar.types';

/**
 * Returns the top safe-area inset for the status bar.
 * @returns Top inset in pixels.
 */
function getTopInset(): number {
  if (Platform.OS === 'android') return StatusBar.currentHeight ?? 0;
  return 44;
}

/**
 * Renders a top app bar with title, leading, and trailing content.
 * Supports primary, surface, and transparent backgrounds with optional
 * elevation shadow and bottom border.
 * @param props - App bar configuration.
 * @returns Styled app bar element.
 */
export function AppBar({
  title,
  centerTitle = false,
  background = 'primary',
  size = 'md',
  leading,
  trailing,
  bordered = true,
  elevated = false,
  style,
  testID
}: AppBarProps) {
  const { theme } = useLatty();

  const topInset = getTopInset();
  const colors = useMemo(() => getAppBarColors(background, theme), [background, theme]);
  const containerStyle = useMemo(
    () => createAppBarContainerStyle(size, colors, bordered, elevated, topInset, theme),
    [size, colors, bordered, elevated, topInset, theme]
  );
  const titleStyle = useMemo(
    () => createAppBarTitleStyle(size, colors, centerTitle, theme),
    [size, colors, centerTitle, theme]
  );

  const isLargeIOS = Platform.OS === 'ios' && size === 'lg';

  if (isLargeIOS) {
    return (
      <View style={[containerStyle, style]} accessibilityRole="header" testID={testID}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: theme.layout.screenPadding }}>
          {leading && <View>{leading}</View>}
          <View style={{ flex: 1 }} />
          {trailing && <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>{trailing}</View>}
        </View>
        {title && (
          <Text style={titleStyle} numberOfLines={1}>
            {title}
          </Text>
        )}
      </View>
    );
  }

  return (
    <View style={[containerStyle, style]} accessibilityRole="header" testID={testID}>
      {leading && <View>{leading}</View>}
      {title && (
        <Text style={titleStyle} numberOfLines={1}>
          {title}
        </Text>
      )}
      {trailing && <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>{trailing}</View>}
    </View>
  );
}
