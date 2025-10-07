import {
  maxRoundsBig,
  opponentAtRoundBig,
  pairsForRound,
  remainingPairsBig,
} from './core/roundRobin';
import {sampleParticipants} from './inputs/sampleParticipants';

const get = (flag: string) => {
  const i = process.argv.indexOf(`--${flag}`);
  return i >= 0 && i + 1 < process.argv.length
    ? process.argv[i + 1]
    : undefined;
};

const help = `
Usage:
  schedule --round <d>
  max-rounds --n <even>
  remaining --n <even> --rounds <D>
  opponent --n <even> --index <i> --round <d>
`.trim();

/**
 * Main entry:
 * - "schedule": prints all pairings for a given round using sampleParticipants
 * - "max-rounds": prints n-1 for an even n
 * - "remaining": prints remaining unique pairs after D rounds
 * - "opponent": prints opponent for player i in round d (names if n matches sample size)
 */

(async () => {
  const [, , command] = process.argv;
  try {
    switch (command) {
      case 'schedule': {
        const roundNumber = Number(get('round'));
        if (!Number.isInteger(roundNumber))
          throw new Error('Missing/invalid --round');
        for (const p of pairsForRound(sampleParticipants, roundNumber)) {
          console.log(`${p.a.name} vs ${p.b.name}`);
        }
        break;
      }
      case 'max-rounds': {
        console.log(maxRoundsBig(BigInt(get('n') ?? '')).toString());
        break;
      }
      case 'remaining': {
        const n = BigInt(get('n') ?? '');
        const D = BigInt(get('rounds') ?? '');
        console.log(remainingPairsBig(n, D).toString());
        break;
      }
      case 'opponent': {
        const n = BigInt(get('n') ?? '');
        const i = BigInt(get('index') ?? '');
        const d = BigInt(get('round') ?? '');
        const opp = opponentAtRoundBig(n, i, d);
        if (Number(n) === sampleParticipants.length) {
          console.log(
            `${sampleParticipants[Number(i)].name} vs ${
              sampleParticipants[Number(opp)].name
            }`,
          );
        } else {
          console.log(`${i.toString()} vs ${opp.toString()}`);
        }
        break;
      }
      default:
        console.log(help);
    }
  } catch (e) {
    console.error(`Error: ${(e as Error).message}`);
    console.log(help);
    process.exitCode = 1;
  }
})();
