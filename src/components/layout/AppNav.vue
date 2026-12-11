<script setup>
import { watch, nextTick, useTemplateRef } from 'vue';
import LangSwitch from './LangSwitch.vue';
import FontSizeButton from './FontSizeButton.vue';
import ThemeToggle from './ThemeToggle.vue';
import { useI18n } from '../../composables/useI18n.js';
import { useHashRoute } from '../../composables/useHashRoute.js';

const { t } = useI18n();
const { current, VIEWS } = useHashRoute();
const links = useTemplateRef('links');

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
        <span class="dots" aria-hidden="true"><i class="r"></i><i class="v"></i><i class="a"></i></span>Hooks
      </a>
      <div ref="links" class="links">
        <a
          v-for="(id, i) in VIEWS"
          :key="id"
          :href="'#' + id"
          :aria-current="current === id ? 'page' : undefined"
        >{{ t.nav[i] }}</a>
      </div>
      <div class="tools">
        <LangSwitch />
        <FontSizeButton />
        <ThemeToggle />
      </div>
    </div>
  </nav>
</template>

<style scoped>
.nav { position: sticky; top: 0; z-index: 10; background: color-mix(in srgb, var(--bg) 90%, transparent); backdrop-filter: blur(10px); border-bottom: 1px solid var(--line); }
.wrap { display: flex; align-items: center; gap: 8px 18px; }
.brand { font: 700 16px "Space Grotesk", sans-serif; white-space: nowrap; text-decoration: none; display: flex; gap: 6px; align-items: center; }
.dots i { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 3px; background: var(--c); }
.links { display: flex; gap: 2px; overflow-x: auto; scrollbar-width: none; flex: 1; }
.links a { flex: none; text-decoration: none; padding: 16px 9px; font-size: 14.5px; color: var(--mut); border-bottom: 2px solid transparent; }
.links a:hover { color: var(--ink); }
.links a[aria-current=page] { color: var(--ink); border-color: var(--ink); font-weight: 600; }
.tools { display: flex; align-items: center; gap: 6px; flex: none; }
@media (max-width: 760px) {
  .wrap { flex-wrap: wrap; padding-top: 8px; }
  .links { order: 3; flex-basis: 100%; margin-inline: -6px; }
  .links a { padding: 10px 8px; }
  .brand { flex: 1; }
}
</style>
