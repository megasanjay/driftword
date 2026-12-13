<script setup lang="ts">
const props = defineProps<{
  /** Tiles still in play, in ring order */
  letters: string[];
  uses: Record<string, number>;
  disabled: boolean;
}>();

const emit = defineEmits<{ submit: [word: string]; shuffle: [] }>();

/** The letters picked so far */
const word = defineModel<string>({ required: true });

const sounds = useSounds();
const ring = useTemplateRef<HTMLElement>("ring");

const RADIUS = 36;
const tileSize = computed(() => (props.letters.length > 5 ? 23 : 26));

/** Tile centers, in percent of the ring */
const centers = computed(() => {
  const count = props.letters.length;
  return Object.fromEntries(
    props.letters.map((letter, i) => {
      const angle = (i / count) * 2 * Math.PI - Math.PI / 2;
      return [
        letter,
        { x: 50 + RADIUS * Math.cos(angle), y: 50 + RADIUS * Math.sin(angle) },
      ];
    }),
  );
});

/** The finger or cursor while dragging */
const pointer = ref<{ x: number; y: number }>();
/** Set once a drag reaches a second tile; until then it may be a tap */
let dragged = false;
let pressed: string | undefined;
let tappedSelected = false;

const line = computed(() => {
  const points = [...word.value].flatMap((l) => centers.value[l] ?? []);
  if (pointer.value) points.push(pointer.value);
  return points.map(({ x, y }) => `${x},${y}`).join(" ");
});

const add = (letter: string) => {
  sounds.letter(word.value.length);
  word.value += letter;
};

const submit = () => {
  if (word.value) emit("submit", word.value);
};

/** Tap a tile to add it; tap a picked one to go back to before it */
const tap = (letter: string) => {
  if (props.disabled) return;
  const at = word.value.indexOf(letter);
  if (at < 0) add(letter);
  else word.value = word.value.slice(0, at);
};

const toRing = (event: PointerEvent) => {
  const box = ring.value!.getBoundingClientRect();
  return {
    x: ((event.clientX - box.left) / box.width) * 100,
    y: ((event.clientY - box.top) / box.height) * 100,
  };
};

const letterAt = ({ x, y }: { x: number; y: number }) =>
  props.letters.find((letter) => {
    const center = centers.value[letter]!;
    return Math.hypot(center.x - x, center.y - y) < tileSize.value * 0.56;
  });

const onDown = (event: PointerEvent) => {
  if (props.disabled || pressed || event.button !== 0) return;
  const letter = letterAt(toRing(event));
  if (!letter) return;
  ring.value!.setPointerCapture(event.pointerId);
  pressed = letter;
  dragged = false;
  tappedSelected = word.value.includes(letter);
  if (!tappedSelected) add(letter);
};

const visit = (position: { x: number; y: number }) => {
  const letter = letterAt(position);
  if (!letter || letter === word.value.at(-1)) return;
  if (!dragged) {
    if (letter === pressed) return;
    // A drag starts a fresh word, whatever was tapped before it
    dragged = true;
    word.value = pressed!;
  }
  if (letter === word.value.at(-2)) word.value = word.value.slice(0, -1);
  else if (!word.value.includes(letter)) add(letter);
};

const onMove = (event: PointerEvent) => {
  if (!pressed) return;
  // A fast swipe can cross a tile between two events
  const events = event.getCoalescedEvents?.() ?? [];
  for (const step of events.length ? events : [event]) visit(toRing(step));
  pointer.value = toRing(event);
};

const onUp = () => {
  if (!pressed) return;
  if (dragged) submit();
  else if (tappedSelected) tap(pressed);
  pressed = undefined;
  pointer.value = undefined;
};

const onCancel = () => {
  pressed = undefined;
  pointer.value = undefined;
  word.value = "";
};

/** Enter or Space on a focused tile; pointers are handled above */
const onClick = (event: MouseEvent, letter: string) => {
  if (event.detail === 0) tap(letter);
};
</script>

<template>
  <div
    ref="ring"
    class="ring-area relative aspect-square select-none"
    @pointerdown="onDown"
    @pointermove="onMove"
    @pointerup="onUp"
    @pointercancel="onCancel"
  >
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 size-full"
    >
      <polyline
        :points="line"
        fill="none"
        stroke="var(--color-tide)"
        stroke-opacity="0.35"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>

    <!-- Middle of the ring: shuffle, or enter once letters are picked -->
    <button
      type="button"
      class="btn-icon absolute inset-0 m-auto"
      :class="{ 'is-ready': word && !pointer }"
      :aria-label="word ? 'Enter word' : 'Shuffle tiles'"
      :disabled="disabled"
      @pointerdown.stop
      @click="word ? submit() : emit('shuffle')"
    >
      <UIcon
        :name="word && !pointer ? 'i-lucide-check' : 'i-lucide-shuffle'"
        class="size-5"
      />
    </button>

    <TransitionGroup name="spent">
      <button
        v-for="letter in letters"
        :key="letter"
        type="button"
        class="absolute ring-tile"
        :class="{ 'is-picked': word.includes(letter) }"
        :style="{
          width: `${tileSize}%`,
          height: `${tileSize}%`,
          left: `${centers[letter]!.x - tileSize / 2}%`,
          top: `${centers[letter]!.y - tileSize / 2}%`,
        }"
        :aria-label="`${letter.toUpperCase()}, ${uses[letter]} left`"
        :aria-pressed="word.includes(letter)"
        :disabled="disabled"
        @click="onClick($event, letter)"
      >
        {{ letter }}
        <span class="tile-count">{{ uses[letter] }}</span>
      </button>
    </TransitionGroup>
  </div>
</template>
