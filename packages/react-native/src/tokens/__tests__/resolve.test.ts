import {
  parseRem,
  parsePx,
  parseMs,
  stripQuotes,
  resolveColors,
  resolveSpacing,
  resolveBorder,
  resolveTypography,
  resolveDuration,
  resolveElevation
} from '../resolve';

describe('parseRem', () => {
  it.each([
    ['0rem', 0],
    ['0.25rem', 4],
    ['0.5rem', 8],
    ['1rem', 16],
    ['1.5rem', 24]
  ] as const)('converts %s to %d', (input, expected) => {
    expect(parseRem(input)).toBe(expected);
  });
});

describe('parsePx', () => {
  it.each([
    ['0px', 0],
    ['1px', 1],
    ['16px', 16],
    ['2px', 2]
  ] as const)('converts %s to %d', (input, expected) => {
    expect(parsePx(input)).toBe(expected);
  });
});

describe('parseMs', () => {
  it.each([
    ['100ms', 100],
    ['150ms', 150],
    ['300ms', 300]
  ] as const)('converts %s to %d', (input, expected) => {
    expect(parseMs(input)).toBe(expected);
  });
});

describe('stripQuotes', () => {
  it('strips double quotes and returns first family', () => {
    expect(stripQuotes('"Hanken Grotesk", sans-serif')).toBe('Hanken Grotesk');
  });

  it('strips single quotes', () => {
    expect(stripQuotes("'Inter', sans-serif")).toBe('Inter');
  });

  it('handles unquoted values', () => {
    expect(stripQuotes('system-ui')).toBe('system-ui');
  });
});

describe('resolveColors', () => {
  it('returns all color palettes', () => {
    const colors = resolveColors();
    expect(colors).toHaveProperty('primary');
    expect(colors).toHaveProperty('neutral');
    expect(colors).toHaveProperty('white');
    expect(colors).toHaveProperty('black');
  });

  it('contains hex values in palettes', () => {
    const colors = resolveColors();
    const primary = colors.primary;
    expect(typeof primary).toBe('object');
    expect((primary as Record<string, string>)['500']).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it('has plain string values for white and black', () => {
    const colors = resolveColors();
    expect(typeof colors.white).toBe('string');
    expect(typeof colors.black).toBe('string');
  });
});

describe('resolveSpacing', () => {
  it('returns numeric values', () => {
    const spacing = resolveSpacing();
    expect(spacing['0']).toBe(0);
    expect(spacing['1']).toBe(4);
    expect(spacing['4']).toBe(16);
    expect(spacing['8']).toBe(32);
  });
});

describe('resolveBorder', () => {
  it('returns numeric values', () => {
    const border = resolveBorder();
    expect(border.radius).toBe(8);
    expect(border.width).toBe(1);
    expect(border.focusRingWidth).toBe(2);
  });
});

describe('resolveTypography', () => {
  it('returns stripped font family', () => {
    const typo = resolveTypography();
    expect(typo.fontFamily).toBe('Hanken Grotesk');
  });
});

describe('resolveDuration', () => {
  it('returns numeric milliseconds', () => {
    const d = resolveDuration();
    expect(d.instant).toBe(100);
    expect(d.fast).toBe(150);
    expect(d.moderate).toBe(200);
    expect(d.slow).toBe(300);
  });
});

describe('resolveElevation', () => {
  it('returns no-shadow for level 0', () => {
    const e = resolveElevation(0);
    expect(e.elevation).toBe(0);
    expect(e.shadowOpacity).toBe(0);
  });

  it('returns shadow properties for level 1+', () => {
    const e = resolveElevation(1);
    expect(e.elevation).toBe(1);
    expect(e.shadowColor).toMatch(/^rgb\(/);
    expect(e.shadowOffset.height).toBeGreaterThan(0);
    expect(e.shadowOpacity).toBeGreaterThan(0);
    expect(e.shadowRadius).toBeGreaterThan(0);
  });

  it('increases elevation values with level', () => {
    const e2 = resolveElevation(2);
    const e4 = resolveElevation(4);
    expect(e4.elevation).toBeGreaterThan(e2.elevation);
    expect(e4.shadowOffset.height).toBeGreaterThanOrEqual(e2.shadowOffset.height);
  });
});
