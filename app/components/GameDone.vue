<script setup lang="ts">
defineProps<{ bonus: string[] }>();
defineEmits<{ next: [] }>();

const next = useTemplateRef<HTMLButtonElement>("next");

// So Enter starts the next game
onMounted(() => next.value?.focus({ preventScroll: true }));
</script>

<template>
  <section class="max-w-80 animate-appear text-center">
    <h2 class="text-2xl font-bold">All words found</h2>
    <p v-if="bonus.length" class="mt-1 text-sm text-soft">
      Bonus: {{ bonus.join(", ") }}
    </p>
    <button
      ref="next"
      type="button"
      class="btn-main mt-6"
      @click="$emit('next')"
    >
      Next
      <UIcon name="i-lucide-arrow-right" class="size-5" />
    </button>
  </section>
</template>
