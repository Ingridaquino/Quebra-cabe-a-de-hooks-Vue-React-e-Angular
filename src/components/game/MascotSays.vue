<script setup>
import Mascot from './Mascot.vue';

// mascote + balão de fala; o texto é anunciado por leitores de tela
defineProps({
  html: { type: String, required: true },
  mood: { type: String, default: 'idle' },
  color: { type: String, default: 'var(--m1)' },
  name: { type: String, default: '' },
});
</script>

<template>
  <div class="says">
    <Mascot class="who" :mood="mood" :color="color" />
    <p class="bubble" aria-live="polite">
      <span v-if="name" class="sr">{{ name }}: </span>
      <span :key="html" class="txt" v-html="html"></span>
    </p>
  </div>
</template>

<style scoped>
.says { display: flex; align-items: center; gap: 12px; }
.who { width: 64px; height: 64px; flex: none; }
.bubble { position: relative; margin: 0; flex: 1; max-width: 640px; background: var(--card); border: 2px solid var(--line); border-radius: 16px; padding: 12px 16px; font-weight: 600; font-size: 15.5px; min-height: 48px; display: flex; align-items: center; }
.bubble::before { content: ""; position: absolute; left: -9px; top: 50%; width: 14px; height: 14px; background: var(--card); border-left: 2px solid var(--line); border-bottom: 2px solid var(--line); transform: translateY(-50%) rotate(45deg); }
.txt { animation: pop .35s ease-out; }
@keyframes pop { from { opacity: 0; transform: translateY(4px); } }
</style>
