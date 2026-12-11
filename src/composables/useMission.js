import { reactive, computed } from 'vue';
import { FW_ORDER } from '../data/missions.js';
import { useSound } from './useSound.js';
import { useProgress, starsFor } from './useProgress.js';
import { useCelebrate } from './useCelebrate.js';

const STEP_MS = 1100;

// um estado por fase, guardado no módulo: sair e voltar não perde o que foi encaixado
const states = new Map();

function freshState() {
  return {
    placed: { r: null, v: null, a: null },
    selected: null,
    status: 'idle',        // idle | running | won | lost
    step: 0,
    failedRuns: 0,
    hints: 0,
    hintSlot: null,
    hintTick: 0,
    notice: null,          // 'fill' quando tentou executar com missão vazia
    timer: null,
  };
}

export function useMission(def) {
  if (!states.has(def.id)) states.set(def.id, reactive(freshState()));
  const state = states.get(def.id);

  const { play } = useSound();
  const { record } = useProgress();
  const { celebrate } = useCelebrate();

  const pieceById = (id) => def.pieces.find((p) => p.id === id);

  // comportamento de cada missão conforme a peça encaixada
  const outcome = computed(() => Object.fromEntries(FW_ORDER.map((fw) => {
    const piece = pieceById(state.placed[fw]);
    if (!piece) return [fw, null];
    return [fw, piece.fw === fw ? piece.b : 'broken'];
  })));

  const tray = computed(() => {
    const used = new Set(Object.values(state.placed));
    return def.pieces.filter((p) => !used.has(p.id));
  });
  const allPlaced = computed(() => FW_ORDER.every((fw) => state.placed[fw]));
  const finished = computed(() => state.status === 'won' || state.status === 'lost');

  function stop() {
    clearTimeout(state.timer);
    state.timer = null;
  }

  // mudar qualquer peça depois de executar volta a simulação ao início
  function touch() {
    if (state.status !== 'running') {
      state.status = 'idle';
      state.step = 0;
    }
    state.notice = null;
  }

  function select(id) {
    if (state.status === 'running') return;
    state.selected = state.selected === id ? null : id;
    if (state.selected) play('pick');
    state.notice = null;
  }

  function place(fw, pieceId = state.selected) {
    if (state.status === 'running' || !pieceId) return false;
    for (const slot of FW_ORDER) if (state.placed[slot] === pieceId) state.placed[slot] = null;
    state.placed[fw] = pieceId;
    state.selected = null;
    state.hintSlot = null;
    touch();
    play('place');
    return true;
  }

  function remove(fw) {
    if (state.status === 'running' || !state.placed[fw]) return;
    state.placed[fw] = null;
    touch();
    play('remove');
  }

  function finish() {
    const won = FW_ORDER.every((fw) => outcome.value[fw] === 'ok');
    if (won) {
      state.status = 'won';
      record(def.id, starsFor(state.failedRuns + state.hints));
      play('win');
      celebrate();
    } else {
      state.status = 'lost';
      state.failedRuns++;
      play('lose');
    }
  }

  function tick() {
    state.step++;
    play('step');
    if (state.step >= def.steps) {
      state.timer = setTimeout(() => { state.timer = null; finish(); }, STEP_MS * 0.6);
    } else {
      state.timer = setTimeout(tick, STEP_MS);
    }
  }

  function run() {
    if (state.status === 'running') return;
    if (!allPlaced.value) {
      state.notice = 'fill';
      play('error');
      return;
    }
    stop();
    state.selected = null;
    state.hintSlot = null;
    state.notice = null;
    state.status = 'running';
    state.step = 0;
    state.timer = setTimeout(tick, 350);
  }

  // dica: mostra a peça certa da primeira missão que ainda não está certa
  function hint() {
    if (state.status === 'running') return;
    const fw = FW_ORDER.find((slot) => outcome.value[slot] !== 'ok');
    if (!fw) return;
    const right = def.pieces.find((p) => p.fw === fw && p.b === 'ok');
    if (state.placed[fw] && state.placed[fw] !== right.id) state.placed[fw] = null;
    touch();
    state.selected = right.id;
    state.hintSlot = fw;
    state.hintTick++;
    state.hints++;
    play('pick');
  }

  function reset() {
    stop();
    Object.assign(state, freshState());
  }

  return { state, outcome, tray, allPlaced, finished, pieceById, select, place, remove, run, hint, reset };
}
