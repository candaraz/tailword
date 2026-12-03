// One round of TAILWORD, kept as plain data and changed only through these functions:
// createRound, applyWord, tickTimer, isRoundOver. No DOM and no clock of its own.
import { MIN_WORD_LENGTH, rejectionFor } from './chain-rules.js';
import { ROUND_SECONDS, scoreWord, timeBonusForWord } from './scoring.js';

/**
 * A fresh round: an opening word, the letter its tail asks for, and a golden letter drawn for
 * this round only. `words` is the round's dictionary (a Set), so tests and screenshots can hand
 * in a small one.
 */
export function createRound({ startWord, goldenLetter, words, seconds = ROUND_SECONDS }) {
  const opening = startWord.toLowerCase();
  const link = { word: opening, points: 0, golden: false, opening: true };
  return {
    startWord: opening,
    currentWord: opening,
    requiredLetter: opening[opening.length - 1],
    goldenLetter: goldenLetter.toLowerCase(),
    secondsLeft: seconds,
    duration: seconds,
    score: 0,
    // The opening word was dealt, not played: "best word" is about the player's own links.
    longestWord: '',
    links: 0,
    chain: [link],
    words,
    over: false,
  };
}

/**
 * Try a word. On success the round moves on: the word joins the chain, its points land, the clock
 * gets its bonus back (capped at the round length) and the next required letter is its tail.
 * On failure nothing changes and the result says exactly which rule the word broke.
 */
export function applyWord(round, rawWord) {
  if (round.over) return { ok: false, code: 'OVER', message: 'TIME IS UP' };

  // Trim, fold case, and drop any stray spaces a paste might bring along.
  const word = rawWord.trim().toLowerCase().replace(/\s+/g, '');
  const rejection = rejectionFor(word, {
    requiredLetter: round.requiredLetter,
    chain: round.chain,
    words: round.words,
  });
  if (rejection) return { ok: false, ...rejection };

  const paid = scoreWord(word, round.goldenLetter);
  const bonus = timeBonusForWord(word, round.goldenLetter);
  const link = { word, points: paid.points, golden: paid.golden, opening: false };

  round.chain.push(link);
  round.links += 1;
  round.score += paid.points;
  if (word.length > round.longestWord.length) round.longestWord = word;
  round.currentWord = word;
  round.requiredLetter = word[word.length - 1];
  round.secondsLeft = Math.min(round.duration, round.secondsLeft + bonus);

  return {
    ok: true,
    link,
    word,
    points: paid.points,
    base: paid.base,
    golden: paid.golden,
    timeBonus: bonus,
    requiredLetter: round.requiredLetter,
  };
}

/** Let `seconds` pass. Never below zero; the round is over exactly when it reaches zero. */
export function tickTimer(round, seconds) {
  if (round.over) return round.secondsLeft;
  round.secondsLeft = Math.max(0, round.secondsLeft - seconds);
  if (round.secondsLeft === 0) round.over = true;
  return round.secondsLeft;
}

/** Whether the clock has run out. */
export function isRoundOver(round) {
  return round.over || round.secondsLeft <= 0;
}

/** Whether a word is long enough to offer, used by the hint used in the interface. */
export function usableLength(word) {
  return word.length >= MIN_WORD_LENGTH;
}
