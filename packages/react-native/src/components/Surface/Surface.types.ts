import type { ViewProps } from 'react-native';

export type SurfaceElevation = 0 | 1 | 2 | 3 | 4 | 5;

export type SurfaceAppearance = 'filled' | 'outlined';

export interface SurfaceProps extends ViewProps {
  elevation?: SurfaceElevation;
  appearance?: SurfaceAppearance;
  children?: React.ReactNode;
}
