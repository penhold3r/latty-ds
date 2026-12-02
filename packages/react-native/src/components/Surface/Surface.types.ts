import type { ViewProps } from 'react-native';

/** Elevation level controlling shadow depth (0 = flat, 5 = maximum). */
export type SurfaceElevation = 0 | 1 | 2 | 3 | 4 | 5;

/** Visual appearance of the surface container. */
export type SurfaceAppearance = 'filled' | 'outlined';

/** Props for the {@link Surface} component. */
export interface SurfaceProps extends ViewProps {
  /** Shadow elevation level. Defaults to 0. */
  elevation?: SurfaceElevation;
  /** Visual appearance. Defaults to `"filled"`. */
  appearance?: SurfaceAppearance;
  /** Content rendered inside the surface. */
  children?: React.ReactNode;
}
