import {safeMod} from '../utils/number';
import type {Participant, Pairing} from '../models/Participant';
import {assertEvenPositive, assertInRange, totalPairs} from '../utils/bigMath';

// Max number of rounds in an even-n round-robin (n - 1)
export function maxRoundsBig(totalPlayers: bigint): bigint {
  assertEvenPositive(totalPlayers);
  return totalPlayers - 1n;
}

// Unique pairs not yet played after D rounds (each round has n/2 matches).
export function remainingPairsBig(
  totalPlayers: bigint,
  roundsAlreadyPlayed: bigint,
): bigint {
  assertEvenPositive(totalPlayers);
  assertInRange(
    roundsAlreadyPlayed,
    0n,
    totalPlayers - 1n,
    'roundsAlreadyPlayed',
  );

  const totalUniquePairs = totalPairs(totalPlayers);
  const matchesPerRound = totalPlayers / 2n;
  const pairsPlayed = matchesPerRound * roundsAlreadyPlayed;

  return (
    totalUniquePairs -
    (pairsPlayed > totalUniquePairs ? totalUniquePairs : pairsPlayed)
  );
}

// Opponent of playerIndex in roundNumber using polygon method (0(1))
export function opponentAtRoundBig(
  totalPlayers: bigint,
  playerIndex: bigint,
  roundNumber: bigint,
): bigint {
  assertEvenPositive(totalPlayers);
  assertInRange(playerIndex, 0n, totalPlayers - 1n, 'playerIndex');
  assertInRange(roundNumber, 1n, totalPlayers - 1n, 'roundNumber');

  const zeroBasedRound = roundNumber - 1n;
  const rotatingRingSize = totalPlayers - 1n;

  const positionIndex =
    playerIndex === 0n
      ? 0n
      : 1n + safeMod(playerIndex - 1n + zeroBasedRound, rotatingRingSize);

  const opponentPositionIndex = totalPlayers - 1n - positionIndex;

  return opponentPositionIndex === 0n
    ? 0n
    : 1n +
        safeMod(opponentPositionIndex - 1n - zeroBasedRound, rotatingRingSize);
}

// All n/2 pairings for a specific roundNumber from a participants list
export function pairsForRound(
  participants: ReadonlyArray<Participant>,
  roundNumber: number,
): Pairing[] {
  if (participants.length % 2 !== 0)
    throw new Error('participants length must be even');

  const totalPlayers = BigInt(participants.length);
  assertInRange(BigInt(roundNumber), 1n, totalPlayers - 1n, 'roundNumber');

  const zeroBasedRound = BigInt(roundNumber) - 1n;
  const rotatingRingSize = totalPlayers - 1n;

  const indexFromPosition = (positionIndex: bigint) =>
    positionIndex === 0n
      ? 0n
      : 1n + safeMod(positionIndex - 1n - zeroBasedRound, rotatingRingSize);

  const result: Pairing[] = [];
  for (
    let leftPosition = 0n;
    leftPosition < totalPlayers / 2n;
    leftPosition += 1n
  ) {
    const rightPosition = totalPlayers - 1n - leftPosition;

    const leftIndex = Number(indexFromPosition(leftPosition));
    const rightIndex = Number(indexFromPosition(rightPosition));

    result.push({a: participants[leftIndex], b: participants[rightIndex]});
  }
  return result;
}
