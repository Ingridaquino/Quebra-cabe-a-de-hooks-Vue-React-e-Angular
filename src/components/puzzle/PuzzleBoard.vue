<script setup>
import { watch, nextTick, useTemplateRef } from 'vue';
import { PZ } from '../../data/code.js';
import { useI18n } from '../../composables/useI18n.js';
import { usePuzzle } from '../../composables/usePuzzle.js';

const FWS = ['r', 'v', 'a'];
const NAMES = { r: 'React', v: 'Vue', a: 'Angular' };

const { t } = useI18n();
const { state, place } = usePuzzle();
const board = useTemplateRef('board');

const slot = (id) => board.value?.querySelector(`[data-id="${id}"]`);

// anima o espaço (erro ou dica) reiniciando a animação CSS
watch(() => state.flash, async (f) => {
  if (!f) return;
  await nextTick();
  const el = slot(f.id);
  if (!el) return;
  el.classList.remove('bad', 'hint');
  void el.offsetWidth;
  el.classList.add(f.kind);
  if (f.kind === 'hint') {
    el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    el.focus({ preventScroll: true });
  }
});

function onClick(id) {
  if (state.placed.has(id)) return;
  if (place(id)) nextTick(() => document.querySelector('.pc')?.focus());
}

// arrastar e soltar (mouse); o teclado e o toque usam o clique
function onDragOver(e, id) {
  if (state.placed.has(id)) return;
  e.preventDefault();
  e.currentTarget.classList.add('over');
}
function onDrop(e, id) {
  e.currentTarget.classList.remove('over');
  place(id, e.dataTransfer.getData('text/plain') || state.selected);
}
</script>

<template>
  <div ref="board" class="board" :class="{ armed: !!state.selected }">
    <div class="corner"></div>
    <div v-for="f in FWS" :key="f" class="hd" :class="f" aria-hidden="true">{{ NAMES[f] }}</div>
    <template v-for="(row, i) in t.game.rows" :key="i">
      <div class="rl">{{ row[0] }}<small>{{ row[1] }}</small></div>
      <button
        v-for="f in FWS"
        :key="f + i"
        class="slot"
        :class="[f, { done: state.placed.has(f + i) }]"
        :data-id="f + i"
        :aria-disabled="state.placed.has(f + i) || undefined"
        :aria-label="`${row[0]}, ${NAMES[f]}: ${state.placed.has(f + i) ? PZ[i][f] : t.game.empty}`"
        @click="onClick(f + i)"
        @dragover="onDragOver($event, f + i)"
        @dragleave="$event.currentTarget.classList.remove('over')"
        @drop="onDrop($event, f + i)"
      >
        <code v-if="state.placed.has(f + i)">{{ PZ[i][f] }}</code>
        <span v-else aria-hidden="true">?</span>
      </button>
    </template>
  </div>
</template>

<style scoped>
.board { display: grid; grid-template-columns: minmax(104px, .8fr) repeat(3, minmax(0, 1fr)); gap: 6px; }
.hd { font: 600 15px "Space Grotesk", sans-serif; padding: 4px 0 10px; color: var(--c); border-bottom: 2px solid var(--c); margin-bottom: 6px; }
.rl { font: 600 14px/1.25 "Space Grotesk", sans-serif; padding: 10px 8px 10px 0; display: flex; flex-direction: column; justify-content: center; }
.rl small { font: 400 12.5px/1.3 Inter, sans-serif; color: var(--mut); margin-top: 3px; }
.slot { min-height: 60px; border: 1px solid var(--line); border-radius: 8px; padding: 8px; display: flex; align-items: center; justify-content: center; color: var(--mut); font-size: 13px; background: var(--card); transition: background .2s, border-color .2s; text-align: left; }
.armed .slot:not(.done) { border-color: color-mix(in srgb, var(--c) 50%, var(--line)); }
.slot.over { background: color-mix(in srgb, var(--c) 10%, var(--card)) !important; }
.slot.done { border-color: color-mix(in srgb, var(--c) 40%, var(--line)); background: color-mix(in srgb, var(--c) 7%, var(--card)); color: var(--ink); justify-content: flex-start; cursor: default; animation: fade .35s; }
.slot.hint { animation: glow 1s 3; }
.slot.bad { animation: shake .4s; }
@keyframes shake { 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }
@keyframes glow { 50% { box-shadow: 0 0 0 3px var(--ink); } }
@media (max-width: 600px) {
  .board { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .corner { display: none; }
  .rl { grid-column: 1 / -1; padding: 10px 0 0; flex-direction: row; flex-wrap: wrap; gap: 0 8px; align-items: baseline; }
  .slot { min-height: 54px; padding: 6px 4px; }
  .slot code { font-size: 11.5px; }
  .hd { font-size: 13px; }
}
</style>
