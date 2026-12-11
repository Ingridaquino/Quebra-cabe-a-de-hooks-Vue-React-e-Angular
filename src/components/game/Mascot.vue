<script setup>
// O Gancho: uma peça de quebra-cabeça com rosto. O humor muda olhos e boca.
defineProps({
  mood: { type: String, default: 'idle' }, // idle | happy | sad | think
  color: { type: String, default: 'var(--m1)' },
});
</script>

<template>
  <svg class="mascot" :class="mood" viewBox="0 0 120 120" aria-hidden="true" :style="{ '--body': color }">
    <ellipse cx="58" cy="112" rx="34" ry="5" class="shadow" />
    <g class="body">
      <!-- corpo de peça: quadrado com encaixes em cima e à direita -->
      <path
        d="M24 34h24a12 12 0 1 1 24 0h22a6 6 0 0 1 6 6v20a12 12 0 1 1 0 24v14a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6V40a6 6 0 0 1 6-6z"
        fill="var(--body)"
      />
      <path d="M24 34h24a12 12 0 1 1 24 0h22a6 6 0 0 1 6 6v6H18v-6a6 6 0 0 1 6-6z" fill="#fff" opacity=".18" />
      <!-- gancho na cabeça -->
      <path d="M60 22c0-8 10-8 10-2" fill="none" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round" class="hook" />
      <!-- rosto -->
      <rect x="30" y="50" width="56" height="40" rx="14" class="face" />
      <g class="eyes">
        <template v-if="mood === 'happy'">
          <path d="M42 68q5-7 10 0M64 68q5-7 10 0" fill="none" stroke="#7ff0c4" stroke-width="3.5" stroke-linecap="round" />
        </template>
        <template v-else-if="mood === 'sad'">
          <path d="M42 64l9 3M74 64l-9 3" stroke="#ffb3b3" stroke-width="3" stroke-linecap="round" />
          <circle cx="47" cy="70" r="3.5" fill="#ffb3b3" /><circle cx="69" cy="70" r="3.5" fill="#ffb3b3" />
        </template>
        <template v-else>
          <circle cx="47" :cy="mood === 'think' ? 64 : 67" r="4.5" fill="#7ff0c4" class="eye" />
          <circle cx="69" :cy="mood === 'think' ? 64 : 67" r="4.5" fill="#7ff0c4" class="eye" />
        </template>
      </g>
      <path v-if="mood === 'happy'" d="M48 78q10 9 20 0" fill="none" stroke="#7ff0c4" stroke-width="3.5" stroke-linecap="round" />
      <path v-else-if="mood === 'sad'" d="M50 82q8-6 16 0" fill="none" stroke="#ffb3b3" stroke-width="3" stroke-linecap="round" />
      <circle v-else-if="mood === 'think'" cx="58" cy="80" r="3.5" fill="#7ff0c4" />
      <path v-else d="M50 79q8 5 16 0" fill="none" stroke="#7ff0c4" stroke-width="3" stroke-linecap="round" />
      <circle cx="36" cy="80" r="3" fill="#ff8fb1" opacity=".6" /><circle cx="80" cy="80" r="3" fill="#ff8fb1" opacity=".6" />
    </g>
  </svg>
</template>

<style scoped>
.mascot { display: block; overflow: visible; }
.shadow { fill: var(--ink); opacity: .12; }
.face { fill: #1b1f2e; }
.body { transform-origin: 58px 110px; animation: breathe 3.2s ease-in-out infinite; }
.happy .body { animation: hop .6s ease-out 2; }
.sad .body { animation: droop .8s ease-out forwards; }
.think .hook { animation: wiggle 1s ease-in-out infinite; transform-origin: 62px 26px; }
.eye { animation: blink 4.5s infinite; transform-box: fill-box; transform-origin: center; }
@keyframes breathe { 50% { transform: scaleY(1.03) translateY(-1px); } }
@keyframes hop { 40% { transform: translateY(-12px) rotate(-4deg); } 70% { transform: translateY(0) scaleY(.94); } }
@keyframes droop { to { transform: translateY(3px) rotate(4deg); } }
@keyframes wiggle { 50% { transform: rotate(-14deg); } }
@keyframes blink { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(.1); } }
</style>
