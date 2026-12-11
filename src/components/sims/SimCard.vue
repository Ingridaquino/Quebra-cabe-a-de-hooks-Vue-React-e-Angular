<script setup>
import { FW_NAMES } from '../../data/missions.js';

// cartão de um framework dentro de uma simulação
defineProps({
  fw: { type: String, required: true },
  context: { type: String, default: '' },
  verdict: { type: String, default: null },  // null | 'ok' | 'bad'
  broken: Boolean,                          // peça de outro framework
  brokenText: { type: String, default: '' },
  empty: Boolean,                           // missão ainda sem peça
});
</script>

<template>
  <article class="card" :class="[fw, verdict, { broken }]">
    <header>
      <b>{{ FW_NAMES[fw] }}</b>
      <span v-if="verdict" class="v" aria-hidden="true">{{ verdict === 'ok' ? '✓' : '✗' }}</span>
    </header>
    <pre v-if="context" class="ctx"><code>{{ context }}</code></pre>
    <div class="body" :class="{ dim: empty }">
      <p v-if="broken" class="err">{{ brokenText }}</p>
      <slot v-else />
    </div>
    <footer v-if="$slots.foot && !broken"><slot name="foot" /></footer>
  </article>
</template>

<style scoped>
.card { border: 2px solid var(--line); border-radius: 16px; background: var(--bg); padding: 10px; display: flex; flex-direction: column; gap: 8px; transition: border-color .3s, box-shadow .3s; }
.card.ok { border-color: var(--vu); box-shadow: 0 0 0 4px color-mix(in srgb, var(--vu) 18%, transparent); }
.card.bad { border-color: var(--ng); }
header { display: flex; justify-content: space-between; align-items: center; }
header b { color: var(--c); font: 700 15px "Fredoka", "Space Grotesk", sans-serif; }
.v { font-weight: 800; }
.ok .v { color: var(--vu); } .bad .v { color: var(--ng); }
.ctx { font-size: 11.5px; padding: 6px 8px; border-radius: 8px; background: var(--card); white-space: pre-wrap; line-height: 1.45; }
.ctx code { font-size: inherit; }
.body { flex: 1; display: flex; flex-direction: column; gap: 6px; transition: opacity .3s; }
.dim { opacity: .55; }
.err { margin: 0; padding: 14px 10px; border-radius: 10px; background: color-mix(in srgb, var(--ng) 12%, transparent); color: var(--ng); font: 600 13px "JetBrains Mono", monospace; text-align: center; }
footer { font-size: 12.5px; color: var(--mut); border-top: 1px dashed var(--line); padding-top: 6px; }
</style>
