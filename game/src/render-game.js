// Everything the player sees, drawn from the round state with plain DOM: letter tiles, the chain
// ribbon, the floating points note, rejection messages and the end screen. No state lives here;
// each function reads a round and writes elements.

const REDUCED_MOTION = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/** A row of letter tiles for `word`; the first and last letters can be marked as joins. */
function letterTiles(word, { markJoins = false, tail = false } = {}) {
  const row = document.createElement('span');
  row.className = 'letter-row';
  [...word].forEach((letter, index) => {
    const tile = document.createElement('span');
    tile.className = 'tile';
    if (markJoins && index === 0) tile.classList.add('join-head');
    if (markJoins && index === word.length - 1) tile.classList.add('join-tail');
    if (tail && index === word.length - 1) tile.classList.add('lit');
    tile.textContent = letter.toUpperCase();
    row.append(tile);
  });
  return row;
}

/** Big current word in the centre, its tail lit, plus the huge "starts with" demand. */
export function renderCurrentWord(nodes, round) {
  const row = letterTiles(round.currentWord, { tail: true });
  row.classList.add('current-word-row');
  nodes.currentWord.replaceChildren(row);
  nodes.requiredLetter.textContent = round.requiredLetter.toUpperCase();
  nodes.requiredLine.textContent = `NEXT WORD STARTS WITH ${round.requiredLetter.toUpperCase()}`;
  nodes.goldenLetter.textContent = round.goldenLetter.toUpperCase();
  nodes.goldenWord.textContent = round.goldenLetter.toUpperCase();
  nodes.input.maxLength = 24;
  nodes.input.placeholder = `${round.requiredLetter.toUpperCase()}…`;
}

/** The growing chain, one chip per word, each chip's first and last letters highlighted. */
export function renderChainRibbon(container, chain) {
  const fragment = document.createDocumentFragment();
  chain.forEach((link, index) => {
    if (index > 0) {
      const arrow = document.createElement('span');
      arrow.className = 'chain-arrow';
      arrow.textContent = '→';
      arrow.setAttribute('aria-hidden', 'true');
      fragment.append(arrow);
    }
    const chip = document.createElement('span');
    chip.className = 'chain-chip';
    if (index === 0) chip.classList.add('opening');
    if (index === chain.length - 1 && chain.length > 1) chip.classList.add('newest');
    chip.title = link.opening ? `Opening word: ${link.word}` : `${link.word.toUpperCase()} +${link.points}`;
    const word = document.createElement('span');
    word.className = 'chain-word';
    [...link.word].forEach((letter, letterIndex) => {
      const piece = document.createElement('span');
      piece.className = 'chain-letter';
      if (letterIndex === 0) piece.classList.add('head');
      if (letterIndex === link.word.length - 1) piece.classList.add('tail');
      if (link.golden && letterIndex === link.word.length - 1) piece.classList.add('gold');
      piece.textContent = letter.toUpperCase();
      word.append(piece);
    });
    chip.append(word);
    if (link.opening) {
      const tag = document.createElement('span');
      tag.className = 'chip-tag';
      tag.textContent = 'START';
      chip.append(tag);
    }
    fragment.append(chip);
  });
  container.replaceChildren(fragment);
  // Keep the newest link in view as the chain grows past the ribbon's width.
  container.scrollLeft = container.scrollWidth;
}

/** Score, links, best word and the timer bar, refreshed after every accepted word and tick. */
export function renderHud(nodes, round) {
  nodes.score.textContent = round.score.toLocaleString('en-US');
  nodes.links.textContent = String(round.links);
  nodes.longest.textContent = round.longestWord ? round.longestWord.toUpperCase() : '—';
  const fraction = round.duration === 0 ? 0 : round.secondsLeft / round.duration;
  nodes.timerFill.style.transform = `scaleX(${Math.max(0, Math.min(1, fraction))})`;
  nodes.timerSeconds.textContent = `${Math.ceil(round.secondsLeft)}s`;
  const urgent = round.secondsLeft <= 10;
  nodes.timerBar.classList.toggle('urgent', urgent);
  nodes.timerBar.setAttribute('aria-valuenow', String(Math.ceil(round.secondsLeft)));
}

/**
 * One feedback moment. An accepted word floats its points above the board ("+120", with its
 * golden note); a rejected one replaces the message line with the exact rule it broke and
 * shakes the input. The class is removed and re-added so the animation restarts each time.
 */
export function showFeedback(nodes, { kind, headline, detail = '', message = '' }) {
  const float = nodes.pointsFloat;
  if (kind === 'accept' || kind === 'golden') {
    float.className = 'points-float';
    float.replaceChildren();
    const amount = document.createElement('span');
    amount.className = 'points-amount';
    amount.textContent = headline;
    float.append(amount);
    if (detail) {
      const note = document.createElement('span');
      note.className = 'points-note';
      note.textContent = detail;
      float.append(note);
    }
    if (kind === 'golden') float.classList.add('golden');
    // Restart the float animation even when two words land quickly.
    void float.offsetWidth;
    float.classList.add('show');
  }

  nodes.messageLine.classList.toggle('reject', kind === 'reject');
  nodes.messageLine.classList.toggle('golden-note', kind === 'golden');
  nodes.messageLine.textContent = message;
  if (!message) nodes.messageLine.classList.remove('reject', 'golden-note');

  if (kind === 'reject') shake(nodes.input);
}

/** A short horizontal shake, skipped for players who asked for less motion. */
export function shake(element) {
  element.classList.remove('shake');
  void element.offsetWidth;
  element.classList.add('shake');
  if (REDUCED_MOTION()) element.classList.remove('shake');
}

/** End screen: score, links, longest word, the whole chain and the rank it earned. */
export function renderEndScreen(nodes, round, rank) {
  nodes.endScore.textContent = round.score.toLocaleString('en-US');
  nodes.endLinks.textContent = String(round.links);
  nodes.endLongest.textContent = round.longestWord ? round.longestWord.toUpperCase() : '—';
  nodes.endRank.textContent = rank.title;
  nodes.endRankNext.textContent = rank.next
    ? `${(rank.next.at - round.score).toLocaleString('en-US')} more points for ${rank.next.title}`
    : 'The highest tail in the game.';

  const list = document.createElement('ol');
  list.className = 'end-chain-list';
  round.chain.forEach((link, index) => {
    const item = document.createElement('li');
    item.className = 'end-chain-item';
    if (link.opening) item.classList.add('opening');
    const order = document.createElement('span');
    order.className = 'end-chain-order';
    order.textContent = index === 0 ? 'START' : `${index}`;
    const word = letterTiles(link.word, { markJoins: true });
    if (link.golden) word.querySelector('.join-tail')?.classList.add('gold');
    const points = document.createElement('span');
    points.className = 'end-chain-points';
    points.textContent = link.opening ? '—' : `+${link.points}`;
    if (link.golden) points.classList.add('gold');
    item.append(order, word, points);
    list.append(item);
  });
  nodes.endChain.replaceChildren(list);
}

/** The screens themselves: one visible at a time, with the current one named on <body>. */
export function showScreen(screens, name) {
  for (const [screenName, screen] of Object.entries(screens)) {
    screen.hidden = screenName !== name;
  }
  document.body.dataset.screen = name;
}
