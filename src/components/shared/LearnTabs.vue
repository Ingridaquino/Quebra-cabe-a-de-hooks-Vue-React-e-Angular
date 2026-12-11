<script setup>
import { useI18n } from '../../composables/useI18n.js';
import { useHashRoute, LEARN_VIEWS } from '../../composables/useHashRoute.js';

// abas da seção "Aprender": um nível por aba (cada uma tem o próprio endereço)
const { t } = useI18n();
const { current } = useHashRoute();
</script>

<template>
  <nav class="levels" :aria-label="t.ms.labels.aprender">
    <a
      v-for="id in LEARN_VIEWS"
      :key="id"
      :href="'#' + id"
      :aria-current="current === id ? 'page' : undefined"
    >{{ t.ms.labels[id] }}</a>
  </nav>
</template>

<style scoped>
.levels { display: inline-flex; flex-wrap: wrap; gap: 4px; padding: 4px; margin-bottom: 26px; background: var(--card); border: 2px solid var(--line); border-radius: 999px; }
a { text-decoration: none; padding: 8px 16px; border-radius: 999px; font-weight: 600; font-size: 14.5px; color: var(--mut); }
a:hover { color: var(--ink); }
a[aria-current=page] { background: var(--ink); color: var(--bg); }
</style>
