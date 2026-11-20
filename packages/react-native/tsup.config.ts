import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts', 'src/tokens/index.ts'],
  format: ['esm', 'cjs'],
  clean: true,
  external: ['react', 'react/jsx-runtime', 'react-native', 'react-native-svg', '@latty-ds/icons', '@latty-ds/tokens'],
  outExtension({ format }) {
    return { js: format === 'cjs' ? '.cjs' : '.js' };
  }
});
