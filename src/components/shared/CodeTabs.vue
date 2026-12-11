<script setup>
import { ref, useId, useTemplateRef } from 'vue';

// items: [{ label, c: 'r'|'v'|'a', code, note? }]
defineProps({
  label: { type: String, required: true },
  items: { type: Array, required: true },
});

const id = useId();
const active = ref(0);
const tabs = useTemplateRef('tabs');

// padrão WAI-ARIA: setas, Home e End trocam de aba
function onKey(e, count) {
  const keys = { ArrowRight: 1, ArrowLeft: -1 };
  let next;
  if (e.key in keys) next = (active.value + keys[e.key] + count) % count;
  else if (e.key === 'Home') next = 0;
  else if (e.key === 'End') next = count - 1;
  else return;
  e.preventDefault();
  active.value = next;
  tabs.value[next]?.focus();
}
</script>

<template>
  <div class="tabs" role="tablist" :aria-label="label">
    <button
      v-for="(it, i) in items"
      :key="i"
      ref="tabs"
      role="tab"
      :class="it.c"
      :id="`${id}-t${i}`"
      :aria-controls="`${id}-p${i}`"
      :aria-selected="active === i"
      :tabindex="active === i ? 0 : -1"
      @click="active = i"
      @keydown="onKey($event, items.length)"
    >{{ it.label }}</button>
  </div>
  <div
    v-for="(it, i) in items"
    :key="i"
    v-show="active === i"
    class="panel"
    role="tabpanel"
    :id="`${id}-p${i}`"
    :aria-labelledby="`${id}-t${i}`"
  >
    <pre><code>{{ it.code }}</code></pre>
    <p v-if="it.note" v-html="it.note"></p>
  </div>
</template>

<style scoped>
.tabs { display: flex; gap: 2px; margin: 14px 0 0; border-bottom: 1px solid var(--line); overflow-x: auto; }
button { flex: none; border: 0; background: none; padding: 10px 14px; min-height: 44px; color: var(--mut); border-bottom: 2px solid transparent; margin-bottom: -1px; font-weight: 500; }
button[aria-selected=true] { color: var(--c); border-color: var(--c); font-weight: 600; }
.panel { margin-top: 12px; }
.panel p { font-size: 15px; color: var(--mut); margin: 10px 0 0; max-width: 70ch; }
</style>
