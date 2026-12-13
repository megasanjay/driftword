import { createGlobalState, useLocalStorage } from "@vueuse/core";

/** Remembered between visits */
export const useMuted = createGlobalState(() =>
  useLocalStorage("driftword-muted", false),
);

/** A pentatonic scale, so any run of letters sounds pleasant */
const SCALE = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3];

let context: AudioContext | undefined;

const pluck = (frequency: number, delay = 0, volume = 0.12) => {
  context ??= new AudioContext();
  void context.resume();
  const start = context.currentTime + delay;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "triangle";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.5);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + 0.5);
};

export const useSounds = () => {
  const muted = useMuted();
  const run = (notes: number[], volume?: number) => {
    if (muted.value) return;
    notes.forEach((note, i) => pluck(note, i * 0.08, volume));
  };

  return {
    /** Rises with each letter added to the word */
    letter: (index: number) => run([SCALE[index % SCALE.length]!], 0.07),
    found: () => run([392, 523.3, 659.3]),
    bonus: () => run([523.3, 587.3]),
    miss: () => run([196], 0.08),
    done: () => run([261.6, 329.6, 392, 523.3, 659.3, 784]),
  };
};
