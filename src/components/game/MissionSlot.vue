<script setup>
import { computed } from 'vue';
import { FW_NAMES } from '../../data/missions.js';

// uma missão (React, Vue ou Angular) onde a peça é encaixada
const props = defineProps({
  fw: { type: String, required: true },
  piece: { type: Object, default: null },       // peça encaixada
  hint: { type: String, required: true },       // "ao clicar em +1"
  armed: Boolean,                               // há peça escolhida
  glow: Boolean,                                // dica apontando aqui
  glowKey: { type: Number, default: 0 },
  result: { type: String, default: null },      // null | 'ok' | 'bad'
  why: { type: String, default: '' },
  locked: Boolean,
  t: { type: Object, required: true },          // t.ms.common
});
const emit = defineEmits(['drop', 'remove']);

const name = computed(() => FW_NAMES[props.fw]);

function onDragOver(e) {
  if (props.locked) return;
  e.preventDefault();
  e.currentTarget.classList.add('over');
}
function onDrop(e) {
  e.currentTarget.classList.remove('over');
  emit('drop', e.dataTransfer.getData('text/plain') || null);
}
</script>

<template>
  <div class="slot" :class="[fw, { armed, filled: !!piece, ok: result === 'ok', bad: result === 'bad' }]">
    <button
      :key="glowKey"
      class="zone"
      :class="{ glow }"
      :disabled="locked"
      :aria-label="`${t.mission(name)} · ${hint}: ${piece ? piece.code : t.drop}`"
      @click="emit('drop', null)"
      @dragover="onDragOver"
      @dragleave="$event.currentTarget.classList.remove('over')"
      @drop="onDrop"
    >
      <span class="head">
        <b>{{ t.mission(name) }}</b> · {{ hint }}
        <span v-if="result" class="mark" :aria-label="result === 'ok' ? t.ok : t.bad">{{ result === 'ok' ? '✓' : '✗' }}</span>
      </span>
      <code v-if="piece" class="code">{{ piece.code }}</code>
      <span v-else class="empty">{{ t.drop }}</span>
    </button>
    <button v-if="piece && !locked" class="x" :aria-label="t.remove(piece.code)" @click="emit('remove')">×</button>
    <p v-if="result === 'bad' && why" class="why">{{ why }}</p>
  </div>
</template>

<style scoped>
.slot { position: relative; }
.zone { width: 100%; text-align: left; border: 2px dashed color-mix(in srgb, var(--c) 45%, var(--line)); background: color-mix(in srgb, var(--c) 5%, var(--card)); border-radius: 14px; padding: 10px 40px 10px 12px; min-height: 64px; display: flex; flex-direction: column; gap: 4px; transition: border-color .2s, background .2s, transform .15s; }
.zone:disabled { cursor: default; color: inherit; }
.armed .zone:not(:disabled) { border-color: var(--c); background: color-mix(in srgb, var(--c) 12%, var(--card)); }
.armed .zone:not(:disabled):hover, .zone.over { transform: scale(1.02); }
.filled .zone { border-style: solid; }
.ok .zone { border-color: var(--vu); background: color-mix(in srgb, var(--vu) 12%, var(--card)); }
.bad .zone { border-color: var(--ng); background: color-mix(in srgb, var(--ng) 10%, var(--card)); animation: shake .4s; }
.glow { animation: glow 1s 3; }
.head { font-size: 13px; color: var(--mut); display: flex; gap: 4px; align-items: baseline; flex-wrap: wrap; }
.head b { color: var(--c); }
.mark { margin-left: auto; font-weight: 700; font-size: 16px; }
.ok .mark { color: var(--vu); } .bad .mark { color: var(--ng); }
.code { font-size: 13px; color: var(--ink); white-space: pre-wrap; animation: snap .3s ease-out; }
.empty { font-size: 14px; color: var(--mut); }
.x { position: absolute; top: 8px; right: 8px; width: 28px; height: 28px; border-radius: 50%; border: 1px solid var(--line); background: var(--card); font-size: 16px; line-height: 1; display: grid; place-items: center; }
.x:hover { border-color: var(--ink); }
.why { margin: 6px 2px 0; font-size: 14px; color: var(--ink); background: color-mix(in srgb, var(--ng) 8%, transparent); border-radius: 10px; padding: 8px 10px; }
@keyframes snap { from { transform: scale(.85); opacity: 0; } }
@keyframes shake { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
@keyframes glow { 50% { box-shadow: 0 0 0 4px var(--sun); } }
</style>
