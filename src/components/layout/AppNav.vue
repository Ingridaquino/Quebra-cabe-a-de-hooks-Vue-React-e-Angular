<script setup>
import { computed, watch, nextTick, useTemplateRef } from 'vue';
import LangSwitch from './LangSwitch.vue';
import FontSizeButton from './FontSizeButton.vue';
import ThemeToggle from './ThemeToggle.vue';
import SoundToggle from './SoundToggle.vue';
import Mascot from '../game/Mascot.vue';
import { useI18n } from '../../composables/useI18n.js';
import { useHashRoute, LEARN_VIEWS } from '../../composables/useHashRoute.js';
import { useProgress, MAX_STARS } from '../../composables/useProgress.js';
import { MISSIONS } from '../../data/missions.js';

const { t } = useI18n();
const { current } = useHashRoute();
const { stars, total } = useProgress();
const links = useTemplateRef('links');

// itens do menu: fases numeradas, desafio, "Aprender" (agrupa os níveis) e comparativo
const items = computed(() => [
  { id: 'inicio', label: t.value.ms.labels.inicio },
  ...MISSIONS.map((m, i) => ({ id: m.id, label: t.value.ms.labels[m.id], num: i + 1, color: m.color, done: stars[m.id] > 0 })),
  { id: 'jogo', label: t.value.ms.labels.jogo, done: stars.desafio > 0 },
  { id: 'crianca', label: t.value.ms.labels.aprender, group: LEARN_VIEWS },
  { id: 'comparar', label: t.value.ms.labels.comparar },
]);
const isCurrent = (it) => (it.group ? it.group.includes(current.value) : current.value === it.id);

// no celular a lista de seções rola de lado: mantém a seção atual à vista
watch(current, async () => {
  await nextTick();
  links.value?.querySelector('[aria-current=page]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
});
</script>

<template>
  <nav class="nav" :aria-label="t.navL">
    <div class="wrap">
      <a class="brand" href="#inicio">
        <Mascot class="logo" color="var(--m1)" />
        <span>Hooks Lab</span>
      </a>
      <div ref="links" class="links">
        <a
          v-for="it in items"
          :key="it.id"
          :href="'#' + it.id"
          :aria-current="isCurrent(it) ? 'page' : undefined"
          :style="it.color ? { '--mc': it.color } : null"
        >
          <span v-if="it.num" class="num" :class="{ done: it.done }" aria-hidden="true">{{ it.done ? '✓' : it.num }}</span>
          {{ it.label }}
        </a>
      </div>
      <div class="tools">
        <span class="score" :title="t.ms.starsTotal(total, MAX_STARS)">
          <span class="sr">{{ t.ms.starsTotal(total, MAX_STARS) }}</span>
          <span aria-hidden="true">★ {{ total }}/{{ MAX_STARS }}</span>
        </span>
        <SoundToggle />
        <LangSwitch />
        <FontSizeButton />
        <ThemeToggle />
      </div>
    </div>
  </nav>
</template>

<style scoped>
.nav { position: sticky; top: 0; z-index: 10; background: color-mix(in srgb, var(--bg) 88%, transparent); backdrop-filter: blur(12px); border-bottom: 2px solid var(--line); }
.wrap { display: flex; align-items: center; gap: 8px 14px; max-width: 1240px; }
.brand { font: 700 17px "Fredoka", "Space Grotesk", sans-serif; white-space: nowrap; text-decoration: none; display: flex; gap: 6px; align-items: center; }
.logo { width: 34px; height: 34px; }
.links { display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; flex: 1; padding: 8px 0; }
.links a { flex: none; display: flex; align-items: center; gap: 6px; text-decoration: none; padding: 6px 11px; border-radius: 999px; font-size: 14px; font-weight: 600; color: var(--mut); border: 2px solid transparent; transition: color .2s, border-color .2s, background .2s; }
.links a:hover { color: var(--ink); }
.links a[aria-current=page] { color: var(--ink); border-color: var(--mc, var(--ink)); background: color-mix(in srgb, var(--mc, var(--ink)) 10%, transparent); }
.num { width: 20px; height: 20px; border-radius: 50%; display: grid; place-items: center; font-size: 11.5px; font-weight: 800; background: var(--mc); color: light-dark(#fff, #10121a); }
.num.done { background: var(--vu); }
.tools { display: flex; align-items: center; gap: 6px; flex: none; }
.score { font: 700 14px "Fredoka", sans-serif; color: var(--sun); white-space: nowrap; padding: 0 4px; }
@media (max-width: 1280px) {
  .wrap { flex-wrap: wrap; padding-top: 8px; }
  .links { order: 3; flex-basis: 100%; margin-inline: -4px; padding-top: 2px; }
  .brand { flex: 1; }
}
@media (max-width: 480px) { .brand span { display: none; } .score { padding: 0; } }
</style>
