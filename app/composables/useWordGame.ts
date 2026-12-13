export type GuessResult = "found" | "bonus" | "repeat" | "unknown";

/** One square of a word */
export interface Slot {
  letter: string;
  shown: boolean;
}

/** The rules of one game. Nothing is saved: leaving the page ends it. */
export const useWordGame = (puzzle: Puzzle) => {
  const found = ref(new Set<string>());
  const bonus = ref<string[]>([]);
  /** Letters shown by hints: the positions in each word */
  const revealed = ref<Record<string, number[]>>({});

  const complete = computed(() => found.value.size === puzzle.words.length);
  const uses = computed(() => usesLeft(puzzle, found.value));

  const rows = computed(() =>
    puzzle.words.map((word) => ({
      word,
      slots: [...word].map((letter, i): Slot => ({
        letter,
        shown:
          found.value.has(word) || Boolean(revealed.value[word]?.includes(i)),
      })),
    })),
  );

  const guess = (word: string): GuessResult => {
    if (found.value.has(word) || bonus.value.includes(word)) return "repeat";
    if (puzzle.words.includes(word)) {
      found.value.add(word);
      return "found";
    }
    if (puzzle.bonus.includes(word)) {
      bonus.value.push(word);
      return "bonus";
    }
    return "unknown";
  };

  /** Show one random hidden letter */
  const hint = () => {
    const hidden = rows.value.flatMap(({ word, slots }) =>
      slots.flatMap(({ shown }, i) => (shown ? [] : [{ word, i }])),
    );
    const choice = hidden[Math.floor(Math.random() * hidden.length)];
    if (!choice) return;
    const positions = (revealed.value[choice.word] ??= []);
    positions.push(choice.i);
    // A word shown in full by hints counts as found
    if (positions.length === choice.word.length) found.value.add(choice.word);
  };

  return { bonus, rows, uses, complete, guess, hint };
};
