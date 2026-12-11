<script setup>
import { ref } from 'vue';

// o próprio desenho usa estado local (ref) — o mesmo conceito que ele explica
defineProps({
  label: { type: String, required: true },
  word: { type: String, required: true },
  button: { type: String, required: true },
});
const goals = ref(3);
</script>

<template>
  <svg viewBox="0 0 320 200" role="img" :aria-label="`${label}: ${goals}`">
    <rect x="60" y="24" width="200" height="120" rx="14" fill="var(--ink)" />
    <text x="160" y="58" text-anchor="middle" class="word">{{ word }}</text>
    <text x="160" y="124" text-anchor="middle" class="num">{{ goals }}</text>
    <rect x="150" y="144" width="20" height="40" fill="var(--line)" />
    <rect x="110" y="182" width="100" height="8" rx="4" fill="var(--line)" />
  </svg>
  <button class="goal" @click="goals++">{{ button }}</button>
  <span class="sr" aria-live="polite">{{ goals }}</span>
</template>

<style scoped>
.word { font: 600 14px Inter, sans-serif; fill: var(--bg); opacity: .75; }
.num { font: 700 58px "Space Grotesk", sans-serif; fill: var(--sun); }
.goal { margin: 4px 0 6px; min-height: 44px; padding: 0 18px; border-radius: 999px; border: 0; background: var(--vu); color: light-dark(#fff, #0f1118); font-weight: 600; }
</style>
