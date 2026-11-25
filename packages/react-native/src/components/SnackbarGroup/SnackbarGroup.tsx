import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Animated, View } from 'react-native';
import { useLatty } from '../../provider/LattyProvider';
import { Snackbar } from '../Snackbar';
import { createSnackbarGroupContainerStyle } from './SnackbarGroup.styles';
import type { SnackbarGroupProps, SnackbarEntry } from './SnackbarGroup.types';

const DEFAULT_DURATION = 4000;
const SLIDE_DISTANCE = 8;

/**
 * Wraps a Snackbar with a fade+slide-up enter animation.
 * @param props - Entry data, dismiss callback, and animation duration.
 * @returns Animated snackbar element.
 */
function AnimatedEntry({
  entry,
  onDismiss,
  duration
}: {
  entry: SnackbarEntry;
  onDismiss: (key: string) => void;
  duration: number;
}) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration,
      useNativeDriver: true
    }).start();
  }, [anim, duration]);

  const translateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [SLIDE_DISTANCE, 0]
  });

  return (
    <Animated.View style={{ opacity: anim, transform: [{ translateY }], alignSelf: 'stretch' }}>
      <Snackbar
        message={entry.message}
        variant={entry.variant}
        icon={entry.icon}
        closable={entry.closable}
        visible
        actionLabel={entry.actionLabel}
        onAction={entry.onAction}
        onDismiss={() => onDismiss(entry.key)}
      />
    </Animated.View>
  );
}

/**
 * Manages a queue of snackbar notifications with animated entry and auto-dismiss.
 * @param props - SnackbarGroup configuration.
 * @returns Stacked snackbar container, or null when empty.
 */
export function SnackbarGroup({ entries, onDismiss, maxVisible = 1, style, testID }: SnackbarGroupProps) {
  const { theme } = useLatty();
  const containerStyle = useMemo(() => createSnackbarGroupContainerStyle(theme), [theme]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const visible = entries.slice(0, maxVisible);

  const dismiss = useCallback(
    (key: string) => {
      const timer = timersRef.current.get(key);
      if (timer) {
        clearTimeout(timer);
        timersRef.current.delete(key);
      }
      onDismiss(key);
    },
    [onDismiss]
  );

  useEffect(() => {
    for (const entry of visible) {
      const duration = entry.duration ?? DEFAULT_DURATION;
      if (duration > 0 && !timersRef.current.has(entry.key)) {
        const timer = setTimeout(() => {
          timersRef.current.delete(entry.key);
          onDismiss(entry.key);
        }, duration);
        timersRef.current.set(entry.key, timer);
      }
    }

    return () => {
      for (const timer of timersRef.current.values()) {
        clearTimeout(timer);
      }
      timersRef.current.clear();
    };
  }, [visible, onDismiss]);

  if (visible.length === 0) return null;

  return (
    <View style={[containerStyle, style]} pointerEvents="box-none" testID={testID}>
      {visible.map((entry) => (
        <AnimatedEntry key={entry.key} entry={entry} onDismiss={dismiss} duration={theme.duration.moderate} />
      ))}
    </View>
  );
}
