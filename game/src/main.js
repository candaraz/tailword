// Wiring: the three screens, the keyboard, the round loop and the screenshot scenes. The game's
// rules live in chain-rules, scoring and game-state; this file only asks them questions and hands
// their answers to the renderer.
import { WORD_SET, START_WORDS, GOLDEN_LETTERS } from './word-list.js';
import { applyWord, createRound, isRoundOver, tickTimer } from './game-state.js';
import { createSound } from './sound.js';
import {
  renderChainRibbon,
  renderCurrentWord,
  renderEndScreen,
  renderHud,
  showFeedback,
  showScreen,
} from './render-game.js';
import { rankTitleForScore } from './scoring.js';

const sound = createSound();
const byId = (id) => document.getElementById(id);

const screens = {
  howto: byId('screen-howto'),
  play: byId('screen-play'),
  end: byId('screen-end'),
};

const playNodes = {
  currentWord: byId('current-word'),
  requiredLetter: byId('required-letter'),
  requiredLine: byId('required-line'),
  goldenLetter: byId('golden-letter'),
  goldenWord: byId('golden-word'),
  input: byId('word-input'),
  messageLine: byId('message-line'),
  pointsFloat: byId('points-float'),
  score: byId('score'),
  links: byId('links'),
  longest: byId('longest'),
  timerBar: byId('timer-bar'),
  timerFill: byId('timer-fill'),
  timerSeconds: byId('timer-seconds'),
  chainRibbon: byId('chain-ribbon'),
};

const endNodes = {
  endScore: byId('end-score'),
  endLinks: byId('end-links'),
  endLongest: byId('end-longest'),
  endChain: byId('end-chain'),
  endRank: byId('end-rank'),
  endRankNext: byId('end-rank-next'),
};

let round = null;
let frame = 0;
let lastFrameTime = 0;
let lastTickSecond = null;
let frozen = false;

const randomItem = (items) => items[Math.floor(Math.random() * items.length)];

/** Start a new 60-second round with a random opening word and a new golden letter. */
function startRound() {
  const startWord = randomItem(START_WORDS);
  const tail = startWord[startWord.length - 1];
  const goldenChoices = GOLDEN_LETTERS.filter((letter) => letter !== tail);
  round = createRound({
    startWord,
    goldenLetter: randomItem(goldenChoices),
    words: WORD_SET,
  });
  lastTickSecond = null;
  frozen = false;
  playNodes.input.value = '';
  playNodes.input.disabled = false;
  playNodes.messageLine.textContent = '';
  playNodes.messageLine.classList.remove('reject', 'golden-note');
  playNodes.pointsFloat.className = 'points-float';
  renderCurrentWord(playNodes, round);
  renderChainRibbon(playNodes.chainRibbon, round.chain);
  renderHud(playNodes, round);
  showScreen(screens, 'play');
  requestAnimationFrame(() => playNodes.input.focus());
  lastFrameTime = performance.now();
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(loop);
}

/** The clock: one requestAnimationFrame loop, clamped so a background tab cannot burn the round. */
function loop(now) {
  if (!round || round.over) return;
  const delta = Math.min(0.25, Math.max(0, (now - lastFrameTime) / 1000));
  lastFrameTime = now;
  tickTimer(round, delta);
  renderHud(playNodes, round);

  const whole = Math.ceil(round.secondsLeft);
  if (whole <= 10 && whole > 0 && whole !== lastTickSecond) {
    lastTickSecond = whole;
    sound.tick(whole <= 3);
  }
  if (isRoundOver(round)) {
    endRound();
    return;
  }
  frame = requestAnimationFrame(loop);
}

/** Time is up: freeze the board, work out the rank, show the end screen. */
function endRound() {
  cancelAnimationFrame(frame);
  round.over = true;
  playNodes.input.disabled = true;
  playNodes.input.blur();
  const rank = rankTitleForScore(round.score);
  renderEndScreen(endNodes, round, rank);
  showScreen(screens, 'end');
  sound.gameOver();
  requestAnimationFrame(() => byId('play-again').focus());
}

/** A submitted word: ask the rules, pay it or say plainly why not, redraw. */
function submitWord(event) {
  event.preventDefault();
  if (!round || round.over || frozen) return;
  const result = applyWord(round, playNodes.input.value);
  if (!result.ok) {
    sound.reject();
    showFeedback(playNodes, { kind: 'reject', message: result.message });
    playNodes.input.select();
    return;
  }

  playNodes.input.value = '';
  playNodes.messageLine.textContent = '';
  playNodes.messageLine.classList.remove('reject', 'golden-note');
  renderCurrentWord(playNodes, round);
  renderChainRibbon(playNodes.chainRibbon, round.chain);
  renderHud(playNodes, round);
  showFeedback(playNodes, {
    kind: result.golden ? 'golden' : 'accept',
    headline: `+${result.points.toLocaleString('en-US')}`,
    detail: result.golden
      ? `${result.word.toUpperCase()} · GOLDEN TAIL ×2 · +${result.timeBonus}s`
      : `${result.word.toUpperCase()} · +${result.timeBonus}s`,
  });
  sound.accept(result.golden);
}

/** Typing again clears a rejection message, so the board never nags at a player who has moved on. */
function clearRejection() {
  if (!playNodes.messageLine.classList.contains('reject')) return;
  playNodes.messageLine.textContent = '';
  playNodes.messageLine.classList.remove('reject', 'golden-note');
}

/** Sound on/off, remembered only for this visit; the tones are generated, not loaded. */
function toggleSound() {
  const button = byId('sound-toggle');
  const nowMuted = !sound.muted;
  sound.setMuted(nowMuted);
  button.textContent = nowMuted ? 'SOUND OFF' : 'SOUND ON';
  button.setAttribute('aria-pressed', String(!nowMuted));
  button.classList.toggle('muted', nowMuted);
  sound.toggle(!nowMuted);
}

// ---- deterministic screenshot scenes ---------------------------------------------------------
// ?shot=howto | play | golden | end: each builds a fixed, real state through the same rules the
// game uses (applyWord), then freezes the clock and any animation so a screenshot is reproducible.

const SHOT_CHAINS = {
  play: {
    start: 'garden',
    golden: 'd',
    words: ['nest', 'trail', 'lemon', 'night'],
    seconds: 37.4,
  },
  golden: {
    start: 'garden',
    golden: 'd',
    words: ['nest', 'trail', 'lemon', 'night', 'thread'],
    seconds: 33.6,
  },
  end: {
    start: 'garden',
    golden: 'd',
    words: ['nest', 'trail', 'lemon', 'night', 'thread', 'dragon', 'nectar', 'river', 'robin', 'noodle', 'ember'],
    seconds: 0,
  },
};

function stageShot(name) {
  document.body.classList.add('shot');
  if (name === 'howto' || !SHOT_CHAINS[name]) {
    showScreen(screens, 'howto');
    return;
  }
  const scene = SHOT_CHAINS[name];
  frozen = true;
  round = createRound({ startWord: scene.start, goldenLetter: scene.golden, words: WORD_SET });
  for (const word of scene.words) {
    const result = applyWord(round, word);
    if (!result.ok) throw new Error(`screenshot scene "${name}" has an illegal word: ${word} (${result.message})`);
  }
  round.secondsLeft = scene.seconds;
  round.over = name === 'end';
  renderCurrentWord(playNodes, round);
  renderChainRibbon(playNodes.chainRibbon, round.chain);
  renderHud(playNodes, round);

  if (name === 'golden') {
    const last = round.chain[round.chain.length - 1];
    showFeedback(playNodes, {
      kind: 'golden',
      headline: `+${last.points}`,
      detail: `${last.word.toUpperCase()} · GOLDEN TAIL ×2 · +5s`,
    });
  }

  if (name === 'end') {
    const rank = rankTitleForScore(round.score);
    renderEndScreen(endNodes, round, rank);
    showScreen(screens, 'end');
  } else {
    showScreen(screens, 'play');
    playNodes.input.blur();
  }
}

// ---- boot ------------------------------------------------------------------------------------

byId('start-button').addEventListener('click', startRound);
byId('play-again').addEventListener('click', startRound);
byId('word-form').addEventListener('submit', submitWord);
byId('word-input').addEventListener('input', clearRejection);
byId('sound-toggle').addEventListener('click', toggleSound);

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter') return;
  const screen = document.body.dataset.screen;
  if (screen === 'howto' || (screen === 'end' && !frozen)) {
    event.preventDefault();
    startRound();
  }
});

// The browser keeps focus in the word box while a round runs; clicking the board brings it back.
byId('screen-play').addEventListener('click', () => {
  if (round && !round.over && !frozen) playNodes.input.focus();
});

const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) stageShot(shot);
else showScreen(screens, 'howto');
