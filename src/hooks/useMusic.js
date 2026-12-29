import { useEffect, useRef, useState } from 'react';

// Oddiy, o'zimizning kuy. Qiymatlar Gs (Hz) bo'yicha, 0 - pauza.
const MELODY = [
  659, 659, 659, 0, 659, 659, 659, 0,
  659, 784, 523, 587, 659, 0, 0, 0,
  698, 698, 698, 698, 698, 659, 659, 659,
  659, 587, 587, 659, 587, 784, 0, 0,
];
const NOTE_MS = 260;

export function useMusic() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);

  const playNote = (ctx, freq, time) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(0.12, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + NOTE_MS / 1000);
    osc.connect(gain).connect(ctx.destination);
    osc.start(time);
    osc.stop(time + NOTE_MS / 1000);
  };

  const stop = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
    ctxRef.current?.close();
    ctxRef.current = null;
    setPlaying(false);
  };

  const start = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    ctxRef.current = ctx;
    stepRef.current = 0;

    const tick = () => {
      const freq = MELODY[stepRef.current % MELODY.length];
      if (freq) playNote(ctx, freq, ctx.currentTime + 0.05);
      stepRef.current += 1;
    };

    tick();
    timerRef.current = setInterval(tick, NOTE_MS);
    setPlaying(true);
  };

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      ctxRef.current?.close();
    };
  }, []);

  return { playing, toggle: () => (playing ? stop() : start()) };
}