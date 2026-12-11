<script setup>
import { computed } from 'vue';
import PageHeader from '../components/shared/PageHeader.vue';
import PuzzleStats from '../components/puzzle/PuzzleStats.vue';
import PuzzleBoard from '../components/puzzle/PuzzleBoard.vue';
import PuzzleTray from '../components/puzzle/PuzzleTray.vue';
import PuzzleFeedback from '../components/puzzle/PuzzleFeedback.vue';
import { useI18n } from '../composables/useI18n.js';
import { usePuzzle, TOTAL } from '../composables/usePuzzle.js';

const { t } = useI18n();
const { state } = usePuzzle();
const progress = computed(() => `${(state.placed.size / TOTAL) * 100}%`);
</script>

<template>
  <section>
    <div class="top">
      <PageHeader :title="t.game.h" :lead="t.game.lead" />
      <PuzzleStats />
    </div>
    <div class="bar" aria-hidden="true"><i :style="{ width: progress }"></i></div>
    <div class="game">
      <PuzzleBoard />
      <aside class="side">
        <PuzzleTray />
        <PuzzleFeedback />
      </aside>
    </div>
  </section>
</template>

<style scoped>
.top { display: flex; flex-wrap: wrap; gap: 12px 32px; align-items: end; justify-content: space-between; }
.bar { height: 3px; background: var(--line); border-radius: 3px; margin-top: 20px; overflow: hidden; }
.bar i { display: block; height: 100%; width: 0; background: var(--ink); transition: width .4s; }
.game { margin-top: 28px; display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: 28px; align-items: start; }
.side { position: sticky; top: 70px; display: grid; gap: 26px; }
@media (max-width: 900px) {
  .game { grid-template-columns: minmax(0, 1fr); }
  .side { position: static; order: -1; }
}
</style>
