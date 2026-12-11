<script setup>
defineProps({
  label: { type: String, required: true },
  bark: { type: String, required: true },
});
</script>

<template>
  <svg viewBox="0 0 320 200" role="img" :aria-label="label">
    <rect x="40" y="60" width="70" height="90" rx="10" fill="var(--line)" />
    <circle cx="75" cy="105" r="18" fill="var(--sun)" />
    <circle cx="75" cy="105" r="8" fill="var(--ink)" opacity=".25" />
    <path d="M120 100 q12 5 0 10 M132 92 q22 13 0 26 M144 84 q32 21 0 42" stroke="var(--mut)" stroke-width="3" fill="none" stroke-linecap="round" />
    <g fill="var(--ink)" opacity=".85">
      <ellipse cx="230" cy="146" rx="46" ry="24" />
      <rect x="196" y="160" width="8" height="22" rx="3" />
      <rect x="252" y="160" width="8" height="22" rx="3" />
      <circle cx="264" cy="118" r="22" />
      <path d="M272 98 l10 -18 l6 22z" />
    </g>
    <circle cx="270" cy="114" r="3" fill="var(--bg)" />
    <rect x="184" y="34" width="110" height="40" rx="12" fill="var(--card)" stroke="var(--ink)" stroke-width="2" />
    <text x="239" y="60" text-anchor="middle" class="say">{{ bark }}</text>
  </svg>
</template>

<style scoped>
.say { font: 600 15px "Space Grotesk", sans-serif; fill: var(--ink); }
</style>
