<script setup>
import { computed, watch, nextTick, useTemplateRef, onUnmounted } from 'vue';
import MascotSays from './MascotSays.vue';
import MissionSlot from './MissionSlot.vue';
import StarRow from './StarRow.vue';
import PageNav from '../shared/PageNav.vue';
import { FW_NAMES, FW_ORDER, MISSIONS } from '../../data/missions.js';
import { useI18n } from '../../composables/useI18n.js';
import { useMission } from '../../composables/useMission.js';
import { useProgress } from '../../composables/useProgress.js';

// Moldura comum das 4 fases. A simulação de cada fase entra no slot "sim"
// e recebe { step, outcome, status } para se desenhar.
const props = defineProps({ mission: { type: Object, required: true } });

const { t } = useI18n();
const { stars } = useProgress();
const m = useMission(props.mission);
const { state, outcome, tray, allPlaced, finished, pieceById } = m;

const index = MISSIONS.findIndex((x) => x.id === props.mission.id);
const txt = computed(() => t.value.ms[props.mission.id]);
const c = computed(() => t.value.ms.common);
const nextId = MISSIONS[index + 1]?.id || 'jogo';
const prevId = index === 0 ? 'inicio' : MISSIONS[index - 1].id;

const results = computed(() => (finished.value
  ? Object.fromEntries(FW_ORDER.map((fw) => [fw, outcome.value[fw] === 'ok' ? 'ok' : 'bad']))
  : {}));

function whyFor(fw) {
  const piece = pieceById(state.placed[fw]);
  if (!piece) return '';
  if (piece.fw !== fw) return c.value.wrongFw(FW_NAMES[piece.fw], FW_NAMES[fw]);
  return txt.value.why[piece.id] || '';
}

// fala do mascote conforme o momento do jogo
const speech = computed(() => {
  if (state.status === 'running') return { html: txt.value.steps[Math.max(0, state.step - 1)] || c.value.running, mood: 'think' };
  if (state.status === 'won') return { html: `${c.value.won(stars[props.mission.id])} ${txt.value.win}`, mood: 'happy' };
  if (state.status === 'lost') return { html: c.value.lost, mood: 'sad' };
  if (state.notice === 'fill') return { html: c.value.fill, mood: 'sad' };
  if (state.hintSlot) return { html: c.value.hintMsg(FW_NAMES[state.hintSlot]), mood: 'idle' };
  if (state.selected) return { html: c.value.chosen, mood: 'idle' };
  if (allPlaced.value) return { html: c.value.ready, mood: 'happy' };
  return { html: c.value.idle, mood: 'idle' };
});

const runLabel = computed(() => {
  if (state.status === 'running') return c.value.running;
  return finished.value ? c.value.again : c.value.run;
});

// foco: depois de encaixar, vai para a próxima peça (teclado)
const trayEl = useTemplateRef('trayEl');
function onPlace(fw, fromDrag) {
  if (m.place(fw, fromDrag || state.selected) && !fromDrag) {
    nextTick(() => trayEl.value?.querySelector('.piece')?.focus());
  }
}
function onSlotActivate(fw, dragged) {
  if (dragged) return onPlace(fw, dragged);
  if (state.selected) return onPlace(fw);
  if (state.placed[fw]) return m.remove(fw);
  state.notice = null;
}
function onDragStart(e, id) {
  state.selected = id;
  e.dataTransfer.setData('text/plain', id);
}

// ao terminar, leva o resultado para a vista
const resultEl = useTemplateRef('resultEl');
const stageEl = useTemplateRef('stageEl');
watch(() => state.status, async (s) => {
  // no celular a simulação fica acima das peças: rola até ela ao executar
  if (s === 'running' && window.innerWidth < 900) {
    stageEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  if (s === 'won') {
    await nextTick();
    resultEl.value?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});
onUnmounted(() => { if (state.status === 'running') m.reset(); });
</script>

<template>
  <section class="mission" :style="{ '--mc': mission.color }">
    <header class="head">
      <div>
        <p class="tag">{{ c.phase(index + 1) }} · {{ txt.concept }}</p>
        <h1 tabindex="-1">{{ txt.title }}</h1>
        <p class="intro" v-html="txt.intro"></p>
      </div>
      <StarRow :value="stars[mission.id]" :label="t.ms.starsOf(stars[mission.id])" :size="30" />
    </header>

    <MascotSays class="talk" :html="speech.html" :mood="speech.mood" :color="mission.color" :name="t.ms.mascot" />

    <div class="board">
      <div ref="stageEl" class="stage">
        <slot name="sim" :step="state.step" :outcome="outcome" :status="state.status" :txt="txt" />
      </div>

      <aside class="panel">
        <h2>{{ c.pieces }}</h2>
        <div ref="trayEl" class="tray">
          <button
            v-for="p in tray"
            :key="p.id"
            class="piece"
            :class="{ sel: state.selected === p.id }"
            draggable="true"
            :aria-pressed="state.selected === p.id"
            :disabled="state.status === 'running'"
            @click="m.select(p.id)"
            @dragstart="onDragStart($event, p.id)"
          ><code>{{ p.code }}</code></button>
        </div>

        <h2>{{ c.missions }}</h2>
        <div class="slots">
          <MissionSlot
            v-for="fw in FW_ORDER"
            :key="fw"
            :fw="fw"
            :piece="pieceById(state.placed[fw])"
            :hint="txt.slotHint"
            :armed="!!state.selected"
            :glow="state.hintSlot === fw"
            :glow-key="state.hintSlot === fw ? state.hintTick : 0"
            :result="results[fw] || null"
            :why="whyFor(fw)"
            :locked="state.status === 'running'"
            :t="c"
            @drop="(id) => onSlotActivate(fw, id)"
            @remove="m.remove(fw)"
          />
        </div>

        <button class="run" :disabled="state.status === 'running'" @click="m.run()">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7z" /></svg>{{ runLabel }}
        </button>
        <div class="links">
          <button class="ghost" :disabled="state.status === 'running' || state.status === 'won'" @click="m.hint()">{{ c.hint }}</button>
          <button class="ghost" @click="m.reset()">{{ c.reset }}</button>
        </div>
      </aside>
    </div>

    <div v-if="state.status === 'won'" ref="resultEl" class="learned">
      <h2>{{ c.learned }}</h2>
      <div class="lessons">
        <div v-for="fw in FW_ORDER" :key="fw" :class="fw">
          <h3>{{ FW_NAMES[fw] }}</h3>
          <p v-html="txt.lesson[fw]"></p>
        </div>
      </div>
      <a class="go" :href="'#' + nextId">{{ c.next }}: {{ t.ms.labels[nextId] }} →</a>
    </div>

    <PageNav :prev="prevId" :next="nextId" />
  </section>
</template>

<style scoped>
.head { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; }
.tag { display: inline-block; margin: 0 0 10px; background: var(--mc); color: light-dark(#fff, #10121a); font-size: 13px; font-weight: 700; padding: 3px 12px; border-radius: 999px; }
h1 { font-size: clamp(32px, 5vw, 50px); }
h1:focus { outline: none; }
.intro { font-size: 17px; color: var(--mut); max-width: 66ch; margin: 12px 0 0; }
.intro :deep(b) { color: var(--ink); }
.talk { margin-top: 22px; }
.board { margin-top: 22px; display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); gap: 18px; align-items: start; }
.stage, .panel { background: var(--card); border: 2px solid var(--line); border-radius: 20px; padding: 16px; }
.stage { border-color: color-mix(in srgb, var(--mc) 35%, var(--line)); }
.panel { display: flex; flex-direction: column; gap: 10px; position: sticky; top: 76px; }
.panel h2 { font-size: 15px; color: var(--mut); margin-top: 4px; }
.tray { display: flex; flex-direction: column; gap: 8px; min-height: 20px; }
.piece { text-align: left; border: 2px solid var(--line); background: var(--bg); border-radius: 12px; padding: 10px 12px; min-height: 44px; box-shadow: 0 3px 0 var(--line); transition: transform .15s, border-color .15s, background .15s; }
.piece code { font-size: 13px; white-space: pre-wrap; }
.piece:hover:not(:disabled) { transform: translateY(-2px); border-color: var(--mc); }
.piece.sel { border-color: var(--mc); background: color-mix(in srgb, var(--mc) 16%, var(--bg)); box-shadow: 0 3px 0 var(--mc); transform: translateY(-2px); }
.piece:disabled { opacity: .5; cursor: default; }
.slots { display: flex; flex-direction: column; gap: 10px; }
.run { margin-top: 6px; min-height: 52px; border: 0; border-radius: 14px; background: var(--mc); color: light-dark(#fff, #10121a); font: 700 17px "Fredoka", "Space Grotesk", sans-serif; display: flex; align-items: center; justify-content: center; gap: 8px; box-shadow: 0 4px 0 color-mix(in srgb, var(--mc) 60%, #000); transition: transform .1s; }
.run svg { width: 18px; height: 18px; fill: currentColor; }
.run:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 1px 0 color-mix(in srgb, var(--mc) 60%, #000); }
.run:disabled { opacity: .75; cursor: progress; }
.links { display: flex; gap: 16px; }
.ghost:disabled { opacity: .45; cursor: default; }
.learned { margin-top: 28px; background: color-mix(in srgb, var(--vu) 8%, var(--card)); border: 2px solid color-mix(in srgb, var(--vu) 40%, var(--line)); border-radius: 20px; padding: 18px; animation: rise .5s ease-out; }
.learned h2 { font-size: 22px; }
.lessons { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 12px; }
.lessons h3 { color: var(--c); font-size: 16px; }
.lessons p { margin: 6px 0 0; font-size: 15px; }
.go { display: inline-block; margin-top: 16px; font-weight: 700; color: var(--ink); text-decoration: none; background: var(--card); border: 2px solid var(--ink); padding: 10px 16px; border-radius: 12px; }
.go:hover { background: var(--ink); color: var(--bg); }
@keyframes rise { from { opacity: 0; transform: translateY(12px); } }
@media (max-width: 900px) {
  .board { grid-template-columns: minmax(0, 1fr); }
  .panel { position: static; }
  .stage { scroll-margin-top: 110px; }
  .lessons { grid-template-columns: minmax(0, 1fr); }
}
</style>
