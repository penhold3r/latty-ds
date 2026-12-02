import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, Image, View } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { createImageContainerStyle, createImageStyle, createFallbackStyle, createLoadingStyle } from './Image.styles';
import type { LtImageProps } from './Image.types';

/**
 * Renders an image with loading state, error fallback, aspect ratio
 * control, and responsive sizing.
 * @param props - Image configuration.
 * @returns Styled image with states.
 */
export function LtImage({
  src,
  aspectRatio,
  rounded,
  responsive = false,
  width,
  height,
  fallback,
  alt,
  style,
  testID
}: LtImageProps) {
  const { theme } = useLatty();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const containerStyle = useMemo(
    () => createImageContainerStyle(width, height, aspectRatio, responsive, rounded, theme),
    [width, height, aspectRatio, responsive, rounded, theme]
  );
  const imageStyle = useMemo(() => createImageStyle(), []);
  const fallbackStyle = useMemo(() => createFallbackStyle(theme), [theme]);
  const loadingContainerStyle = useMemo(() => createLoadingStyle(), []);

  const handleLoad = useCallback(() => setLoading(false), []);
  const handleError = useCallback(() => {
    setLoading(false);
    setError(true);
  }, []);

  return (
    <View style={[containerStyle, style]} testID={testID}>
      {!error && (
        <Image
          source={src}
          style={imageStyle}
          resizeMode="cover"
          onLoad={handleLoad}
          onError={handleError}
          accessibilityLabel={alt}
        />
      )}
      {loading && !error && (
        <View style={loadingContainerStyle}>
          <ActivityIndicator size="small" color={theme.semantic.text.muted} />
        </View>
      )}
      {error && fallback && <View style={fallbackStyle}>{fallback}</View>}
    </View>
  );
}
