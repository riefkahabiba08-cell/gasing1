// Web Audio API synthesizer for gentle, kid-friendly feedback sounds (zero external files)

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  delay = 0,
  volume = 0.14
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playTapSound(enabled: boolean) {
  if (!enabled) return;
  playTone(540, 0.06, 'sine', 0, 0.08);
}

export function playCorrectSound(enabled: boolean, streak = 1) {
  if (!enabled) return;
  if (streak >= 5) {
    // Extra joyful 4-note chime
    playTone(523.25, 0.14, 'triangle', 0, 0.13); // C5
    playTone(659.25, 0.14, 'triangle', 0.08, 0.13); // E5
    playTone(783.99, 0.16, 'triangle', 0.16, 0.14); // G5
    playTone(1046.5, 0.28, 'sine', 0.24, 0.14); // C6
  } else {
    playTone(523.25, 0.13, 'triangle', 0, 0.13);
    playTone(659.25, 0.14, 'triangle', 0.08, 0.13);
    playTone(783.99, 0.22, 'sine', 0.16, 0.14);
  }
}

export function playGentleWrongSound(enabled: boolean) {
  if (!enabled) return;
  // Soft, encouraging descending marimba tone (never harsh)
  playTone(392.0, 0.16, 'triangle', 0, 0.1);
  playTone(329.63, 0.24, 'triangle', 0.12, 0.09);
}

export function playLevelUpSound(enabled: boolean) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
  notes.forEach((freq, idx) => {
    playTone(freq, idx === notes.length - 1 ? 0.42 : 0.16, 'triangle', idx * 0.09, 0.14);
  });
}
