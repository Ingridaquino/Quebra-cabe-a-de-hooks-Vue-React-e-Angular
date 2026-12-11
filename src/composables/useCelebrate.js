import { ref } from 'vue';

// cada chamada de celebrate() dispara uma chuva de confete (Confetti.vue observa)
const bursts = ref(0);

export function useCelebrate() {
  const celebrate = () => { bursts.value++; };
  return { bursts, celebrate };
}
