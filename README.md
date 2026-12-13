# Driftword

A calm word puzzle for phones and desktop browsers. Spell words from a ring of letter tiles to find every hidden word.

Built with [Nuxt](https://nuxt.com) and [Nuxt UI](https://ui.nuxt.com). The server builds a new random puzzle for every game. There is no database and there are no accounts.

## How to play

- Swipe across the tiles, tap them one by one, or type. Each tile can be used once per word.
- The number on a tile is how many of the remaining words need that letter. At zero, the tile leaves the ring.
- Other valid words count as bonus words and don't use up tiles.
- There is no timer. Hints are free and show one random letter.

Keyboard: letters to spell, Enter to submit, Backspace to undo, Escape to clear, Space to shuffle.

Games are not saved: reloading the page starts a new one. The browser only remembers recent words, so they don't repeat, and whether sound is off.

## Development

Tool versions (Node 24, pnpm) are pinned in `mise.toml`.

```sh
pnpm install
pnpm dev       # http://localhost:3000
pnpm build     # production build into .output/
```

Other scripts: `pnpm preview`, `pnpm lint`, `pnpm format`, `pnpm typecheck`. No environment variables are needed.

## Puzzles

The game is endless. The browser asks for an easy puzzle, then a medium one, then a hard one, and goes around again: `POST /api/game` with `{ "difficulty": "easy" }` (or `medium`, `hard`) returns a new one each time.

The browser also sends the last 600 answers it has had as `seen`, and the server leaves those words out. That keeps a word from coming back for about 75 games.

Answers come from the most common words in film and TV subtitles, so they stay familiar; bonus words can be any word in a much larger list. Letter sets that leave too many common words over as bonus words are skipped. The number of tiles, words and leftovers for each difficulty is set in `SETTINGS` in `server/utils/generator.ts`. To ban a word as an answer, add it to `NOT_ANSWERS` in `server/utils/words.ts`.

## Project layout

```
app/
  pages/          index, play
  components/     WordGame, WordRows, LetterRing, GameDone, HelpButton
  composables/    useWordGame (rules), useSeenWords, useSounds
server/
  api/game.post.ts returns a new puzzle
  utils/          puzzle generator and word lists
shared/utils/     puzzle types and helpers
```
