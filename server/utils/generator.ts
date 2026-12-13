import { commonWords, dictionary } from "./words";

const pick = <T>(options: readonly T[]) =>
  options[Math.floor(Math.random() * options.length)]!;

/**
 * Tiles in the ring, words to find, how many of the most common words the
 * answers are drawn from, and how many of those common words may be left over
 * as bonus words. Too many leftovers and players keep missing the answers.
 */
const SETTINGS: Record<
  Difficulty,
  { tiles: number[]; words: number[]; vocabulary: number; leftovers: number }
> = {
  easy: { tiles: [4, 5], words: [3, 4], vocabulary: 2000, leftovers: 2 },
  medium: { tiles: [5, 6], words: [5, 6], vocabulary: 3000, leftovers: 4 },
  hard: { tiles: [6, 7], words: [7, 8, 9], vocabulary: 4500, leftovers: 8 },
};

const shuffle = <T>(items: readonly T[]) => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
};

const spellable = (word: string, letters: ReadonlySet<string>) =>
  [...word].every((letter) => letters.has(letter));

/** "cat" and "cats" in one game is a dull pair */
const isPluralPair = (a: string, b: string) => a === `${b}s` || b === `${a}s`;

/** The base word plus others from its letters, leaning towards longer ones */
const chooseWords = (base: string, candidates: string[], count: number) => {
  const queue = candidates
    .map((word) => ({ word, order: word.length + Math.random() * 3 }))
    .sort((a, b) => b.order - a.order);

  const words = [base];
  for (const { word } of queue) {
    if (words.length === count) break;
    if (!words.some((other) => isPluralPair(other, word))) words.push(word);
  }
  return words.length === count ? words : undefined;
};

/**
 * Build a new random game whose answers are not in `seen`, the words this
 * player has had lately, oldest first
 */
export const generatePuzzle = (
  difficulty: Difficulty,
  seen: string[] = [],
): Puzzle => {
  const settings = SETTINGS[difficulty];
  const tiles = pick(settings.tiles);
  const count = pick(settings.words);
  const avoid = new Set(seen);
  const common = commonWords.slice(0, settings.vocabulary);
  const pool = common.filter((word) => !avoid.has(word));
  const bases = shuffle(pool.filter((word) => word.length === tiles));

  let best: { base: string; words: string[]; leftovers: number } | undefined;
  // Not every base word has enough others inside it; most do
  for (const base of bases) {
    const letters = new Set(base);
    const candidates = pool.filter(
      (word) => word !== base && spellable(word, letters),
    );
    const words = chooseWords(base, candidates, count);
    if (!words) continue;

    // Counts recently seen words too: they can't be answers, but players
    // will still try them
    const leftovers =
      common.filter((word) => spellable(word, letters)).length - words.length;
    if (!best || leftovers < best.leftovers) best = { base, words, leftovers };
    if (leftovers <= settings.leftovers) break;
  }

  // Within the limit, or the closest to it
  if (best) {
    const { base, words } = best;
    const letters = new Set(base);
    return {
      letters: shuffle([...base]).join(""),
      words: shuffle(words).sort((a, b) => a.length - b.length),
      bonus: dictionary.filter(
        (word) => spellable(word, letters) && !words.includes(word),
      ),
    };
  }
  // Too few fresh words left: allow the older half again
  if (seen.length) {
    return generatePuzzle(difficulty, seen.slice(Math.ceil(seen.length / 2)));
  }
  throw new Error(`No ${difficulty} puzzle could be built`);
};
