import type { TextStyle, ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';

/**
 * Creates the tooltip bubble ViewStyle.
 * @param theme - Active Latty theme.
 * @returns Tooltip bubble style object.
 */
export function createTooltipBubbleStyle(theme: LattyTheme): ViewStyle {
  return {
    position: 'absolute',
    bottom: '100%',
    alignSelf: 'center',
    backgroundColor: theme.semantic.bg.inverse,
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginBottom: 4,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3
  };
}

/**
 * Creates the tooltip text TextStyle.
 * @param theme - Active Latty theme.
 * @returns Tooltip text style object.
 */
export function createTooltipTextStyle(theme: LattyTheme): TextStyle {
  return {
    fontSize: 13,
    fontFamily: theme.typography.fontFamily,
    color: theme.semantic.text.inverse
  };
}
