<script setup>
import { computed } from 'vue';
import SimCard from './SimCard.vue';
import { FW_ORDER, EFFECT_EVENTS } from '../../data/missions.js';

// Fase 2: a busca muda 3 vezes e o tema 1 vez. Cada efeito decide quando "envia".
const props = defineProps({
  step: Number, outcome: Object, status: String, txt: Object, common: Object, context: Object,
});

const done = computed(() => props.status === 'won' || props.status === 'lost');

// palavra da busca vigente depois de cada evento
const queryAt = (i) => {
  let word = '';
  for (let k = 0; k <= i; k++) if (EFFECT_EVENTS[k].kind === 'q') word = props.txt.words[EFFECT_EVENTS[k].word];
  return word;
};

function sent(fw) {
  const b = props.outcome[fw];
  const out = [];
  EFFECT_EVENTS.slice(0, props.step).forEach((ev, i) => {
    if (b === 'ok' && ev.kind === 'q') out.push({ i, word: queryAt(i) });
    if (b === 'all') out.push({ i, word: queryAt(i), extra: ev.kind !== 'q' });
  });
  return out;
}

const label = (ev) => (ev.kind === 'q' ? props.txt.sim.event(props.txt.words[ev.word]) : props.txt.sim.theme(props.txt.themeWord));
const verdict = (fw) => (done.value ? (props.outcome[fw] === 'ok' ? 'ok' : 'bad') : null);
</script>

<template>
  <div>
    <ol class="timeline" aria-hidden="true">
      <li v-for="(ev, i) in EFFECT_EVENTS" :key="i" :class="{ now: step === i + 1, past: step > i + 1, theme: ev.kind === 'theme' }">
        {{ label(ev) }}
      </li>
    </ol>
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
        <div class="box">
          <svg class="mailbox" viewBox="0 0 64 48" aria-hidden="true">
            <rect x="6" y="14" width="44" height="28" rx="8" fill="var(--c)" />
            <rect x="6" y="14" width="22" height="28" rx="8" fill="#fff" opacity=".2" />
            <rect x="30" y="42" width="6" height="6" fill="var(--mut)" />
            <path d="M50 18v-12h10v6h-10" fill="var(--sun)" />
          </svg>
          <b class="count" :key="sent(fw).length">{{ sent(fw).length }}</b>
        </div>
        <ul class="letters">
          <li v-for="s in sent(fw)" :key="s.i" :class="{ extra: s.extra }">✉ {{ s.word }}</li>
        </ul>
        <template #foot>
          <span>{{ sent(fw).length ? txt.sim.sent(sent(fw).length) : txt.sim.none }}</span>
          <span>{{ common.expected(3) }}</span>
        </template>
      </SimCard>
    </div>
  </div>
</template>

<style scoped>
.timeline { list-style: none; padding: 0; margin: 0 0 12px; display: flex; gap: 6px; flex-wrap: wrap; counter-reset: ev; }
.timeline li { font: 600 12.5px "JetBrains Mono", monospace; padding: 5px 10px; border-radius: 999px; border: 2px solid var(--line); color: var(--mut); transition: all .3s; }
.timeline li.theme { border-style: dashed; }
.timeline li.past { color: var(--ink); border-color: color-mix(in srgb, var(--mc) 40%, var(--line)); }
.timeline li.now { color: light-dark(#fff, #10121a); background: var(--mc); border-color: var(--mc); transform: scale(1.06); }
.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.box { display: flex; align-items: center; justify-content: center; gap: 8px; padding-top: 4px; }
.mailbox { width: 64px; height: 48px; }
.count { font: 700 34px "Fredoka", sans-serif; animation: bump .35s ease-out; }
.letters { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; min-height: 40px; }
.letters li { font: 12.5px "JetBrains Mono", monospace; background: var(--card); border: 1px solid var(--line); border-radius: 8px; padding: 3px 8px; animation: fly .5s ease-out; }
.letters li.extra { border-color: var(--ng); color: var(--ng); }
:deep(footer) { display: flex; justify-content: space-between; gap: 6px; flex-wrap: wrap; }
@keyframes bump { from { transform: scale(1.6); } }
@keyframes fly { from { transform: translate(30px, -20px) rotate(10deg); opacity: 0; } }
@media (max-width: 640px) { .grid { grid-template-columns: minmax(0, 1fr); } }
</style>
