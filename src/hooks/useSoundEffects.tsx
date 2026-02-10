import { useCallback, useRef } from 'react';

// Web Audio API based sound effects
const createAudioContext = () => {
  if (typeof window !== 'undefined') {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    return Ctx ? new Ctx() : null;
  }
  return null;
};

export function useSoundEffects() {
  const audioContextRef = useRef<AudioContext | null>(null);

  const getContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = createAudioContext();
    }
    return audioContextRef.current;
  }, []);

  const playTone = useCallback((frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.1) => {
    const ctx = getContext();
    if (!ctx) return;

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = type;
    
    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  }, [getContext]);

  const playUnlock = useCallback(() => {
    // Rising arpeggio for unlocking
    playTone(440, 0.1, 'sine', 0.08);
    setTimeout(() => playTone(554, 0.1, 'sine', 0.08), 100);
    setTimeout(() => playTone(659, 0.1, 'sine', 0.08), 200);
    setTimeout(() => playTone(880, 0.15, 'sine', 0.1), 300);
  }, [playTone]);

  const playAchievement = useCallback(() => {
    // Fanfare for achievements
    playTone(523, 0.1, 'square', 0.05);
    setTimeout(() => playTone(659, 0.1, 'square', 0.05), 100);
    setTimeout(() => playTone(784, 0.1, 'square', 0.05), 200);
    setTimeout(() => playTone(1047, 0.2, 'square', 0.08), 300);
    setTimeout(() => playTone(1047, 0.3, 'sine', 0.1), 400);
  }, [playTone]);

  const playBuy = useCallback(() => {
    // Cash register sound
    playTone(800, 0.05, 'square', 0.05);
    setTimeout(() => playTone(1000, 0.1, 'square', 0.08), 50);
  }, [playTone]);

  const playSell = useCallback(() => {
    // Coin drop sound
    playTone(1200, 0.05, 'triangle', 0.08);
    setTimeout(() => playTone(1400, 0.08, 'triangle', 0.06), 60);
    setTimeout(() => playTone(1600, 0.1, 'triangle', 0.04), 120);
  }, [playTone]);

  const playClick = useCallback(() => {
    playTone(600, 0.03, 'sine', 0.03);
  }, [playTone]);

  const playHover = useCallback(() => {
    playTone(400, 0.02, 'sine', 0.02);
  }, [playTone]);

  const playError = useCallback(() => {
    playTone(200, 0.15, 'sawtooth', 0.05);
    setTimeout(() => playTone(150, 0.2, 'sawtooth', 0.04), 150);
  }, [playTone]);

  const playSuccess = useCallback(() => {
    playTone(523, 0.08, 'sine', 0.06);
    setTimeout(() => playTone(659, 0.12, 'sine', 0.08), 100);
  }, [playTone]);

  const triggerHaptic = useCallback((pattern: 'light' | 'medium' | 'heavy' = 'light') => {
    if ('vibrate' in navigator) {
      const patterns = {
        light: [10],
        medium: [20, 10, 20],
        heavy: [50, 30, 50],
      };
      navigator.vibrate(patterns[pattern]);
    }
  }, []);

  return {
    playUnlock,
    playAchievement,
    playBuy,
    playSell,
    playClick,
    playHover,
    playError,
    playSuccess,
    triggerHaptic,
  };
}
