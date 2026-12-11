<script setup>
import { computed } from 'vue';
import { useI18n } from '../../composables/useI18n.js';
import { usePuzzle, codeOf, parseId } from '../../composables/usePuzzle.js';

const NAMES = { r: 'React', v: 'Vue', a: 'Angular' };
const { t } = useI18n();
const { state, done } = usePuzzle();

// monta a mensagem a partir do último evento; recalcula sozinha ao trocar o idioma
const msg = computed(() => {
  const g = t.value.game;
  const f = state.feedback;
  if (!f) return { intro: true };
  const code = f.id ? codeOf(f.id) : '';
  switch (f.kind) {
    case 'ok': {
      const { fw, row } = parseId(f.id);
      return { title: g.ok, cls: 'ok', fw, rowName: g.rows[row][0], code, text: g.rows[row][2]['rva'.indexOf(fw)] };
    }
    case 'no': {
      const piece = parseId(f.id);
      const slot = parseId(f.slot);
      let text = g.mNone;
      if (piece.row === slot.row) text = g.mRow(g.rows[slot.row][0], NAMES[slot.fw]);
      else if (piece.fw === slot.fw) text = g.mFw(NAMES[slot.fw], g.rows[slot.row][0]);
      return { title: g.no, cls: 'no', code, text };
    }
    case 'sel': return { title: g.chosen, code, text: g.chosenP };
    case 'hint': return { title: g.hintH, code, text: g.hintP };
    default: return { title: g.pickFirst, text: g.pickFirstP };
  }
});
</script>

<template>
  <section class="fb" aria-live="polite">
    <div v-if="msg.intro" v-html="t.game.intro"></div>
    <template v-else>
      <h2 :class="msg.cls">{{ msg.title }}</h2>
      <template v-if="msg.fw"><span class="tag" :class="msg.fw">{{ NAMES[msg.fw] }}</span><b>{{ msg.rowName }}</b></template>
      <pre v-if="msg.code"><code>{{ msg.code }}</code></pre>
      <p>{{ msg.text }}</p>
    </template>
  </section>
  <div v-if="done" class="win" v-html="t.game.win(state.errors)"></div>
</template>

<style scoped>
.fb { border-top: 1px solid var(--line); padding-top: 20px; min-height: 140px; }
.fb :deep(h2) { font-size: 16px; margin-bottom: 12px; }
.fb :deep(p) { margin: 8px 0 0; font-size: 15px; color: var(--mut); }
pre { margin-top: 8px; }
.tag { font-size: 13px; font-weight: 600; margin-right: 8px; color: var(--c); }
.ok { color: var(--vu); }
.no { color: var(--ng); }
.win { font-size: 15px; }
</style>
