// Tiny WebAudio chimes, synthesized so the game needs no sound files.
let ctx = null;
let enabled = true;

export function setSoundEnabled(on) { enabled = on; }

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type; osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, at);
  amp.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(at); osc.stop(at + dur + 0.02);
}

function play(notes) {
  if (!enabled) return;
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    const t = ctx.currentTime + 0.01;
    notes.forEach(([freq, delay, dur, type, gain]) => tone(freq, t + delay, dur, type, gain));
  } catch { /* sound is decoration; never break the game for it */ }
}

export const sfx = {
  found: () => play([[880, 0, 0.16], [1318, 0.09, 0.24]]),
  miss: () => play([[196, 0, 0.2, 'triangle', 0.14], [147, 0.1, 0.26, 'triangle', 0.12]]),
  hint: () => play([[1046, 0, 0.14], [1046, 0.18, 0.14]]),
  win: () => play([[659, 0, 0.22], [880, 0.14, 0.22], [1046, 0.28, 0.3], [1318, 0.44, 0.5]]),
  click: () => play([[587, 0, 0.08, 'triangle', 0.08]]),
};
