<script setup>
import { ref, watch, onUnmounted } from 'vue';

const props = defineProps({
  fw: { type: String, required: true },     // 'r' | 'v' | 'a'
  name: { type: String, required: true },
  api: { type: String, required: true },
  lines: { type: Array, required: true },
  hits: { type: Array, required: true },    // índices das linhas que rodam a cada clique
  count: { type: Number, required: true },
  pulse: { type: Number, required: true },  // muda a cada clique
  countLabel: { type: String, required: true },
});

const lit = ref(false);
let timer;

// reinicia o destaque a cada clique, mesmo em cliques rápidos
watch(() => props.pulse, () => {
  lit.value = false;
  clearTimeout(timer);
  requestAnimationFrame(() => {
    lit.value = true;
    timer = setTimeout(() => { lit.value = false; }, 450);
  });
});
onUnmounted(() => clearTimeout(timer));
</script>

<template>
  <div class="pane" :class="fw">
    <header><b>{{ name }}</b><span>{{ api }}</span></header>
    <div class="lines" aria-hidden="true">
      <div
        v-for="(line, i) in lines"
        :key="i"
        class="ln"
        :class="{ hit: lit && hits.includes(i) }"
      >{{ line }}</div>
    </div>
    <footer><span>{{ countLabel }}</span><b>{{ count }}</b></footer>
  </div>
</template>

<style scoped>
.pane { background: var(--card); border: 1px solid var(--line); border-radius: 14px; overflow: hidden; display: flex; flex-direction: column; }
header { display: flex; justify-content: space-between; align-items: baseline; padding: 12px 14px 8px; }
header b { font: 600 16px "Space Grotesk", sans-serif; color: var(--c); }
header span { font-size: 13px; color: var(--mut); }
.lines { padding: 4px 0 10px; font: 13px/1.5 "JetBrains Mono", monospace; flex: 1; }
.ln { padding: 2px 14px; white-space: pre; overflow: hidden; text-overflow: ellipsis; transition: background .5s; border-left: 3px solid transparent; }
.ln.hit { background: color-mix(in srgb, var(--c) 18%, transparent); border-left-color: var(--c); transition: none; }
footer { border-top: 1px solid var(--line); padding: 10px 14px; font-size: 14px; display: flex; justify-content: space-between; color: var(--mut); }
footer b { color: var(--ink); }
@media (max-width: 780px) { .lines { font-size: 12.5px; } }
</style>
