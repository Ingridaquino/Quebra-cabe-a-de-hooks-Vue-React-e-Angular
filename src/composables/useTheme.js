import { ref, onMounted, onUnmounted } from 'vue';
import { storage } from './storage.js';

const root = document.documentElement;
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

// Usamos data-hk (e não data-theme) porque o app que hospeda a página
// pode controlar data-theme e desfazer a escolha do usuário.
function setTheme(name) {
  root.dataset.hk = name;
  root.style.setProperty('color-scheme', name, 'important');
}

function currentTheme() {
  return root.dataset.hk || root.dataset.theme || (systemDark.matches ? 'dark' : 'light');
}

export function applySavedTheme() {
  const saved = storage.get('hk-theme');
  if (saved === 'dark' || saved === 'light') setTheme(saved);
}

export function useTheme() {
  const theme = ref(currentTheme());
  const sync = () => { theme.value = currentTheme(); };
  let observer;

  onMounted(() => {
    systemDark.addEventListener('change', sync);
    observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-hk'] });
  });
  onUnmounted(() => {
    systemDark.removeEventListener('change', sync);
    observer?.disconnect();
  });

  function toggle() {
    const next = theme.value === 'dark' ? 'light' : 'dark';
    setTheme(next);
    storage.set('hk-theme', next);
    theme.value = next;
  }

  return { theme, toggle };
}
