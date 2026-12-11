import { ref } from 'vue';

// a ordem define a navegação e os rótulos (t.nav usa o mesmo índice)
export const VIEWS = ['inicio', 'jogo', 'crianca', 'junior', 'pleno', 'senior', 'comparar'];

const read = () => {
  const hash = location.hash.slice(1);
  return VIEWS.includes(hash) ? hash : 'inicio';
};

const current = ref(read());
window.addEventListener('hashchange', () => { current.value = read(); });

export function useHashRoute() {
  return { current, VIEWS };
}
