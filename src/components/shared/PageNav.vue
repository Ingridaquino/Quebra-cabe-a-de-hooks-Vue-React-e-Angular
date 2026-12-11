<script setup>
import { computed } from 'vue';
import { useI18n } from '../../composables/useI18n.js';

const props = defineProps({
  prev: String,
  next: String,
  nextLabel: String, // texto acima do link "próximo"; padrão: "Próximo"
});
const { t } = useI18n();
const label = (id) => t.value.ms.labels[id];
const nextCaption = computed(() => props.nextLabel || t.value.next);
</script>

<template>
  <nav class="next" :aria-label="`${t.prev} / ${t.next}`">
    <a v-if="prev" :href="'#' + prev">← {{ label(prev) }}</a>
    <span v-else></span>
    <a v-if="next" :href="'#' + next" class="fwd">{{ nextCaption }}<b>{{ label(next) }} →</b></a>
  </nav>
</template>

<style scoped>
.next { display: flex; justify-content: space-between; gap: 12px; margin-top: 64px; padding-top: 24px; border-top: 2px dashed var(--line); flex-wrap: wrap; }
a { text-decoration: none; color: var(--mut); font-size: 15px; }
a:hover { color: var(--ink); }
.fwd { text-align: right; }
b { display: block; color: var(--ink); font: 600 18px "Fredoka", "Space Grotesk", sans-serif; }
</style>
