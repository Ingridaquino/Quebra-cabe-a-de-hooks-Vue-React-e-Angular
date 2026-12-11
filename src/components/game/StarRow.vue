<script setup>
defineProps({
  value: { type: Number, default: 0 },
  label: { type: String, required: true },
  size: { type: Number, default: 22 },
});
</script>

<template>
  <span class="stars" role="img" :aria-label="label">
    <svg v-for="i in 3" :key="i" :width="size" :height="size" viewBox="0 0 24 24" :class="{ on: i <= value }" :style="{ animationDelay: `${i * 0.12}s` }" aria-hidden="true">
      <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5-4.9-4.5 6.6-.8z" />
    </svg>
  </span>
</template>

<style scoped>
.stars { display: inline-flex; gap: 2px; }
path { fill: none; stroke: var(--mut); stroke-width: 1.6; stroke-linejoin: round; }
.on path { fill: var(--sun); stroke: var(--sun); }
.on { animation: shine .5s ease-out backwards; }
@keyframes shine { from { transform: scale(.2) rotate(-40deg); opacity: 0; } 70% { transform: scale(1.25); } }
</style>
