<script setup lang="ts">
useHead({ title: "Driftword" });
</script>

<template>
  <main
    class="page flex min-h-dvh flex-col items-center justify-center text-center"
  >
    <h1 class="text-5xl font-bold tracking-tight sm:text-6xl">Driftword</h1>
    <p class="mt-4 max-w-72 text-soft">
      Find every word. Each number is how many more words need that letter.
    </p>
    <NuxtLink to="/play" class="btn-main mt-8">
      <UIcon name="i-lucide-play" class="size-5" />
      Play
    </NuxtLink>
  </main>
</template>
