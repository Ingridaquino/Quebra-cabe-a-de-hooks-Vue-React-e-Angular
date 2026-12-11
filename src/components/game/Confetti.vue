<script setup>
import { ref, watch } from 'vue';
import { useCelebrate } from '../../composables/useCelebrate.js';

const COLORS = ['var(--m1)', 'var(--m2)', 'var(--m3)', 'var(--m4)', 'var(--sun)', 'var(--vu)', 'var(--re)'];
const { bursts } = useCelebrate();
const pieces = ref([]);
let timer;

watch(bursts, () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  pieces.value = Array.from({ length: 90 }, (_, i) => ({
    id: `${bursts.value}-${i}`,
    left: Math.random() * 100,
    delay: Math.random() * 0.4,
    dur: 1.6 + Math.random() * 1.2,
    drift: (Math.random() - 0.5) * 240,
    spin: (Math.random() - 0.5) * 1080,
    color: COLORS[i % COLORS.length],
    w: 6 + Math.random() * 6,
    round: Math.random() > 0.6,
  }));
  clearTimeout(timer);
  timer = setTimeout(() => { pieces.value = []; }, 3200);
});
</script>

<template>
  <div v-if="pieces.length" class="confetti" aria-hidden="true">
    <i
      v-for="p in pieces"
      :key="p.id"
      :style="{
        left: p.left + '%',
        width: p.w + 'px',
        height: (p.round ? p.w : p.w * 0.45) + 'px',
        borderRadius: p.round ? '50%' : '2px',
        background: p.color,
        animationDuration: p.dur + 's',
        animationDelay: p.delay + 's',
        '--drift': p.drift + 'px',
        '--spin': p.spin + 'deg',
      }"
    ></i>
  </div>
</template>

<style scoped>
.confetti { position: fixed; inset: 0; pointer-events: none; z-index: 50; overflow: hidden; }
i { position: absolute; top: -20px; animation: fall linear forwards; }
@keyframes fall { to { transform: translate(var(--drift), 105vh) rotate(var(--spin)); } }
</style>
