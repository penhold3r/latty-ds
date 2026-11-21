import { useMemo } from 'react';
import type { ViewProps } from 'react-native';
import { Svg, Path, Circle, Rect, Line, Polyline, G, Polygon, Ellipse } from 'react-native-svg';
import type { LattyIconName } from '@latty-ds/icons/data';
import { lattyIcons } from '@latty-ds/icons/data';
import { useLatty } from '../provider/LattyProvider';
import { parseSvg, type SvgNode } from './svg-parser';

/** Props for the {@link LattyIcon} component. */
export interface LattyIconProps extends ViewProps {
  /** Icon name from the Latty icon set. Accepts any string for dynamic use. */
  name: LattyIconName | (string & {});
  /** Icon dimensions in pixels. Defaults to 24. */
  size?: number;
  /** Override color; defaults to the theme's default text color. */
  color?: string;
}

const COMPONENTS: Record<string, React.ComponentType<Record<string, unknown>>> = {
  path: Path,
  circle: Circle,
  rect: Rect,
  line: Line,
  polyline: Polyline,
  g: G,
  polygon: Polygon,
  ellipse: Ellipse
};

/**
 * Replaces `currentColor` references in SVG attributes with the resolved color.
 * @param attrs - Original SVG element attributes.
 * @param color - Resolved color to substitute for `currentColor`.
 * @returns Attributes with color references resolved.
 */
function resolveAttrs(attrs: Record<string, string>, color: string): Record<string, string> {
  const resolved: Record<string, string> = {};
  for (const [key, value] of Object.entries(attrs)) {
    resolved[key] = value === 'currentColor' ? color : value;
  }
  return resolved;
}

/**
 * Recursively renders an {@link SvgNode} tree as react-native-svg elements.
 * @param node - SVG node to render.
 * @param color - Resolved icon color.
 * @param index - Sibling index used as the React key.
 * @returns Rendered react-native-svg element or null.
 */
function renderNode(node: SvgNode, color: string, index: number): React.ReactNode {
  const Component = COMPONENTS[node.tag];
  if (!Component) return null;

  const attrs = resolveAttrs(node.attrs, color);
  const children = node.children.map((child, i) => renderNode(child, color, i));

  return (
    <Component key={index} {...attrs}>
      {children.length > 0 ? children : undefined}
    </Component>
  );
}

/**
 * Renders a Latty design system icon as a react-native-svg element.
 * Parses the icon's SVG markup and resolves colors from the active theme.
 * @param props - Icon configuration.
 * @returns Rendered SVG icon, or null if the icon name is not found.
 */
export function LattyIcon({ name, size = 24, color, style, ...rest }: LattyIconProps) {
  const { theme } = useLatty();
  const resolvedColor = color ?? theme.semantic.text.default;
  const svgString = (lattyIcons as Record<string, string>)[name];

  const nodes = useMemo(() => {
    if (!svgString) return [];
    return parseSvg(svgString);
  }, [svgString]);

  if (!svgString) return null;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style} {...rest}>
      {nodes.map((node, i) => renderNode(node, resolvedColor, i))}
    </Svg>
  );
}
