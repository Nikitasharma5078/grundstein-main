// Tiny synthesized sound effects using the Web Audio API — no audio files
// to bundle or fetch. Respects a mute preference stored in localStorage.

const MUTE_KEY = "bhashacheck_sound_muted";
let ctx = null;

function getContext() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

export function isSoundMuted() {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(MUTE_KEY) === "1";
}

export function setSoundMuted(muted) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
}

// Plays a short sequence of sine-wave notes with a soft envelope.
// notes: array of { freq, start, duration }
function playNotes(notes, volume = 0.09) {
  if (isSoundMuted()) return;
  const audioCtx = getContext();
  if (!audioCtx) return;

  notes.forEach(({ freq, start, duration }) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const t0 = audioCtx.currentTime + start;
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(volume, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);

    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  });
}

// Quick, small "ding" — for a single completed action (lesson, deck, quiz).
export function playChime() {
  playNotes([
    { freq: 660, start: 0, duration: 0.14 },
    { freq: 880, start: 0.08, duration: 0.22 },
  ]);
}

// Bigger three-note fanfare — reserved for streak milestones.
export function playFanfare() {
  playNotes(
    [
      { freq: 523.25, start: 0, duration: 0.18 },
      { freq: 659.25, start: 0.12, duration: 0.18 },
      { freq: 783.99, start: 0.24, duration: 0.4 },
    ],
    0.11
  );
}
