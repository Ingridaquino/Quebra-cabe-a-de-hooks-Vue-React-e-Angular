<script setup>
import { useI18n, LANGS } from '../../composables/useI18n.js';

const { lang, t, setLang } = useI18n();
</script>

<template>
  <div class="seg" role="group" :aria-label="t.langL">
    <button
      v-for="code in LANGS"
      :key="code"
      :lang="code"
      :aria-pressed="lang === code"
      @click="setLang(code)"
    >{{ code.toUpperCase() }}</button>
  </div>
</template>

<style scoped>
.seg { display: flex; border: 1px solid var(--line); border-radius: 999px; padding: 2px; }
button { border: 0; background: none; min-width: 38px; min-height: 36px; border-radius: 999px; font-size: 13px; font-weight: 600; color: var(--mut); }
button[aria-pressed=true] { background: var(--ink); color: var(--bg); }
</style>
