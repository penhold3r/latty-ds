export interface SvgNode {
  tag: string;
  attrs: Record<string, string>;
  children: SvgNode[];
}

const SELF_CLOSING_RE = /<(\w+)\s+([^>]*?)\/>/g;
const OPEN_TAG_RE = /<(\w+)\s+([^>]*?)>/g;
const CLOSE_TAG_RE = /<\/(\w+)>/g;
const ATTR_RE = /(\w[\w-]*)="([^"]*)"/g;

function parseAttrs(raw: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  let m: RegExpExecArray | null;
  ATTR_RE.lastIndex = 0;
  while ((m = ATTR_RE.exec(raw))) {
    attrs[m[1]] = m[2];
  }
  return attrs;
}

export function parseSvg(svg: string): SvgNode[] {
  const inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return parseChildren(inner);
}

function parseChildren(html: string): SvgNode[] {
  const nodes: SvgNode[] = [];
  const tokens: Array<{ type: 'self' | 'open' | 'close'; tag: string; attrs: string; index: number }> = [];

  SELF_CLOSING_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = SELF_CLOSING_RE.exec(html))) {
    tokens.push({ type: 'self', tag: m[1], attrs: m[2], index: m.index });
  }
  OPEN_TAG_RE.lastIndex = 0;
  while ((m = OPEN_TAG_RE.exec(html))) {
    if (html[m.index + m[0].length - 2] !== '/') {
      tokens.push({ type: 'open', tag: m[1], attrs: m[2], index: m.index });
    }
  }
  CLOSE_TAG_RE.lastIndex = 0;
  while ((m = CLOSE_TAG_RE.exec(html))) {
    tokens.push({ type: 'close', tag: m[1], attrs: '', index: m.index });
  }

  tokens.sort((a, b) => a.index - b.index);

  const stack: SvgNode[] = [];
  let current = nodes;

  for (const token of tokens) {
    if (token.type === 'self') {
      current.push({ tag: token.tag, attrs: parseAttrs(token.attrs), children: [] });
    } else if (token.type === 'open') {
      const node: SvgNode = { tag: token.tag, attrs: parseAttrs(token.attrs), children: [] };
      current.push(node);
      stack.push({ tag: '', attrs: {}, children: current });
      current = node.children;
    } else if (token.type === 'close') {
      const parent = stack.pop();
      if (parent) current = parent.children;
    }
  }

  return nodes;
}
