import { ref, computed } from 'vue';
import { storage } from './storage.js';

const STEPS = [1, 1.15, 1.3];
const saved = Number(storage.get('hk-zoom'));
const index = ref(STEPS[saved] ? saved : 0);

function apply() {
  document.body.style.zoom = STEPS[index.value];
}

export function applySavedZoom() {
  apply();
}

export function useZoom() {
  const percent = computed(() => Math.round(STEPS[index.value] * 100));
  const isMax = computed(() => index.value === STEPS.length - 1);

  function cycle() {
    index.value = (index.value + 1) % STEPS.length;
    storage.set('hk-zoom', index.value);
    apply();
  }

  return { percent, isMax, cycle };
}
