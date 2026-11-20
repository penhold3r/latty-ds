import { parseSvg } from '../svg-parser';

describe('parseSvg', () => {
  it('parses a single path element', () => {
    const svg =
      '<svg viewBox="0 0 24 24" fill="none"><path d="M4 12L10 18L20 6" stroke="currentColor" stroke-width="2"/></svg>';
    const nodes = parseSvg(svg);

    expect(nodes).toHaveLength(1);
    expect(nodes[0].tag).toBe('path');
    expect(nodes[0].attrs.d).toBe('M4 12L10 18L20 6');
    expect(nodes[0].attrs.stroke).toBe('currentColor');
    expect(nodes[0].attrs['stroke-width']).toBe('2');
  });

  it('parses multiple elements', () => {
    const svg =
      '<svg viewBox="0 0 24 24" fill="none">' +
      '<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>' +
      '<path d="M8 12L12 16L16 8" stroke="currentColor" stroke-width="2"/>' +
      '</svg>';
    const nodes = parseSvg(svg);

    expect(nodes).toHaveLength(2);
    expect(nodes[0].tag).toBe('circle');
    expect(nodes[0].attrs.cx).toBe('12');
    expect(nodes[1].tag).toBe('path');
  });

  it('parses nested g elements', () => {
    const svg =
      '<svg viewBox="0 0 24 24" fill="none">' +
      '<g stroke="currentColor" stroke-width="2">' +
      '<path d="M4 6H20"/>' +
      '<path d="M4 12H20"/>' +
      '</g>' +
      '</svg>';
    const nodes = parseSvg(svg);

    expect(nodes).toHaveLength(1);
    expect(nodes[0].tag).toBe('g');
    expect(nodes[0].children).toHaveLength(2);
    expect(nodes[0].children[0].tag).toBe('path');
    expect(nodes[0].children[1].tag).toBe('path');
  });

  it('parses rect elements', () => {
    const svg =
      '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/></svg>';
    const nodes = parseSvg(svg);

    expect(nodes).toHaveLength(1);
    expect(nodes[0].tag).toBe('rect');
    expect(nodes[0].attrs.x).toBe('3');
    expect(nodes[0].attrs.rx).toBe('2');
  });

  it('parses line elements', () => {
    const svg =
      '<svg viewBox="0 0 24 24" fill="none"><line x1="4" y1="4" x2="20" y2="20" stroke="currentColor" stroke-width="2"/></svg>';
    const nodes = parseSvg(svg);

    expect(nodes).toHaveLength(1);
    expect(nodes[0].tag).toBe('line');
    expect(nodes[0].attrs.x1).toBe('4');
  });

  it('parses polyline elements', () => {
    const svg =
      '<svg viewBox="0 0 24 24" fill="none"><polyline points="4,4 12,12 20,4" stroke="currentColor" stroke-width="2"/></svg>';
    const nodes = parseSvg(svg);

    expect(nodes).toHaveLength(1);
    expect(nodes[0].tag).toBe('polyline');
    expect(nodes[0].attrs.points).toBe('4,4 12,12 20,4');
  });

  it('returns empty array for empty svg', () => {
    const svg = '<svg viewBox="0 0 24 24" fill="none"></svg>';
    const nodes = parseSvg(svg);
    expect(nodes).toHaveLength(0);
  });
});
