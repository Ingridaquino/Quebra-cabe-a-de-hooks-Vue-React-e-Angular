<script setup>
import { computed } from 'vue';
import DemoPane from './DemoPane.vue';
import { DEMO, HIT } from '../../data/code.js';
import { useI18n } from '../../composables/useI18n.js';
import { useCounterDemo, FRAMEWORKS } from '../../composables/useCounterDemo.js';

const NAMES = { r: 'React', v: 'Vue', a: 'Angular' };
const APIS = { r: 'useState', v: 'ref', a: 'signal' };

const { t } = useI18n();
const { state, increment, reset } = useCounterDemo();
const home = computed(() => t.value.home);
const message = computed(() => (state.sayIndex === null ? home.value.init : home.value.say[state.sayIndex]));
</script>

<template>
  <div class="ctl">
    <button class="big" @click="increment(home.say.length)">{{ home.btn }}: {{ state.num }}&nbsp; +1</button>
    <button class="ghost" @click="reset">{{ home.zero }}</button>
  </div>
  <p class="say" aria-live="polite">{{ message }}</p>
  <div class="demo">
    <DemoPane
      v-for="f in FRAMEWORKS"
      :key="f"
      :fw="f"
      :name="NAMES[f]"
      :api="APIS[f]"
      :lines="DEMO[f]"
      :hits="HIT[f]"
      :count="state.counts[f]"
      :pulse="state.pulse"
      :count-label="home.lines"
    />
  </div>
</template>

<style scoped>
.ctl { display: flex; align-items: center; gap: 18px; margin-top: 22px; flex-wrap: wrap; }
.big { min-height: 48px; padding: 0 22px; border-radius: 999px; border: 0; background: var(--ink); color: var(--bg); font-weight: 600; font-size: 16px; }
.big:active { transform: scale(.97); }
.say { font-size: 15px; color: var(--mut); max-width: 70ch; margin: 14px 0 0; min-height: 3em; }
.demo { margin-top: 20px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
@media (max-width: 780px) { .demo { grid-template-columns: minmax(0, 1fr); } }
</style>
