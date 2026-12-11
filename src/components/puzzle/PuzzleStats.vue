<script setup>
import { useI18n } from '../../composables/useI18n.js';
import { usePuzzle, TOTAL } from '../../composables/usePuzzle.js';

const { t } = useI18n();
const { state } = usePuzzle();
</script>

<template>
  <div class="stats">
    <span><b>{{ state.placed.size }}/{{ TOTAL }}</b>{{ t.game.placed }}</span>
    <span><b>{{ state.errors }}</b>{{ t.game.errs }}</span>
    <span><b>{{ state.hints }}</b>{{ t.game.hints }}</span>
  </div>
</template>

<style scoped>
.stats { display: flex; gap: 20px; flex-wrap: wrap; font-size: 14px; color: var(--mut); }
b { color: var(--ink); font-weight: 600; margin-right: 4px; }
</style>
