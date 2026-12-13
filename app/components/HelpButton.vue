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
      <HowToPlay class="mt-4" />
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
