import {
  maxRoundsBig,
  remainingPairsBig,
  opponentAtRoundBig,
  pairsForRound,
} from '../src/core/roundRobin';

const names = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const sampleParticipants = names.map((name, i) => ({id: i, name}));

describe('maxRoundsBig', () => {
  test('n-1 for even n', () => {
    expect(maxRoundsBig(2n)).toBe(1n);
    expect(maxRoundsBig(8n)).toBe(7n);
  });
});

describe('remainingPairsBig', () => {
  test('zero rounds played = all pairs remaining', () => {
    // n=8 → C(8,2)=28; matches per round = n/2 = 4
    expect(remainingPairsBig(8n, 0n)).toBe(28n);
  });
  test('after D rounds, subtract D*(n/2), capped at 0', () => {
    // After 3 rounds → 28 - (4*3) = 16
    expect(remainingPairsBig(8n, 3n)).toBe(16n);
    // After 10 rounds (beyond n-1) is clamped by assertInRange; use max (7) → 28 - 28 = 0
    expect(remainingPairsBig(8n, 7n)).toBe(0n);
  });
});

describe('opponentAtRoundBig', () => {
  // Sanity check a few known values for n=8 polygon method
  const n = 8n;
  test('player 0 opponents across rounds 1..7', () => {
    // player 0 faces: 7,6,5,4,3,2,1 (in some polygon variants)
    const expected = [7n, 6n, 5n, 4n, 3n, 2n, 1n];
    for (let d = 1n; d <= 7n; d++) {
      expect(opponentAtRoundBig(n, 0n, d)).toBe(expected[Number(d - 1n)]);
    }
  });

  test('returns valid indices within range', () => {
    for (let i = 0n; i < n; i++) {
      for (let d = 1n; d <= n - 1n; d++) {
        const opp = opponentAtRoundBig(n, i, d);
        expect(opp).toBeGreaterThanOrEqual(0n);
        expect(opp).toBeLessThan(n);
        expect(opp).not.toBe(i); // never plays self
      }
    }
  });
});

describe('pairsForRound', () => {
  test('round 1 produces n/2 pairs with no duplicates and full coverage', () => {
    const round = 1;
    const pairs = pairsForRound(sampleParticipants, round);
    expect(pairs).toHaveLength(sampleParticipants.length / 2);

    const seen = new Set<number>();
    for (const p of pairs) {
      expect(p.a).toBeDefined();
      expect(p.b).toBeDefined();
      expect(p.a.id).not.toBe(p.b.id);
      seen.add(Number(p.a.id));
      seen.add(Number(p.b.id));
    }
    // All players appear exactly once
    expect(seen.size).toBe(sampleParticipants.length);
  });

  test('throws if participants length is odd', () => {
    const odd = sampleParticipants.slice(0, 7);
    expect(() => pairsForRound(odd, 1)).toThrow();
  });

  test('round must be within 1..n-1', () => {
    expect(() => pairsForRound(sampleParticipants, 0)).toThrow();
    expect(() =>
      pairsForRound(sampleParticipants, sampleParticipants.length),
    ).toThrow();
  });
});
