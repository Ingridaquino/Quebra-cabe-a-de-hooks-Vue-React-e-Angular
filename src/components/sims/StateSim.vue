<script setup>
import { computed } from 'vue';
import SimCard from './SimCard.vue';
import { FW_ORDER } from '../../data/missions.js';

// Fase 1: três celulares com contador. Passos ímpares = clique; pares = atualização.
const props = defineProps({
  step: Number, outcome: Object, status: String, txt: Object, common: Object, context: Object,
});

const clicks = computed(() => Math.ceil(props.step / 2));
const updates = computed(() => Math.floor(props.step / 2));
const tapping = computed(() => props.status === 'running' && props.step % 2 === 1);
const done = computed(() => props.status === 'won' || props.status === 'lost');

function shown(fw) {
  return props.outcome[fw] === 'ok' ? updates.value : 0;
}
function mood(fw) {
  if (props.step === 0) return 'idle';
  if (props.outcome[fw] === 'ok') return props.step % 2 === 0 ? 'happy' : 'idle';
  return props.step >= 2 ? 'sad' : 'idle';
}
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
      <div class="phone" :class="mood(fw)">
        <div class="screen">
          <span :key="shown(fw)" class="num">{{ shown(fw) }}</span>
          <span class="face" aria-hidden="true"><i></i><i></i><em></em></span>
        </div>
        <span class="btn" :class="{ tap: tapping }">{{ txt.sim.tap }}</span>
      </div>
      <p v-if="step >= 2 && outcome[fw] !== 'ok'" class="stuck">{{ txt.sim.stuck }}</p>
      <template #foot>
        <span v-if="fw === 'r'">{{ txt.sim.renders(1 + (outcome.r === 'ok' ? updates : 0)) }}</span>
        <span v-else>{{ txt.sim.text(outcome[fw] === 'ok' ? updates : 0) }}</span>
        <span class="clicks">+1 × {{ clicks }}</span>
      </template>
    </SimCard>
  </div>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.phone { margin: 4px auto 0; width: min(100%, 140px); border: 3px solid var(--ink); border-radius: 22px; padding: 10px 8px 12px; display: flex; flex-direction: column; align-items: center; gap: 10px; background: var(--card); }
.screen { width: 100%; aspect-ratio: 1; border-radius: 12px; background: #1b1f2e; display: grid; place-items: center; position: relative; transition: background .3s; }
.happy .screen { background: color-mix(in srgb, var(--vu) 35%, #1b1f2e); }
.sad .screen { background: color-mix(in srgb, var(--ng) 30%, #1b1f2e); }
.num { font: 700 44px "Fredoka", "Space Grotesk", sans-serif; color: #fff; animation: bump .35s ease-out; }
.face { position: absolute; bottom: 8px; display: flex; gap: 10px; align-items: center; }
.face i { width: 6px; height: 6px; border-radius: 50%; background: #7ff0c4; }
.face em { position: absolute; left: 50%; top: 9px; width: 14px; height: 6px; margin-left: -7px; border: 2px solid #7ff0c4; border-top: 0; border-radius: 0 0 10px 10px; }
.sad .face i, .sad .face em { background: none; border-color: #ffb3b3; }
.sad .face i { background: #ffb3b3; }
.sad .face em { transform: rotate(180deg); top: 11px; }
.btn { font: 700 14px "Fredoka", sans-serif; background: var(--ink); color: var(--bg); padding: 4px 16px; border-radius: 999px; }
.btn.tap { animation: tap .5s ease-out; }
.stuck { margin: 0; text-align: center; font-size: 12.5px; color: var(--ng); font-weight: 600; }
footer, :deep(footer) { display: flex; justify-content: space-between; gap: 6px; }
.clicks { white-space: nowrap; }
@keyframes bump { from { transform: scale(1.6); } }
@keyframes tap { 40% { transform: scale(.85); box-shadow: 0 0 0 8px color-mix(in srgb, var(--sun) 50%, transparent); } }
@media (max-width: 640px) { .grid { grid-template-columns: minmax(0, 1fr); } .phone { width: 150px; } }
</style>
