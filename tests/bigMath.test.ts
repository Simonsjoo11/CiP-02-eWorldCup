import {
  assertEvenPositive,
  assertInRange,
  totalPairs,
} from '../src/utils/bigMath';

describe('assertEvenPositive', () => {
  test('accepts even >= 2', () => {
    expect(() => assertEvenPositive(2n)).not.toThrow();
    expect(() => assertEvenPositive(8n)).not.toThrow();
  });
  test('rejects odd or < 2', () => {
    expect(() => assertEvenPositive(1n)).toThrow();
    expect(() => assertEvenPositive(3n)).toThrow();
    expect(() => assertEvenPositive(0n)).toThrow();
  });
});

describe('assertInRange', () => {
  test('passes when value within inclusive range', () => {
    expect(() => assertInRange(5n, 1n, 5n)).not.toThrow();
  });
  test('throws when out of range', () => {
    expect(() => assertInRange(0n, 1n, 5n)).toThrow();
    expect(() => assertInRange(6n, 1n, 5n)).toThrow();
  });
  test('throws when min > max', () => {
    expect(() => assertInRange(1n, 5n, 1n)).toThrow();
  });
});

describe('totalPairs', () => {
  test('computes C(n,2)', () => {
    expect(totalPairs(2n)).toBe(1n); // (A,B)
    expect(totalPairs(4n)).toBe(6n); // 4*3/2
    expect(totalPairs(10n)).toBe(45n); // 10*9/2
  });
  test('rejects n<2', () => {
    expect(() => totalPairs(1n)).toThrow();
  });
});
