import { reactive } from 'vue';
import { DEMO, HIT } from '../data/code.js';

export const FRAMEWORKS = ['r', 'v', 'a'];

// estado do contador da página inicial; sobrevive à troca de idioma e de seção
const state = reactive({
  num: 0,
  pulse: 0,           // muda a cada clique para os painéis acenderem as linhas
  sayIndex: null,     // null = mensagem inicial
  counts: { r: DEMO.r.length, v: DEMO.v.length, a: DEMO.a.length },
});

export function useCounterDemo() {
  function increment(sayCount) {
    state.num++;
    state.pulse++;
    state.sayIndex = Math.min(state.num - 1, sayCount - 1);
    for (const f of FRAMEWORKS) state.counts[f] += HIT[f].length;
  }

  function reset() {
    state.num = 0;
    state.sayIndex = null;
    for (const f of FRAMEWORKS) state.counts[f] = DEMO[f].length;
  }

  return { state, increment, reset };
}
