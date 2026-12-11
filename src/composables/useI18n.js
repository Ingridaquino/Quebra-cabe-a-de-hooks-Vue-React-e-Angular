import { ref, computed, watchEffect } from 'vue';
import { MESSAGES } from '../i18n/messages.js';
import { MISSION_TEXT } from '../i18n/missions.js';
import { storage } from './storage.js';

export const LANGS = ['pt', 'en', 'es'];

function initialLang() {
  const saved = storage.get('hk-lang');
  if (LANGS.includes(saved)) return saved;
  const nav = (navigator.language || 'pt').slice(0, 2);
  return LANGS.includes(nav) ? nav : 'pt';
}

// estado no nível do módulo: todos os componentes compartilham o mesmo idioma
const lang = ref(initialLang());
// t.ms guarda os textos das fases-missão e do novo início
const t = computed(() => ({ ...MESSAGES[lang.value], ms: MISSION_TEXT[lang.value] }));

watchEffect(() => {
  document.documentElement.lang = t.value.html;
  document.title = t.value.title;
});

export function useI18n() {
  function setLang(next) {
    if (!LANGS.includes(next)) return;
    lang.value = next;
    storage.set('hk-lang', next);
  }
  return { lang, t, setLang };
}
