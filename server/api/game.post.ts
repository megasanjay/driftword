/**
 * A new random game. Body: the difficulty, and the words the player has had
 * lately, so they don't come up again.
 */
export default defineEventHandler(async (event): Promise<Puzzle> => {
  const body = await readBody<{ difficulty?: unknown; seen?: unknown }>(event);
  const difficulty = DIFFICULTIES.find((name) => name === body?.difficulty);
  if (!difficulty) {
    throw createError({ statusCode: 400, statusMessage: "Unknown difficulty" });
  }

  const seen = Array.isArray(body.seen)
    ? body.seen
        .filter((word): word is string => typeof word === "string")
        .slice(-SEEN_LIMIT)
    : [];
  return generatePuzzle(difficulty, seen);
});
