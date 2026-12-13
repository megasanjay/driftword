<script setup lang="ts">
/** Back to front. Heights are percentages of the screen, down from the top */
const LAYERS = [
  { top: 14, swell: 7, ripple: 3, phase: 0.4, color: "#bccbc5", seconds: 110 },
  { top: 32, swell: 8, ripple: -3, phase: 2.6, color: "#adc2c0", seconds: 85 },
  { top: 51, swell: 6, ripple: 4, phase: 4.3, color: "#a3bbbc", seconds: 125 },
  { top: 69, swell: 7, ripple: -2, phase: 1.2, color: "#99b3b5", seconds: 75 },
  { top: 86, swell: 5, ripple: 3, phase: 5.4, color: "#8facad", seconds: 95 },
];

/** Two identical waves side by side, so sliding along by one loops unseen */
const wavePath = ({ top, swell, ripple, phase }: (typeof LAYERS)[number]) => {
  const points = Array.from({ length: 201 }, (_, x) => {
    const angle = (x / 100) * Math.PI * 2;
    const y =
      top +
      swell * Math.sin(angle + phase) +
      ripple * Math.sin(angle * 2 + phase * 3);
    return `${x} ${y.toFixed(2)}`;
  });
  return `M${points.join("L")}V100H0Z`;
};

const waves = LAYERS.map((layer) => ({
  path: wavePath(layer),
  color: layer.color,
  duration: `${layer.seconds}s`,
}));
</script>

<template>
  <div aria-hidden="true" class="waves">
    <svg
      v-for="wave in waves"
      :key="wave.color"
      viewBox="0 0 200 100"
      preserveAspectRatio="none"
      :style="{ animationDuration: wave.duration }"
    >
      <path :d="wave.path" :fill="wave.color" />
    </svg>
  </div>
</template>
