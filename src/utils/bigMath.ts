// Ensures the tournament has a valid even player count (>= 2).
export function assertEvenPositive(totalPlayers: bigint): void {
  if (totalPlayers < 2n || totalPlayers % 2n !== 0n) {
    throw new Error(
      `totalPlayers must be an even integer >= 2 (got ${totalPlayers})`,
    );
  }
}

// Generic inclusive range guard for bigint values.
export function assertInRange(
  value: bigint,
  minInclusive: bigint,
  maxInclusive: bigint,
  label = 'value',
): void {
  if (minInclusive > maxInclusive) {
    throw new Error(
      `Invalid range for ${label}: min (${minInclusive}) > max (${maxInclusive})`,
    );
  }
  if (value < minInclusive || value > maxInclusive) {
    throw new Error(
      `${label} out of range: got ${value}, expected [${minInclusive}, ${maxInclusive}]`,
    );
  }
}

// Number of unique unordered pairs C(n,2) = n*(n-1)/2 (no need for even n here).
export function totalPairs(totalPlayers: bigint): bigint {
  if (totalPlayers < 2n)
    throw new Error(`totalPlayers must be ≥ 2 (got ${totalPlayers})`);
  return (totalPlayers * (totalPlayers - 1n)) / 2n;
}
