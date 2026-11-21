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

export const Linking = {
  openURL: () => Promise.resolve()
};
