import type { TextStyle, ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { LinkSize, LinkUnderline } from './Link.types';

const SIZE_MAP: Record<LinkSize, { fontSize: number; iconSize: number }> = {
  sm: { fontSize: 13, iconSize: 14 },
  md: { fontSize: 15, iconSize: 16 },
  lg: { fontSize: 17, iconSize: 18 }
};

/**
 * Returns dimension constants for a given link size.
 * @param size - Link size key.
 * @returns Size values.
 */
export function getLinkSizeValues(size: LinkSize) {
  return SIZE_MAP[size];
}

/**
 * Creates the link container ViewStyle.
 * @returns Container style object.
 */
export function createLinkContainerStyle(): ViewStyle {
  return {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  };
}

/**
 * Creates the link text TextStyle.
 * @param size - Link size key.
 * @param underline - Underline mode.
 * @param disabled - Whether the link is disabled.
 * @param theme - Active Latty theme.
 * @returns Text style object.
 */
export function createLinkTextStyle(
  size: LinkSize,
  underline: LinkUnderline,
  disabled: boolean,
  theme: LattyTheme
): TextStyle {
  const s = SIZE_MAP[size];
  return {
    fontSize: s.fontSize,
    fontFamily: theme.typography.fontFamily,
    color: disabled ? theme.semantic.text.muted : theme.semantic.interactive.primaryBg,
    textDecorationLine: underline === 'always' ? 'underline' : 'none',
    opacity: disabled ? theme.state.disabledOpacity : 1
  };
}
