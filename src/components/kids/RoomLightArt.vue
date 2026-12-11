<script setup>
defineProps({
  label: { type: String, required: true },
  on: { type: String, required: true },
  off: { type: String, required: true },
});
</script>

<template>
  <svg viewBox="0 0 320 200" role="img" :aria-label="label">
    <rect x="20" y="40" width="130" height="130" rx="10" fill="var(--line)" opacity=".6" />
    <rect x="170" y="40" width="130" height="130" rx="10" fill="var(--line)" opacity=".6" />
    <!-- quarto 1: porta aberta, luz acesa -->
    <line x1="85" y1="40" x2="85" y2="64" stroke="var(--mut)" stroke-width="2" />
    <circle cx="85" cy="76" r="13" fill="var(--sun)" />
    <path d="M85 98v10M62 80h-10M118 80h-10M68 94l-7 7M102 94l7 7" stroke="var(--sun)" stroke-width="3" stroke-linecap="round" />
    <rect x="40" y="110" width="34" height="60" fill="var(--ink)" opacity=".2" />
    <path d="M40 110 l-10 8 v58 l10 -6z" fill="var(--ink)" opacity=".5" />
    <!-- quarto 2: porta fechada, luz apagada -->
    <line x1="235" y1="40" x2="235" y2="64" stroke="var(--mut)" stroke-width="2" />
    <circle cx="235" cy="76" r="13" fill="var(--mut)" opacity=".5" />
    <rect x="190" y="110" width="34" height="60" fill="var(--ink)" opacity=".6" />
    <text x="85" y="28" text-anchor="middle" class="cap">{{ on }}</text>
    <text x="235" y="28" text-anchor="middle" class="cap">{{ off }}</text>
  </svg>
</template>

<style scoped>
.cap { font: 13px Inter, sans-serif; fill: var(--mut); }
</style>
