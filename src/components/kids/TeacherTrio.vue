<script setup>
// texts: [react, vue, angular] com HTML simples dos textos traduzidos
defineProps({ texts: { type: Array, required: true } });
const ITEMS = [{ fw: 'r', name: 'React' }, { fw: 'v', name: 'Vue' }, { fw: 'a', name: 'Angular' }];
</script>

<template>
  <div class="trio">
    <div v-for="(item, i) in ITEMS" :key="item.fw" :class="item.fw">
      <!-- React: apaga a lousa inteira -->
      <svg v-if="item.fw === 'r'" viewBox="0 0 200 120" aria-hidden="true">
        <rect x="10" y="10" width="150" height="90" rx="6" fill="var(--ink)" opacity=".85" />
        <path d="M30 35h80M30 55h100M30 75h60" stroke="var(--bg)" stroke-width="3" opacity=".5" stroke-linecap="round" />
        <rect x="130" y="64" width="54" height="26" rx="5" transform="rotate(-18 157 77)" fill="var(--re)" />
      </svg>
      <!-- Vue: troca só um post-it -->
      <svg v-else-if="item.fw === 'v'" viewBox="0 0 200 120" aria-hidden="true">
        <rect x="10" y="10" width="180" height="100" rx="6" fill="var(--line)" />
        <g fill="var(--sun)" opacity=".7">
          <rect x="24" y="24" width="44" height="34" rx="3" /><rect x="78" y="24" width="44" height="34" rx="3" />
          <rect x="24" y="66" width="44" height="34" rx="3" /><rect x="78" y="66" width="44" height="34" rx="3" />
        </g>
        <rect x="132" y="24" width="44" height="34" rx="3" fill="var(--vu)" />
        <text x="154" y="47" text-anchor="middle" class="four">4</text>
      </svg>
      <!-- Angular: escola com secretaria e sinal -->
      <svg v-else viewBox="0 0 200 120" aria-hidden="true">
        <path d="M30 110V50l50-30 50 30v60z" fill="var(--line)" />
        <rect x="65" y="72" width="30" height="38" fill="var(--ng)" />
        <rect x="40" y="58" width="16" height="14" fill="var(--card)" />
        <rect x="104" y="58" width="16" height="14" fill="var(--card)" />
        <path d="M160 40a14 14 0 0 1 14 14v12h-28V54a14 14 0 0 1 14-14z" fill="var(--sun)" />
        <circle cx="160" cy="70" r="4" fill="var(--sun)" />
      </svg>
      <b>{{ item.name }}</b>
      <p v-html="texts[i]"></p>
    </div>
  </div>
</template>

<style scoped>
.trio { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-top: 20px; }
.trio > div { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 14px; }
svg { width: 100%; height: 120px; }
b { color: var(--c); font: 600 17px "Space Grotesk", sans-serif; }
p { margin: 6px 0 0; font-size: 15px; }
.four { font: 700 15px "Space Grotesk", sans-serif; fill: var(--bg); }
@media (max-width: 700px) { .trio { grid-template-columns: minmax(0, 1fr); } }
</style>
