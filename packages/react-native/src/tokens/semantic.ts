import { buildSemanticTokens, type SemanticTokenMap, type Tokens } from '@latty-ds/tokens/core';
import { buildFromConfig } from './resolve';

/** Fully resolved semantic color tokens organized by role. */
export interface SemanticTokens {
  text: {
    default: string;
    subtle: string;
    muted: string;
    disabled: string;
    inverse: string;
    primary: string;
    secondary: string;
    success: string;
    warning: string;
    error: string;
    info: string;
    neutral: string;
    onPrimary: string;
    onSecondary: string;
    onSuccess: string;
    onWarning: string;
    onError: string;
    onInfo: string;
    onNeutral: string;
  };
  bg: {
    default: string;
    subtle: string;
    surface: string;
    inverse: string;
    overlay: string;
    primary: string;
    primarySubtle: string;
    secondary: string;
    secondarySubtle: string;
    success: string;
    successSubtle: string;
    warning: string;
    warningSubtle: string;
    error: string;
    errorSubtle: string;
    info: string;
    infoSubtle: string;
    neutralSubtle: string;
  };
  border: {
    default: string;
    subtle: string;
    strong: string;
    input: string;
    focus: string;
    primary: string;
    primaryStrong: string;
    secondary: string;
    secondaryStrong: string;
    success: string;
    successStrong: string;
    warning: string;
    warningStrong: string;
    error: string;
    errorStrong: string;
    info: string;
    infoStrong: string;
  };
  interactive: {
    primaryBg: string;
    primaryBgHover: string;
    primaryBgActive: string;
    secondaryBg: string;
    secondaryBgHover: string;
    secondaryBgActive: string;
    neutralBg: string;
    neutralBgHover: string;
    neutralBgActive: string;
    successBg: string;
    successBgHover: string;
    successBgActive: string;
    warningBg: string;
    warningBgHover: string;
    warningBgActive: string;
    errorBg: string;
    errorBgHover: string;
    errorBgActive: string;
    infoBg: string;
    infoBgHover: string;
    infoBgActive: string;
  };
}

/**
 * Resolves a color reference token to its final hex value.
 * @param ref - Color reference string (e.g. "color-primary-500").
 * @param colors - Color palette to look up values from.
 * @returns Resolved hex color string.
 */
function resolveColorRef(ref: string, colors: Record<string, string | Record<string, string>>): string {
  const stripped = ref.replace(/^color-/, '');

  const direct = colors[stripped];
  if (typeof direct === 'string') return direct;

  const lastDash = stripped.lastIndexOf('-');
  if (lastDash === -1) return '#000000';

  const paletteName = stripped.substring(0, lastDash);
  const step = stripped.substring(lastDash + 1);
  const palette = colors[paletteName];
  if (!palette || typeof palette === 'string') return '#000000';

  return palette[step] ?? '#000000';
}

/**
 * Recursively resolves a semantic token reference to a final hex color.
 * @param ref - Token reference key (semantic or color).
 * @param semanticMap - Flat semantic token map for indirect lookups.
 * @param colors - Color palette for terminal color resolution.
 * @returns Resolved hex color string.
 */
function resolveRef(
  ref: string,
  semanticMap: SemanticTokenMap,
  colors: Record<string, string | Record<string, string>>
): string {
  if (ref.startsWith('color-')) return resolveColorRef(ref, colors);
  const fromSemantic = semanticMap[ref];
  if (fromSemantic) return resolveRef(fromSemantic, semanticMap, colors);
  return resolveColorRef(ref, colors);
}

/**
 * Maps a flat semantic token map into a structured SemanticTokens object.
 * @param map - Flat semantic token map from the core pipeline.
 * @param colors - Color palette for resolving token references to hex.
 * @returns Structured semantic tokens organized by role (text, bg, border, interactive).
 */
function buildStructuredSemanticTokens(
  map: SemanticTokenMap,
  colors: Record<string, string | Record<string, string>>
): SemanticTokens {
  const r = (key: string) => resolveRef(map[key], map, colors);

  return {
    text: {
      default: r('text-default'),
      subtle: r('text-subtle'),
      muted: r('text-muted'),
      disabled: r('text-disabled'),
      inverse: r('text-inverse'),
      primary: r('text-primary'),
      secondary: r('text-secondary'),
      success: r('text-success'),
      warning: r('text-warning'),
      error: r('text-error'),
      info: r('text-info'),
      neutral: r('text-neutral'),
      onPrimary: r('text-on-primary'),
      onSecondary: r('text-on-secondary'),
      onSuccess: r('text-on-success'),
      onWarning: r('text-on-warning'),
      onError: r('text-on-error'),
      onInfo: r('text-on-info'),
      onNeutral: r('text-on-neutral')
    },
    bg: {
      default: r('bg-default'),
      subtle: r('bg-subtle'),
      surface: r('bg-surface'),
      inverse: r('bg-inverse'),
      overlay: r('bg-overlay'),
      primary: r('bg-primary'),
      primarySubtle: r('bg-primary-subtle'),
      secondary: r('bg-secondary'),
      secondarySubtle: r('bg-secondary-subtle'),
      success: r('bg-success'),
      successSubtle: r('bg-success-subtle'),
      warning: r('bg-warning'),
      warningSubtle: r('bg-warning-subtle'),
      error: r('bg-error'),
      errorSubtle: r('bg-error-subtle'),
      info: r('bg-info'),
      infoSubtle: r('bg-info-subtle'),
      neutralSubtle: r('bg-neutral-subtle')
    },
    border: {
      default: r('border-default'),
      subtle: r('border-subtle'),
      strong: r('border-strong'),
      input: r('border-input'),
      focus: r('border-focus'),
      primary: r('border-primary'),
      primaryStrong: r('border-primary-strong'),
      secondary: r('border-secondary'),
      secondaryStrong: r('border-secondary-strong'),
      success: r('border-success'),
      successStrong: r('border-success-strong'),
      warning: r('border-warning'),
      warningStrong: r('border-warning-strong'),
      error: r('border-error'),
      errorStrong: r('border-error-strong'),
      info: r('border-info'),
      infoStrong: r('border-info-strong')
    },
    interactive: {
      primaryBg: r('interactive-primary-bg'),
      primaryBgHover: r('interactive-primary-bg-hover'),
      primaryBgActive: r('interactive-primary-bg-active'),
      secondaryBg: r('interactive-secondary-bg'),
      secondaryBgHover: r('interactive-secondary-bg-hover'),
      secondaryBgActive: r('interactive-secondary-bg-active'),
      neutralBg: r('interactive-neutral-bg'),
      neutralBgHover: r('interactive-neutral-bg-hover'),
      neutralBgActive: r('interactive-neutral-bg-active'),
      successBg: r('interactive-success-bg'),
      successBgHover: r('interactive-success-bg-hover'),
      successBgActive: r('interactive-success-bg-active'),
      warningBg: r('interactive-warning-bg'),
      warningBgHover: r('interactive-warning-bg-hover'),
      warningBgActive: r('interactive-warning-bg-active'),
      errorBg: r('interactive-error-bg'),
      errorBgHover: r('interactive-error-bg-hover'),
      errorBgActive: r('interactive-error-bg-active'),
      infoBg: r('interactive-info-bg'),
      infoBgHover: r('interactive-info-bg-hover'),
      infoBgActive: r('interactive-info-bg-active')
    }
  };
}

/**
 * Resolves semantic tokens for both schemes from a pre-built Tokens object.
 * @param tokens - Generated token set containing color palettes.
 * @returns Light and dark semantic token sets.
 */
export function resolveSemanticTokensFrom(tokens: Tokens): { light: SemanticTokens; dark: SemanticTokens } {
  const palettes = tokens.color;
  const lightMap = buildSemanticTokens('light', { palettes });
  const darkMap = buildSemanticTokens('dark', { palettes });

  return {
    light: buildStructuredSemanticTokens(lightMap, palettes),
    dark: buildStructuredSemanticTokens(darkMap, palettes)
  };
}

/**
 * Backward-compatible no-arg resolver: builds default tokens and resolves semantics.
 * @returns Light and dark semantic token sets from the default palette.
 */
export function resolveSemanticTokens(): { light: SemanticTokens; dark: SemanticTokens } {
  const tokens = buildFromConfig();
  return resolveSemanticTokensFrom(tokens);
}
