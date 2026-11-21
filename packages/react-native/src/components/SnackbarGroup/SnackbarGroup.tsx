import { useCallback, useEffect, useMemo, useRef } from 'react';
import { View } from 'react-native';
import { Snackbar } from '../Snackbar';
import { createSnackbarGroupContainerStyle } from './SnackbarGroup.styles';
import type { SnackbarGroupProps } from './SnackbarGroup.types';

const DEFAULT_DURATION = 4000;

/**
 * Manages a queue of snackbar notifications, showing up to `maxVisible`
 * at a time with auto-dismiss support.
 * @param props - SnackbarGroup configuration.
 * @returns Stacked snackbar container.
 */
export function SnackbarGroup({ entries, onDismiss, maxVisible = 1, style, testID }: SnackbarGroupProps) {
  const containerStyle = useMemo(() => createSnackbarGroupContainerStyle(), []);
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
    };
  }, [visible, onDismiss]);

  if (visible.length === 0) return null;

  return (
    <View style={[containerStyle, style]} testID={testID} pointerEvents="box-none">
      {visible.map((entry) => (
        <Snackbar
          key={entry.key}
          message={entry.message}
          variant={entry.variant}
          icon={entry.icon}
          visible
          actionLabel={entry.actionLabel}
          onAction={entry.onAction}
          onDismiss={() => dismiss(entry.key)}
        />
      ))}
    </View>
  );
}
