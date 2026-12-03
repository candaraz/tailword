// The rules for a legal next link, each one a small named question instead of a tangle of ifs.
// Pure functions: no DOM, no timers, easy to reason about and to test.

/** The shortest word TAILWORD accepts. */
export const MIN_WORD_LENGTH = 3;

/** True when `word` begins with `requiredLetter`, case-insensitively. */
export function startsWithRequiredLetter(word, requiredLetter) {
  return word.length > 0 && word[0] === requiredLetter.toLowerCase();
}

/** True when the dictionary holds `word`. */
export function isKnownWord(word, words) {
  return words.has(word);
}

/** True when the word is at least MIN_WORD_LENGTH letters. */
export function isLongEnough(word, minimum = MIN_WORD_LENGTH) {
  return word.length >= minimum;
}

/** True when an earlier link already used `word`. */
export function alreadyInChain(word, chain) {
  return chain.some((link) => link.word === word);
}

/** True when the word's last letter is this round's golden letter. */
export function endsOnGoldenLetter(word, goldenLetter) {
  return word.length > 0 && word[word.length - 1] === goldenLetter.toLowerCase();
}

/**
 * Which rule the raw input breaks, or null when it is a legal link.
 * Order matters for the player: say the most useful thing first — how the word starts,
 * then whether it repeats, then whether it is too short or unknown.
 */
export function rejectionFor(word, { requiredLetter, chain, words }) {
  if (word.length === 0) return { code: 'EMPTY', message: 'TYPE A WORD FIRST' };
  if (!isLongEnough(word)) return { code: 'SHORT', message: 'TOO SHORT — 3+ LETTERS' };
  if (!startsWithRequiredLetter(word, requiredLetter)) {
    return { code: 'START', message: `MUST START WITH ${requiredLetter.toUpperCase()}` };
  }
  if (alreadyInChain(word, chain)) return { code: 'REPEAT', message: 'ALREADY IN THIS CHAIN' };
  if (!isKnownWord(word, words)) return { code: 'UNKNOWN', message: 'NOT A WORD WE KNOW' };
  return null;
}
