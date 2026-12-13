/** In the order they are played */
export const DIFFICULTIES = ["easy", "medium", "hard"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

/** How many recent words each browser remembers, to keep them from repeating */
export const SEEN_LIMIT = 600;

export interface Puzzle {
  /** The tiles, each letter once */
  letters: string;
  /** The words to find, shortest first */
  words: string[];
  /** Valid words the tiles can spell that are not among the ones to find */
  bonus: string[];
}

/**
 * The number on each tile: how many of the words still to be found use that
 * letter. A tile at 0 is spent, and no remaining word needs it.
 */
export const usesLeft = (puzzle: Puzzle, found: ReadonlySet<string>) => {
  const uses = Object.fromEntries([...puzzle.letters].map((l) => [l, 0]));
  for (const word of puzzle.words) {
    if (found.has(word)) continue;
    for (const letter of word) uses[letter]! += 1;
  }
  return uses;
};
