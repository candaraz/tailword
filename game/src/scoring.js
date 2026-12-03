// Points, time and the rank a run earns. Every number the player is paid comes from here,
// which keeps the rules on the how-to-play screen and the rules in the code the same rules.
import { endsOnGoldenLetter } from './chain-rules.js';

/** Each letter of an accepted word is worth this many points. */
export const POINTS_PER_LETTER = 10;

/** A word ending on the golden letter is worth this much of its normal points. */
export const GOLDEN_MULTIPLIER = 2;

/** Seconds added to the clock for an ordinary accepted word. */
export const TIME_BONUS = 2;

/** Seconds added for a golden word: a real reason to chase it. */
export const GOLDEN_TIME_BONUS = 5;

/** The round never runs longer than this, however many words land. */
export const ROUND_SECONDS = 60;

/**
 * What a word pays: 10 points a letter, doubled when its tail is golden.
 * Returns the points as well as the parts, so the interface can explain the number it shows.
 */
export function scoreWord(word, goldenLetter) {
  const letters = word.length;
  const golden = endsOnGoldenLetter(word, goldenLetter);
  const base = letters * POINTS_PER_LETTER;
  return {
    letters,
    base,
    golden,
    points: golden ? base * GOLDEN_MULTIPLIER : base,
  };
}

/** Seconds a word gives back: 2 normally, 5 for a golden tail. */
export function timeBonusForWord(word, goldenLetter) {
  return endsOnGoldenLetter(word, goldenLetter) ? GOLDEN_TIME_BONUS : TIME_BONUS;
}

/** Ranks, low to high, with the score each one starts at. Playful, but always fair. */
const RANKS = Object.freeze([
  { at: 0, title: 'Blank Page' },
  { at: 90, title: 'Pencil Ponderer' },
  { at: 180, title: 'Steady Scribbler' },
  { at: 320, title: 'Tail Spinner' },
  { at: 500, title: 'Word Weaver' },
  { at: 750, title: 'Chain Smith' },
  { at: 1050, title: 'Letter Alchemist' },
  { at: 1450, title: 'Golden Tongue' },
  { at: 2000, title: 'Tailword Legend' },
]);

/**
 * The rank title for a final score, plus the next rank's score so the end screen can hint
 * at what a run nearly reached.
 */
export function rankTitleForScore(score) {
  let rank = RANKS[0];
  let next = null;
  for (const candidate of RANKS) {
    if (score >= candidate.at) rank = candidate;
    else {
      next = candidate;
      break;
    }
  }
  return {
    title: rank.title,
    next: next ? { title: next.title, at: next.at } : null,
  };
}
