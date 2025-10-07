import {safeMod} from '../src/utils/number';

describe('safeMod', () => {
  test('returns standard modulo for positive dividends', () => {
    expect(safeMod(7n, 5n)).toBe(2n);
  });
  test('wraps negative dividends into [0, m)', () => {
    expect(safeMod(-1n, 5n)).toBe(4n);
    expect(safeMod(-6n, 5n)).toBe(4n);
  });
  test('zero remainder stays zero', () => {
    expect(safeMod(10n, 5n)).toBe(0n);
  });
});
