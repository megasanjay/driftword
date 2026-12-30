<script setup lang="ts">
useCanonical("/");

/** One line each, floating apart */
const NAME = ["Drift", "word"];
</script>

<template>
  <main class="flex min-h-dvh flex-col">
    <div
      class="page mx-auto flex w-full max-w-240 flex-1 flex-col justify-center gap-10"
    >
      <h1 class="pt-6">
        <span class="sr-only">{{ NAME.join("") }}</span>
        <span aria-hidden="true" class="float-title">
          <span v-for="(part, line) in NAME" :key="part">
            <span
              v-for="(letter, i) in part"
              :key="i"
              class="pebble"
              :class="{ 'is-dark': line }"
              :style="{ '--i': i + line * NAME[0]!.length }"
            >
              {{ letter }}
            </span>
          </span>
        </span>
      </h1>
      <div class="flex items-center gap-6 sm:gap-10">
        <NuxtLink to="/play" class="play-pebble shrink-0">
          <UIcon name="i-lucide-play" class="size-7" />
          Play
        </NuxtLink>
        <p class="max-w-80 text-soft sm:text-xl">
          Find every word. Each number is how many more words need that letter.
        </p>
      </div>
    </div>

    <section class="shore" aria-labelledby="how-to-play">
      <svg
        aria-hidden="true"
        class="shore-edge"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
      >
        <path d="M0 6C14 0 26 1 42 5S74 11 100 3V10H0Z" />
      </svg>
      <div class="page mx-auto max-w-240 pb-12!">
        <h2 id="how-to-play" class="text-2xl font-bold">How to play</h2>
        <HowToPlay class="mt-5 gap-x-12 *:break-inside-avoid sm:columns-2" />
      </div>
    </section>
  </main>
</template>
