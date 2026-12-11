<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useI18n } from '../../composables/useI18n.js';
import { focusPageTitle } from '../../composables/focus.js';

const { t } = useI18n();
const visible = ref(false);
const onScroll = () => { visible.value = window.scrollY > 500; };

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }));
onUnmounted(() => window.removeEventListener('scroll', onScroll));

function goTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  focusPageTitle();
}
</script>

<template>
  <button class="top" :class="{ on: visible }" :aria-label="t.top" :title="t.top" @click="goTop">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  </button>
</template>

<style scoped>
.top { position: fixed; right: max(16px, env(safe-area-inset-right)); bottom: max(16px, env(safe-area-inset-bottom)); z-index: 9; width: 48px; height: 48px; border-radius: 50%; border: 1px solid var(--line); background: var(--card); box-shadow: 0 6px 20px rgb(0 0 0 / .15); display: grid; place-items: center; opacity: 0; visibility: hidden; transform: translateY(10px); transition: opacity .2s, transform .2s, visibility .2s; }
.top.on { opacity: 1; visibility: visible; transform: none; }
svg { width: 20px; height: 20px; }
</style>
