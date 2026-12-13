<script setup lang="ts">
import { useElementSize } from "@vueuse/core";

const props = defineProps<{
  rows: { word: string; slots: Slot[] }[];
  /** A word to nudge, because it was already found */
  pulsing?: string;
}>();

const area = useTemplateRef<HTMLElement>("area");
const { width, height } = useElementSize(area);

/** Gaps and the largest square: in squares, squares and pixels */
const COLUMN_GAP = 0.7;
const ROW_GAP = 0.18;
const MAX_CELL = 52;

/** Split the words into as many columns as gives the largest squares */
const layout = computed(() => {
  const options = [1, 2, 3].map((count) => {
    const perColumn = Math.ceil(props.rows.length / count);
    const columns = Array.from({ length: count }, (_, i) =>
      props.rows.slice(i * perColumn, (i + 1) * perColumn),
    ).filter((column) => column.length);
    // Words run shortest to longest, so the last is the widest
    const across =
      columns.reduce((sum, column) => sum + column.at(-1)!.word.length, 0) +
      (columns.length - 1) * COLUMN_GAP;
    const down = perColumn + (perColumn - 1) * ROW_GAP;
    return {
      columns,
      cell: Math.min(width.value / across, height.value / down, MAX_CELL),
    };
  });
  return options.reduce((best, next) => (next.cell > best.cell ? next : best));
});

/** "5 letters: C blank A blank blank", for screen readers */
const describe = (slots: Slot[]) =>
  `${slots.length} letters: ${slots
    .map(({ letter, shown }) => (shown ? letter.toUpperCase() : "blank"))
    .join(" ")}`;
</script>

<template>
  <div ref="area" class="grid size-full place-items-center">
    <div
      v-if="width"
      class="flex items-start"
      :style="{
        '--cell': `${layout.cell}px`,
        gap: `calc(var(--cell) * ${COLUMN_GAP})`,
      }"
    >
      <ul
        v-for="(column, c) in layout.columns"
        :key="c"
        class="flex flex-col"
        :style="{ gap: `calc(var(--cell) * ${ROW_GAP})` }"
      >
        <li
          v-for="{ word, slots } in column"
          :key="word"
          class="flex"
          :class="{ 'animate-nudge': pulsing === word }"
        >
          <span class="sr-only">{{ describe(slots) }}</span>
          <span
            v-for="(slot, i) in slots"
            :key="i"
            aria-hidden="true"
            class="cell"
            :class="{ 'is-shown': slot.shown }"
            :style="{ transitionDelay: `${i * 40}ms` }"
          >
            <span v-if="slot.shown" class="animate-appear">
              {{ slot.letter }}
            </span>
          </span>
        </li>
      </ul>
    </div>
  </div>
</template>
