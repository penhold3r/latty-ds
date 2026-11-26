let _colorScheme: 'light' | 'dark' | null = null;

export function useColorScheme() {
  return _colorScheme;
}

export function __setColorScheme(scheme: 'light' | 'dark' | null) {
  _colorScheme = scheme;
}

export const StyleSheet = {
  create: <T extends Record<string, unknown>>(styles: T): T => styles
};

export const View = 'View';
export const Text = 'Text';
export const TextInput = 'TextInput';
export const Image = 'Image';
export const ScrollView = 'ScrollView';
export const Modal = 'Modal';
export const Pressable = 'Pressable';
export const ActivityIndicator = 'ActivityIndicator';

export const FlatList = 'FlatList';
export const TouchableOpacity = 'TouchableOpacity';

export const Platform = {
  OS: 'android' as 'ios' | 'android',
  select: <T>(specifics: { ios?: T; android?: T; default?: T }): T | undefined =>
    specifics[Platform.OS] ?? specifics.default
};

class AnimatedValue {
  _value: number;
  constructor(value: number) {
    this._value = value;
  }
  setValue(value: number) {
    this._value = value;
  }
  interpolate(config: { inputRange: number[]; outputRange: number[] | string[] }) {
    return config.outputRange[0];
  }
}

export const Animated = {
  Value: AnimatedValue,
  View: 'Animated.View',
  Text: 'Animated.Text',
  timing: () => ({
    start: (cb?: (result: { finished: boolean }) => void) => cb?.({ finished: true })
  }),
  spring: () => ({
    start: (cb?: (result: { finished: boolean }) => void) => cb?.({ finished: true })
  }),
  loop: (animation: { start: (cb?: (result: { finished: boolean }) => void) => void }) => ({
    start: (cb?: (result: { finished: boolean }) => void) => {
      animation.start();
      cb?.({ finished: true });
    },
    stop: () => {}
  }),
  parallel: (animations: { start: (cb?: (result: { finished: boolean }) => void) => void }[]) => ({
    start: (cb?: (result: { finished: boolean }) => void) => {
      animations.forEach((a) => a.start());
      cb?.({ finished: true });
    }
  }),
  sequence: (animations: { start: (cb?: (result: { finished: boolean }) => void) => void }[]) => ({
    start: (cb?: (result: { finished: boolean }) => void) => {
      animations.forEach((a) => a.start());
      cb?.({ finished: true });
    }
  })
};

export const Dimensions = {
  get: () => ({ width: 393, height: 852, scale: 3, fontScale: 1 })
};

export const Linking = {
  openURL: () => Promise.resolve()
};

export const StatusBar = {
  currentHeight: 24
};

export const Easing = {
  bezier: (x1: number, y1: number, x2: number, y2: number) => {
    return (t: number): number => {
      if (t === 0 || t === 1) return t;
      const cx = 3 * x1;
      const bx = 3 * (x2 - x1) - cx;
      const ax = 1 - cx - bx;
      const cy = 3 * y1;
      const by = 3 * (y2 - y1) - cy;
      const ay = 1 - cy - by;
      let guess = t;
      for (let i = 0; i < 8; i++) {
        const xGuess = ((ax * guess + bx) * guess + cx) * guess - t;
        const dxGuess = (3 * ax * guess + 2 * bx) * guess + cx;
        if (Math.abs(dxGuess) < 1e-6) break;
        guess -= xGuess / dxGuess;
      }
      return ((ay * guess + by) * guess + cy) * guess;
    };
  }
};
