<script setup>
import { computed } from 'vue';
import SimCard from './SimCard.vue';
import { FW_ORDER, CLEANUP_SEQ } from '../../data/missions.js';

// Fase 3: o componente monta e desmonta; cada montagem liga um relógio.
const props = defineProps({
  step: Number, outcome: Object, status: String, txt: Object, common: Object, context: Object,
});

const done = computed(() => props.status === 'won' || props.status === 'lost');
const visible = computed(() => props.step > 0 && CLEANUP_SEQ[props.step - 1] === 'mount');

// estado de cada relógio: 'alive' (ligado com o componente na tela),
// 'ghost' (ligado com o componente fora), 'dead' (parado)
function clocks(fw) {
  const b = props.outcome[fw];
  const list = [];
  CLEANUP_SEQ.slice(0, props.step).forEach((ev) => {
    if (ev === 'mount') list.push({ state: b === 'instant' ? 'dead' : 'alive' });
    else if (b === 'ok') list.pop();
    else if (b === 'leak') list.forEach((c) => { if (c.state === 'alive') c.state = 'ghost'; });
    else if (b === 'instant') list.pop();
  });
  // relógio do componente atual: se ele não está na tela, todos os ligados viram fantasmas
  if (b === 'leak' && visible.value) list[list.length - 1].state = 'alive';
  return list;
}
const running = (fw) => clocks(fw).filter((c) => c.state !== 'dead').length;
const verdict = (fw) => (done.value ? (props.outcome[fw] === 'ok' ? 'ok' : 'bad') : null);
</script>

<template>
  <div class="grid">
    <SimCard
      v-for="fw in FW_ORDER"
      :key="fw"
      :fw="fw"
      :context="context[fw]"
      :verdict="verdict(fw)"
      :broken="outcome[fw] === 'broken' && step > 0"
      :broken-text="common.broken"
      :empty="!outcome[fw]"
    >
      <div class="comp" :class="{ on: visible }">
        <span class="dot"></span>{{ visible ? txt.sim.on : txt.sim.off }}
      </div>
      <ul class="clocks">
        <li v-for="(c, i) in clocks(fw)" :key="i" :class="c.state">
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="16" class="face" />
            <line x1="20" y1="20" x2="20" y2="9" class="hand" />
            <circle cx="20" cy="20" r="2.5" class="pin" />
          </svg>
          <small v-if="c.state === 'ghost'">{{ txt.sim.ghost }}</small>
          <small v-else-if="c.state === 'dead'">{{ txt.sim.dead }}</small>
        </li>
      </ul>
      <template #foot>
        <span :class="{ warn: done && running(fw) !== 1 }">{{ txt.sim.alive(running(fw)) }}</span>
        <span>{{ common.expected(1) }}</span>
      </template>
    </SimCard>
  </div>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.comp { display: flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 600; color: var(--mut); border: 2px dashed var(--line); border-radius: 10px; padding: 6px 8px; transition: all .3s; }
.comp.on { color: var(--ink); border-style: solid; border-color: var(--c); background: color-mix(in srgb, var(--c) 10%, transparent); }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--mut); }
.on .dot { background: var(--vu); box-shadow: 0 0 0 3px color-mix(in srgb, var(--vu) 30%, transparent); }
.clocks { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; min-height: 52px; }
.clocks li { display: flex; flex-direction: column; align-items: center; gap: 2px; animation: appear .4s ease-out; }
svg { width: 40px; height: 40px; }
.face { fill: var(--card); stroke: var(--c); stroke-width: 3; }
.hand { stroke: var(--ink); stroke-width: 3; stroke-linecap: round; transform-origin: 20px 20px; }
.alive .hand, .ghost .hand { animation: spin 1.2s steps(12) infinite; }
.ghost { opacity: .75; }
.ghost .face { stroke: var(--ng); stroke-dasharray: 4 3; fill: color-mix(in srgb, var(--ng) 10%, var(--card)); }
.ghost svg { animation: float 1.6s ease-in-out infinite; }
.dead .face { stroke: var(--mut); }
.dead .hand { stroke: var(--mut); }
small { font-size: 11px; font-weight: 700; color: var(--ng); }
.dead small { color: var(--mut); }
.warn { color: var(--ng); font-weight: 700; }
:deep(footer) { display: flex; justify-content: space-between; gap: 6px; flex-wrap: wrap; }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes float { 50% { transform: translateY(-4px); } }
@keyframes appear { from { transform: scale(.3); opacity: 0; } }
@media (max-width: 640px) { .grid { grid-template-columns: minmax(0, 1fr); } }
</style>
