<script setup>
// miniatura ilustrada de cada fase no mapa
defineProps({ id: { type: String, required: true } });
</script>

<template>
  <svg class="pa" viewBox="0 0 160 84" aria-hidden="true">
    <rect width="160" height="84" rx="12" class="bg" />
    <!-- estado: celular com contador e +1 -->
    <g v-if="id === 'estado'">
      <rect x="56" y="10" width="48" height="66" rx="9" fill="none" stroke="var(--mc)" stroke-width="3" />
      <rect x="62" y="17" width="36" height="34" rx="5" fill="#1b1f2e" />
      <text x="80" y="42" text-anchor="middle" class="big">7</text>
      <rect x="66" y="57" width="28" height="11" rx="5.5" fill="var(--mc)" />
      <text x="80" y="66" text-anchor="middle" class="tiny">+1</text>
      <circle cx="122" cy="30" r="6" fill="var(--sun)" class="bob" /><circle cx="36" cy="52" r="4" fill="var(--mc)" class="bob d2" />
    </g>
    <!-- efeito: caixa de correio e cartas -->
    <g v-else-if="id === 'efeito'">
      <rect x="60" y="34" width="52" height="34" rx="9" fill="var(--mc)" />
      <rect x="82" y="68" width="8" height="10" fill="var(--mut)" />
      <path d="M112 38v-16h12v7h-12" fill="var(--sun)" />
      <g class="fly"><rect x="24" y="18" width="26" height="18" rx="3" fill="var(--card)" stroke="var(--mc)" stroke-width="2" /><path d="M24 19l13 9 13-9" fill="none" stroke="var(--mc)" stroke-width="2" /></g>
    </g>
    <!-- limpeza: relógio vivo e fantasma -->
    <g v-else-if="id === 'limpeza'">
      <circle cx="58" cy="42" r="22" fill="var(--card)" stroke="var(--mc)" stroke-width="3.5" />
      <line x1="58" y1="42" x2="58" y2="27" stroke="var(--ink)" stroke-width="3" stroke-linecap="round" class="spin" />
      <g class="bob"><circle cx="110" cy="40" r="18" fill="none" stroke="var(--ng)" stroke-width="3" stroke-dasharray="5 4" /><line x1="110" y1="40" x2="120" y2="40" stroke="var(--ng)" stroke-width="3" stroke-linecap="round" /></g>
    </g>
    <!-- derivado: recibo com total -->
    <g v-else-if="id === 'derivado'">
      <path d="M52 10h56v62l-7-5-7 5-7-5-7 5-7-5-7 5-7-5-7 5z" fill="var(--card)" stroke="var(--mc)" stroke-width="2.5" />
      <path d="M60 24h40M60 34h28" stroke="var(--mut)" stroke-width="3" stroke-linecap="round" />
      <path d="M60 50h40" stroke="var(--mc)" stroke-width="4" stroke-linecap="round" />
      <circle cx="128" cy="26" r="5" fill="var(--sun)" class="bob" />
    </g>
    <!-- desafio: grade de peças -->
    <g v-else>
      <g v-for="(c, i) in ['var(--re)', 'var(--vu)', 'var(--ng)']" :key="i">
        <rect :x="40 + i * 28" y="16" width="22" height="22" rx="5" :fill="c" :class="{ bob: i === 1 }" />
        <rect :x="40 + i * 28" y="44" width="22" height="22" rx="5" fill="none" :stroke="c" stroke-width="2.5" stroke-dasharray="4 3" />
      </g>
    </g>
  </svg>
</template>

<style scoped>
.pa { width: 100%; height: auto; display: block; }
.bg { fill: color-mix(in srgb, var(--mc) 10%, var(--bg)); }
.big { font: 700 24px "Fredoka", sans-serif; fill: #fff; }
.tiny { font: 700 9px "Fredoka", sans-serif; fill: light-dark(#fff, #10121a); }
.bob { animation: bob 2.4s ease-in-out infinite; }
.d2 { animation-delay: -1.2s; }
.fly { animation: fly 2.6s ease-in-out infinite; }
.spin { transform-origin: 58px 42px; animation: spin 3s steps(12) infinite; }
@keyframes bob { 50% { transform: translateY(-5px); } }
@keyframes fly { 50% { transform: translate(14px, 6px) rotate(6deg); } }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
