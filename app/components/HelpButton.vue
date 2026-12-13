<script setup lang="ts">
const dialog = useTemplateRef<HTMLDialogElement>("dialog");

/** Clicks on the backdrop land on the dialog element itself */
const onClick = (event: MouseEvent) => {
  if (event.target === dialog.value) dialog.value?.close();
};
</script>

<template>
  <button
    type="button"
    class="btn-icon"
    aria-label="How to play"
    @click="dialog?.showModal()"
  >
    <UIcon name="i-lucide-circle-help" class="size-5" />
  </button>

  <dialog
    ref="dialog"
    class="help"
    aria-labelledby="help-title"
    @click="onClick"
  >
    <div class="p-6">
      <!-- Takes the focus, so a long text opens at the top -->
      <h2
        id="help-title"
        tabindex="-1"
        autofocus
        class="text-xl font-bold outline-none!"
      >
        How to play
      </h2>
      <ul class="mt-4 space-y-3 leading-snug">
        <li>Find the word that fits each row. Any order is fine.</li>
        <li>Swipe across the letters, tap them, or type.</li>
        <li>
          The number on a letter is how many of the words left use it. When none
          do, the letter disappears.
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
      <button
        type="button"
        class="btn-main mt-6 w-full"
        @click="dialog?.close()"
      >
        Got it
      </button>
    </div>
  </dialog>
</template>
