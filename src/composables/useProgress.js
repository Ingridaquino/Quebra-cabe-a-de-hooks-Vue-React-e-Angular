import { reactive, computed } from 'vue';
import { storage } from './storage.js';
import { MISSION_IDS } from '../data/missions.js';

// estrelas por fase (0 a 3); o desafio final também vale até 3
export const PROGRESS_IDS = [...MISSION_IDS, 'desafio'];
export const MAX_STARS = PROGRESS_IDS.length * 3;

function load() {
  try {
    const raw = JSON.parse(storage.get('hk-stars') || '{}');
    return Object.fromEntries(PROGRESS_IDS.map((id) => [id, Math.min(3, Math.max(0, Number(raw[id]) || 0))]));
  } catch {
    return Object.fromEntries(PROGRESS_IDS.map((id) => [id, 0]));
  }
}

const stars = reactive(load());

// 3 estrelas sem erros nem dicas; perde uma por tropeço, mínimo de 1
export const starsFor = (slips) => Math.max(1, 3 - slips);

export function useProgress() {
  const total = computed(() => PROGRESS_IDS.reduce((sum, id) => sum + stars[id], 0));
  const completed = computed(() => MISSION_IDS.filter((id) => stars[id] > 0).length);

  function record(id, value) {
    if (value <= stars[id]) return;
    stars[id] = value;
    storage.set('hk-stars', JSON.stringify(stars));
  }

  function clearAll() {
    for (const id of PROGRESS_IDS) stars[id] = 0;
    storage.set('hk-stars', '{}');
  }

  return { stars, total, completed, record, clearAll };
}
