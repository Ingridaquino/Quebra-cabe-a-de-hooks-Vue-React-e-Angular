import { reactive, computed } from 'vue';
import { PZ } from '../data/code.js';
import { useSound } from './useSound.js';
import { useProgress } from './useProgress.js';
import { useCelebrate } from './useCelebrate.js';

export const TOTAL = PZ.length * 3;

// id de peça e de espaço: framework + linha, ex. "r0" = React, linha 0
const ALL_IDS = PZ.flatMap((_, row) => ['r', 'v', 'a'].map((f) => f + row));
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

export const parseId = (id) => ({ fw: id[0], row: Number(id.slice(1)) });
export const codeOf = (id) => { const { fw, row } = parseId(id); return PZ[row][fw]; };

// estado compartilhado no nível do módulo
const state = reactive({
  order: shuffle(ALL_IDS),
  placed: new Set(),
  selected: null,
  errors: 0,
  hints: 0,
  feedback: null,     // { kind: 'ok'|'no'|'sel'|'pick'|'hint', id, slot }
  flash: null,        // { id, kind: 'bad'|'hint', n } para animar um espaço
});

let flashCount = 0;
const flash = (id, kind) => { state.flash = { id, kind, n: ++flashCount }; };

// 24 peças: 3 estrelas sem tropeços, 2 com até 3, 1 com mais
const puzzleStars = (slips) => (slips === 0 ? 3 : slips <= 3 ? 2 : 1);

export function usePuzzle() {
  const { play } = useSound();
  const { record } = useProgress();
  const { celebrate } = useCelebrate();
  const remaining = computed(() => state.order.filter((id) => !state.placed.has(id)));
  const done = computed(() => state.placed.size === TOTAL);

  function select(id) {
    state.selected = state.selected === id ? null : id;
    state.feedback = state.selected ? { kind: 'sel', id } : null;
    if (state.selected) play('pick');
  }

  function place(slotId, pieceId = state.selected) {
    if (state.placed.has(slotId)) return false;
    if (!pieceId) { state.feedback = { kind: 'pick' }; return false; }
    if (pieceId === slotId) {
      state.placed.add(slotId);
      state.selected = null;
      state.feedback = { kind: 'ok', id: pieceId };
      if (state.placed.size === TOTAL) {
        record('desafio', puzzleStars(state.errors + state.hints));
        play('win');
        celebrate();
      } else {
        play('place');
      }
      return true;
    }
    state.errors++;
    state.feedback = { kind: 'no', id: pieceId, slot: slotId };
    flash(slotId, 'bad');
    play('error');
    return false;
  }

  function hint() {
    const id = state.selected || remaining.value[0];
    if (!id) return null;
    state.selected = id;
    state.hints++;
    state.feedback = { kind: 'hint', id };
    flash(id, 'hint');
    return id;
  }

  function reset() {
    state.order = shuffle(ALL_IDS);
    state.placed = new Set();
    state.selected = null;
    state.errors = 0;
    state.hints = 0;
    state.feedback = null;
  }

  return { state, remaining, done, select, place, hint, reset };
}
