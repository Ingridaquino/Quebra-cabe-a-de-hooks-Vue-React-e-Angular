<script setup>
import { useI18n, LANGS } from '../../composables/useI18n.js';

const NAMES = { pt: 'Português', en: 'English', es: 'Español' };
const { lang, t, setLang } = useI18n();
</script>

<template>
  <label class="lang">
    <span class="sr">{{ t.ms.langL }}</span>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
    </svg>
    <select :value="lang" @change="setLang($event.target.value)">
      <option v-for="code in LANGS" :key="code" :value="code" :lang="code">{{ code.toUpperCase() }} · {{ NAMES[code] }}</option>
    </select>
    <span class="code" aria-hidden="true">{{ lang.toUpperCase() }}</span>
  </label>
</template>

<style scoped>
.lang { position: relative; display: flex; align-items: center; gap: 4px; height: 40px; padding: 0 10px; border: 1px solid var(--line); border-radius: 999px; font: 700 13px "Fredoka", sans-serif; }
.lang:hover { border-color: var(--mut); }
.lang:focus-within { outline: 3px solid var(--ink); outline-offset: 2px; }
svg { width: 16px; height: 16px; }
/* o select fica invisível por cima: abre a lista nativa, ótima no celular */
select { position: absolute; inset: 0; opacity: 0; cursor: pointer; font-size: 16px; }
</style>
