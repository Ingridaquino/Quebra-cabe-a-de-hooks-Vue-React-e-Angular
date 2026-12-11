<script setup>
// bloco ilustração + texto; "flip" põe a ilustração à direita
defineProps({
  title: { type: String, required: true },
  html: { type: String, required: true },
  flip: Boolean,
});
</script>

<template>
  <div class="kid" :class="{ flip }">
    <div class="art"><slot /></div>
    <div class="text">
      <h2>{{ title }}</h2>
      <div v-html="html"></div>
    </div>
  </div>
</template>

<style scoped>
.kid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px; align-items: center; margin-top: 44px; }
.flip .art { order: 2; }
.art { background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 10px; text-align: center; }
.art :slotted(svg) { width: 100%; height: auto; aspect-ratio: 16 / 10; display: block; }
h2 { font-size: 24px; }
.text :deep(p) { font-size: 17px; margin: 10px 0 0; }
.text :deep(.is) { font-size: 14px; color: var(--mut); margin-top: 12px; }
@media (max-width: 700px) {
  .kid { grid-template-columns: minmax(0, 1fr); }
  .flip .art { order: 0; }
}
</style>
