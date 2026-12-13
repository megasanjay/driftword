<script setup lang="ts">
const muted = useMuted();
const { seen, addSeen } = useSeenWords();
useHead({ title: "Play Driftword" });
useCanonical("/play");

const puzzle = shallowRef<Puzzle>();
const failed = ref(false);
const loading = ref(false);
/** Changes with every puzzle, so each one starts with a fresh component */
const gameId = ref(0);
/** Games finished since opening the page */
const finished = ref(0);
/** Easy, medium, hard, then around again for as long as you like */
const difficulty = computed(
  () => DIFFICULTIES[finished.value % DIFFICULTIES.length]!,
);

const newGame = async () => {
  if (loading.value) return;
  loading.value = true;
  failed.value = false;
  try {
    const game = await $fetch<Puzzle>("/api/game", {
      method: "POST",
      body: { difficulty: difficulty.value, seen: seen.value },
    });
    addSeen(game.words);
    puzzle.value = game;
    gameId.value++;
  } catch {
    puzzle.value = undefined;
    failed.value = true;
  } finally {
    loading.value = false;
  }
};

const nextGame = () => {
  if (loading.value) return;
  finished.value++;
  return newGame();
};

onMounted(newGame);
</script>

<template>
  <!-- Clicks leave focus alone, so typing keeps going to the game -->
  <main class="page flex h-dvh flex-col overflow-hidden" @mousedown.prevent>
    <header class="grid grid-cols-[1fr_auto_1fr] items-center">
      <NuxtLink to="/" class="btn-icon" aria-label="Home">
        <UIcon name="i-lucide-arrow-left" class="size-5" />
      </NuxtLink>
      <h1 class="text-sm font-medium text-soft capitalize">{{ difficulty }}</h1>
      <div class="flex justify-end gap-2">
        <HelpButton />
        <button
          type="button"
          class="btn-icon"
          :aria-label="muted ? 'Turn sound on' : 'Turn sound off'"
          @click="muted = !muted"
        >
          <UIcon
            :name="muted ? 'i-lucide-volume-x' : 'i-lucide-volume-2'"
            class="size-5"
          />
        </button>
      </div>
    </header>

    <WordGame v-if="puzzle" :key="gameId" :puzzle="puzzle" @next="nextGame" />
    <div v-else-if="failed" class="grid flex-1 place-items-center">
      <section class="max-w-80 text-center">
        <h2 class="text-2xl font-bold">The game didn't load</h2>
        <p class="mt-1 text-soft">Check your connection and try again.</p>
        <button type="button" class="btn-main mt-6" @click="newGame">
          Try again
        </button>
      </section>
    </div>
    <!-- Fades in late, so a quick load doesn't flash it -->
    <div
      v-else
      role="status"
      class="grid flex-1 animate-appear place-items-center [animation-delay:200ms]"
    >
      <div class="flex flex-col items-center gap-3 text-center text-soft">
        <UIcon
          name="i-lucide-loader-circle"
          class="size-8 animate-spin motion-reduce:animate-none"
        />
        <p>Please wait while we create your puzzle…</p>
      </div>
    </div>
  </main>
</template>
