<script setup>
defineProps({ label: { type: String, required: true } });
</script>

<template>
  <button class="ib" :aria-label="label" :title="label"><slot /></button>
</template>

<style scoped>
.ib { width: 40px; height: 40px; border: 1px solid var(--line); border-radius: 50%; background: none; display: grid; place-items: center; font: 600 14px "Space Grotesk", sans-serif; }
.ib:hover { border-color: var(--mut); }
.ib :slotted(svg) { width: 18px; height: 18px; }
</style>
