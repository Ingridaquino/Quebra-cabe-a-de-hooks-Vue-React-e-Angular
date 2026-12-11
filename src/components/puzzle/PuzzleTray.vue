<script setup>
import { useI18n } from '../../composables/useI18n.js';
import { usePuzzle, codeOf } from '../../composables/usePuzzle.js';

const { t } = useI18n();
const { state, remaining, select, hint, reset } = usePuzzle();

function onDragStart(e, id) {
  state.selected = id;
  e.dataTransfer.setData('text/plain', id);
}
</script>

<template>
  <section aria-labelledby="pieces-title">
    <h2 id="pieces-title">{{ t.game.pieces }}</h2>
    <div class="pcs">
      <button
        v-for="id in remaining"
        :key="id"
        class="pc"
        draggable="true"
        :aria-pressed="state.selected === id"
        @click="select(id)"
        @dragstart="onDragStart($event, id)"
      >{{ codeOf(id) }}</button>
      <p v-if="!remaining.length" class="empty">{{ t.game.trayEmpty }}</p>
    </div>
    <div class="actions">
      <button class="ghost" @click="hint">{{ t.game.hint }}</button>
      <button class="ghost" @click="reset">{{ t.game.reset }}</button>
    </div>
  </section>
</template>

<style scoped>
h2 { font-size: 16px; margin-bottom: 12px; }
.pcs { display: flex; flex-wrap: wrap; gap: 8px; max-height: 400px; overflow: auto; padding: 3px; }
.pc { border: 1px solid var(--line); background: var(--card); border-radius: 8px; padding: 8px 10px; min-height: 44px; text-align: left; font: 13px "JetBrains Mono", monospace; transition: border-color .15s; }
.pc:hover { border-color: var(--mut); }
.pc[aria-pressed=true] { background: var(--ink); color: var(--bg); border-color: var(--ink); }
.empty { color: var(--mut); margin: 0; }
.actions { display: flex; gap: 16px; margin-top: 6px; }
@media (max-width: 900px) { .pcs { max-height: 210px; } }
</style>
