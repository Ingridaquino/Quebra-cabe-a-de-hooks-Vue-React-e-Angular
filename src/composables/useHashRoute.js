import { ref } from 'vue';

// seções da página, na ordem da navegação "anterior / próximo"
export const VIEWS = ['inicio', 'estado', 'efeito', 'limpeza', 'derivado', 'jogo', 'crianca', 'junior', 'pleno', 'senior', 'comparar'];
// as quatro leituras por nível ficam agrupadas em "Aprender"
export const LEARN_VIEWS = ['crianca', 'junior', 'pleno', 'senior'];

const read = () => {
  const hash = location.hash.slice(1);
  return VIEWS.includes(hash) ? hash : 'inicio';
};

const current = ref(read());
window.addEventListener('hashchange', () => { current.value = read(); });

export function useHashRoute() {
  return { current, VIEWS };
}
