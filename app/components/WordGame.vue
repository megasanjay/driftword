<script setup lang="ts">
import { useEventListener, useTimeoutFn } from "@vueuse/core";

const props = defineProps<{ puzzle: Puzzle }>();
defineEmits<{ next: [] }>();

const { bonus, rows, uses, complete, guess, hint } = useWordGame(props.puzzle);
const sounds = useSounds();

const word = ref("");
const order = ref([...props.puzzle.letters]);
/** Spent tiles leave the ring */
const letters = computed(() => order.value.filter((l) => uses.value[l]! > 0));

const message = ref<{ text: string; tone: "good" | "miss" }>();
const pulsing = ref<string>();
const { start: clearSoon } = useTimeoutFn(
  () => {
    message.value = undefined;
    pulsing.value = undefined;
  },
  1600,
  { immediate: false },
);

const say = (text: string, tone: "good" | "miss") => {
  message.value = { text, tone };
  clearSoon();
};

const submit = (attempt: string) => {
  word.value = "";
  if (attempt.length < 3) {
    if (attempt.length === 2) say("Words need 3 letters or more", "miss");
    return;
  }

  const shown = attempt.toUpperCase();
  const result = guess(attempt);
  if (result === "found") {
    if (!complete.value) sounds.found();
    say(shown, "good");
  } else if (result === "bonus") {
    sounds.bonus();
    say(`${shown} is a bonus word, not one of the rows`, "good");
  } else if (result === "repeat") {
    pulsing.value = attempt;
    say(`Already found ${shown}`, "miss");
  } else {
    sounds.miss();
    say(`${shown} isn't in the word list`, "miss");
  }
};

const shuffle = () => {
  const before = letters.value.join("");
  if (before.length < 2) return;
  do {
    order.value = order.value
      .map((letter) => ({ letter, key: Math.random() }))
      .sort((a, b) => a.key - b.key)
      .map(({ letter }) => letter);
  } while (letters.value.join("") === before);
};

const useHint = () => {
  word.value = "";
  hint();
};

watch(complete, (done) => {
  if (done) sounds.done();
});

useEventListener(window, "keydown", (event) => {
  // The help is open
  if (document.querySelector("dialog[open]")) return;
  if (complete.value || event.metaKey || event.ctrlKey || event.altKey) return;
  const key = event.key.toLowerCase();
  // Focused buttons and tiles are pressed with Enter and Space
  const focused = event.target instanceof Element ? event.target : undefined;

  if (letters.value.includes(key)) {
    if (!word.value.includes(key)) {
      sounds.letter(word.value.length);
      word.value += key;
    }
  } else if (key === "backspace") {
    word.value = word.value.slice(0, -1);
  } else if (key === "escape") {
    word.value = "";
  } else if (key === "enter" && word.value) {
    if (focused?.closest(".ring-tile")) return;
    // Or this same press would land on the "Next game" button after the last word
    event.preventDefault();
    submit(word.value);
  } else if (key === " " && !focused?.closest("button, a")) {
    event.preventDefault();
    shuffle();
  }
});
</script>

<template>
  <div class="game-layout min-h-0 flex-1">
    <div class="min-h-0 min-w-0">
      <WordRows :rows="rows" :pulsing="pulsing" />
    </div>

    <div class="game-controls flex flex-col items-center justify-center gap-3">
      <GameDone v-if="complete" :bonus="bonus" @next="$emit('next')" />
      <template v-else>
        <div
          aria-live="polite"
          class="flex min-h-12 items-center justify-center text-center"
        >
          <p v-if="word" class="text-2xl font-bold tracking-widest uppercase">
            {{ word }}
          </p>
          <p
            v-else-if="message"
            :key="message.text"
            :class="
              message.tone === 'good'
                ? 'animate-appear font-semibold text-tide'
                : 'animate-nudge text-soft'
            "
          >
            {{ message.text }}
          </p>
        </div>

        <!-- The ring leaves its corners free for the bonus count and hints -->
        <div class="relative flex w-full max-w-120 justify-center">
          <LetterRing
            v-model="word"
            :letters="letters"
            :uses="uses"
            :disabled="complete"
            @submit="submit"
            @shuffle="shuffle"
          />
          <p
            v-if="bonus.length"
            class="absolute bottom-0 left-0 flex h-11 items-center text-sm text-soft tabular-nums"
          >
            +{{ bonus.length }} bonus
          </p>
          <button
            type="button"
            class="btn-icon absolute right-0 bottom-0"
            aria-label="Hint: show a letter"
            @click="useHint"
          >
            <UIcon name="i-lucide-lightbulb" class="size-5" />
          </button>
        </div>
      </template>
    </div>
  </div>
</template>
