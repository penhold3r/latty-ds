import { useMemo } from 'react';
import type { ViewProps } from 'react-native';
import { Svg, Path, Circle, Rect, Line, Polyline, G, Polygon, Ellipse } from 'react-native-svg';
import type { LattyIconName } from '@latty-ds/icons/data';
import { lattyIcons } from '@latty-ds/icons/data';
import { useLatty } from '../provider/LattyProvider';
import { parseSvg, type SvgNode } from './svg-parser';

export interface LattyIconProps extends ViewProps {
  name: LattyIconName;
  size?: number;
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

function resolveAttrs(attrs: Record<string, string>, color: string): Record<string, string> {
  const resolved: Record<string, string> = {};
  for (const [key, value] of Object.entries(attrs)) {
    resolved[key] = value === 'currentColor' ? color : value;
  }
  return resolved;
}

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
