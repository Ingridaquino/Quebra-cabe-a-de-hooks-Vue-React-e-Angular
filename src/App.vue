<script setup>
import { computed, watch, nextTick } from 'vue';
import SkipLink from './components/layout/SkipLink.vue';
import AppNav from './components/layout/AppNav.vue';
import BackToTop from './components/layout/BackToTop.vue';
import HomeView from './views/HomeView.vue';
import PuzzleView from './views/PuzzleView.vue';
import KidsView from './views/KidsView.vue';
import JuniorView from './views/JuniorView.vue';
import MidView from './views/MidView.vue';
import SeniorView from './views/SeniorView.vue';
import CompareView from './views/CompareView.vue';
import { useHashRoute } from './composables/useHashRoute.js';
import { focusPageTitle } from './composables/focus.js';

const { current } = useHashRoute();

const views = {
  inicio: HomeView,
  jogo: PuzzleView,
  crianca: KidsView,
  junior: JuniorView,
  pleno: MidView,
  senior: SeniorView,
  comparar: CompareView,
};
const view = computed(() => views[current.value]);

// ao trocar de seção: volta ao topo e leva o foco ao título (leitores de tela)
watch(current, async () => {
  window.scrollTo(0, 0);
  await nextTick();
  focusPageTitle();
});
</script>

<template>
  <SkipLink />
  <AppNav />
  <main id="main" tabindex="-1">
    <component :is="view" :key="current" class="view wrap" />
  </main>
  <BackToTop />
</template>
