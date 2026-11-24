import { Platform, type TextStyle, type ViewStyle } from 'react-native';
import type { LattyTheme } from '../../tokens/theme';
import type { AppBarBackground, AppBarSize } from './AppBar.types';

interface SizeValues {
  height: number;
  fontSize: number;
  paddingH: number;
}

// Material 3 top app bar: Small/CenterAligned 64dp (Title Large 22sp),
//   Medium 112dp (Headline Small 24sp), Large 152dp (Headline Medium 28sp)
//   Source: m3.material.io/components/top-app-bar/specs
// Apple HIG nav bar: standard 44pt (17pt title), large title ~96pt (34pt)
//   Source: developer.apple.com/design/human-interface-guidelines/typography
const SIZE_MAP: Record<AppBarSize, SizeValues> =
  Platform.OS === 'ios'
    ? {
        sm: { height: 44, fontSize: 17, paddingH: 16 },
        md: { height: 44, fontSize: 17, paddingH: 16 },
        lg: { height: 96, fontSize: 34, paddingH: 16 }
      }
    : {
        sm: { height: 64, fontSize: 22, paddingH: 16 },
        md: { height: 64, fontSize: 22, paddingH: 16 },
        lg: { height: 112, fontSize: 28, paddingH: 16 }
      };

/**
 * Returns dimension constants for a given app bar size.
 * @param size - App bar size key.
 * @returns Height, font size, and horizontal padding values.
 */
export function getAppBarSizeValues(size: AppBarSize) {
  return SIZE_MAP[size];
}

interface AppBarColors {
  bg: string;
  text: string;
  border: string;
}

/**
 * Resolves background, text, and border colors for an app bar background.
 * @param background - Background appearance variant.
 * @param theme - Active Latty theme.
 * @returns Resolved color set.
 */
export function getAppBarColors(background: AppBarBackground, theme: LattyTheme): AppBarColors {
  switch (background) {
    case 'primary':
      return {
        bg: theme.semantic.interactive.primaryBg,
        text: theme.semantic.text.onPrimary,
        border: 'transparent'
      };
    case 'surface':
      return {
        bg: theme.semantic.bg.surface,
        text: theme.semantic.text.default,
        border: theme.semantic.border.subtle
      };
    case 'transparent':
      return {
        bg: 'transparent',
        text: theme.semantic.text.default,
        border: 'transparent'
      };
  }
}

/**
 * Creates the app bar container ViewStyle.
 * @param size - App bar size key.
 * @param colors - Resolved app bar colors.
 * @param bordered - Whether to show a bottom border.
 * @param elevated - Whether to show elevation shadow.
 * @param topInset - Safe area top inset for the status bar.
 * @param theme - Active Latty theme.
 * @returns App bar container style object.
 */
export function createAppBarContainerStyle(
  size: AppBarSize,
  colors: AppBarColors,
  bordered: boolean,
  elevated: boolean,
  topInset: number,
  theme: LattyTheme
): ViewStyle {
  const s = SIZE_MAP[size];
  const isLargeIOS = Platform.OS === 'ios' && size === 'lg';
  return {
    flexDirection: isLargeIOS ? 'column' : 'row',
    alignItems: isLargeIOS ? 'stretch' : 'center',
    justifyContent: isLargeIOS ? 'flex-end' : undefined,
    height: s.height + topInset,
    paddingTop: topInset,
    paddingHorizontal: isLargeIOS ? 0 : s.paddingH,
    backgroundColor: colors.bg,
    gap: isLargeIOS ? 0 : theme.spacing['3'],
    ...(bordered &&
      colors.border !== 'transparent' && {
        borderBottomWidth: 1,
        borderBottomColor: colors.border
      }),
    ...(elevated && {
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 3
    })
  };
}

/**
 * Creates the app bar title TextStyle.
 * @param size - App bar size key.
 * @param colors - Resolved app bar colors.
 * @param centerTitle - Whether the title is centered.
 * @param theme - Active Latty theme.
 * @returns Title text style object.
 */
export function createAppBarTitleStyle(
  size: AppBarSize,
  colors: AppBarColors,
  centerTitle: boolean,
  theme: LattyTheme
): TextStyle {
  const s = SIZE_MAP[size];
  const isLargeIOS = Platform.OS === 'ios' && size === 'lg';
  return {
    flex: isLargeIOS ? undefined : 1,
    fontSize: s.fontSize,
    fontWeight: isLargeIOS ? '700' : '600',
    fontFamily: theme.typography.fontFamily,
    color: colors.text,
    textAlign: isLargeIOS ? 'left' : centerTitle ? 'center' : 'left',
    paddingHorizontal: isLargeIOS ? 16 : undefined,
    paddingBottom: isLargeIOS ? 8 : undefined
  };
}
