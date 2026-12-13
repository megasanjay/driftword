<!-- Shown on the home page and in the game's help -->
<template>
  <ul class="space-y-3 leading-snug">
    <li>Find the word that fits each row. Any order is fine.</li>
    <li>Swipe across the letters, tap them, or type.</li>
    <li>
      The number on a letter is how many of the words left use it. When none do,
      the letter disappears.
    </li>
    <li>Other real words count as a bonus.</li>
    <li class="flex gap-2">
      <UIcon name="i-lucide-lightbulb" class="mt-0.5 size-5 shrink-0" />
      Shows one letter. Use it as often as you like.
    </li>
    <li class="flex gap-2">
      <UIcon name="i-lucide-shuffle" class="mt-0.5 size-5 shrink-0" />
      Mixes up the letters. After you tap some, it becomes a check mark that
      enters the word.
    </li>
  </ul>
</template>
