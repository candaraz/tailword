// Small WebAudio tones, generated in code: no files, no network, no library. The context is made
// on the first sound so a browser's autoplay rule is respected, and every tone is a short
// oscillator with its own envelope so nothing clicks.
export function createSound() {
  let context = null;
  let muted = false;

  function audio() {
    if (muted) return null;
    if (context === null) {
      const Ctor = window.AudioContext ?? window.webkitAudioContext;
      if (!Ctor) return null;
      context = new Ctor();
    }
    if (context.state === 'suspended') context.resume();
    return context;
  }

  /** One shaped tone: a frequency (or a small run of them), a length and a character. */
  function tone(frequencies, duration, { type = 'sine', volume = 0.08, delay = 0 } = {}) {
    const ctx = audio();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    frequencies.forEach((frequency, index) => {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      const fundamental = frequency / 2;
      const harmonic = ctx.createOscillator();
      const harmonicGain = ctx.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      harmonic.type = 'triangle';
      harmonic.frequency.value = fundamental;
      harmonicGain.gain.value = 0.35;
      const at = start + index * (duration / frequencies.length);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(volume, at + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
      oscillator.connect(gain).connect(ctx.destination);
      harmonic.connect(harmonicGain).connect(gain);
      oscillator.start(at);
      harmonic.start(at);
      oscillator.stop(at + duration + 0.02);
      harmonic.stop(at + duration + 0.02);
    });
  }

  return {
    /** A word landed: two rising notes, brighter still when the tail was golden. */
    accept(golden = false) {
      if (golden) {
        tone([523.25, 659.25, 783.99, 1046.5], 0.32, { type: 'triangle', volume: 0.09 });
        tone([1046.5], 0.5, { type: 'sine', volume: 0.05, delay: 0.22 });
      } else {
        tone([440, 587.33], 0.16, { type: 'triangle', volume: 0.07 });
      }
    },
    /** A word was refused: one dull, falling note. */
    reject() {
      tone([196, 155.56], 0.16, { type: 'sawtooth', volume: 0.045 });
    },
    /** The final ten seconds: a wooden tick, a little higher on the last three. */
    tick(urgent = false) {
      tone([urgent ? 880 : 660], 0.045, { type: 'square', volume: urgent ? 0.035 : 0.022 });
    },
    /** Time is up: a low three-note fall, then a soft major chord to say the run was fine. */
    gameOver() {
      tone([392, 329.63, 261.63], 0.5, { type: 'triangle', volume: 0.06 });
      tone([261.63, 329.63, 392], 0.9, { type: 'sine', volume: 0.04, delay: 0.5 });
    },
    /** Turning sound off, or on again: a tiny confirmation. */
    toggle(on) {
      tone([on ? 523.25 : 392], 0.08, { type: 'sine', volume: 0.05 });
    },
    get muted() {
      return muted;
    },
    setMuted(value) {
      muted = Boolean(value);
    },
  };
}
