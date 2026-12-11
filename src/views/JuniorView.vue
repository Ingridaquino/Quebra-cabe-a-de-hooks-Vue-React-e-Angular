<script setup>
import { computed } from 'vue';
import PageHeader from '../components/shared/PageHeader.vue';
import LearnTabs from '../components/shared/LearnTabs.vue';
import PageNav from '../components/shared/PageNav.vue';
import CodeTabs from '../components/shared/CodeTabs.vue';
import RichList from '../components/shared/RichList.vue';
import { CODE } from '../data/code.js';
import { useI18n } from '../composables/useI18n.js';

const FWS = [{ fw: 'r', name: 'React' }, { fw: 'v', name: 'Vue' }, { fw: 'a', name: 'Angular' }];

const { t } = useI18n();
const jr = computed(() => t.value.jr);
const counterTabs = computed(() => FWS.map(({ fw, name }, i) => ({ label: name, c: fw, code: CODE.jr[fw], note: jr.value.notes[i] })));
</script>

<template>
  <section>
    <LearnTabs />
    <PageHeader :kicker="jr.k" :title="jr.h" :lead="jr.lead" />

    <div class="sec">
      <h2>{{ jr.s1 }}</h2>
      <CodeTabs :label="jr.s1" :items="counterTabs" />
    </div>

    <div class="sec">
      <h2>{{ jr.s2 }}</h2>
      <div class="errs">
        <div v-for="({ fw, name }, i) in FWS" :key="fw" class="err" :class="fw">
          <h3>{{ name }}</h3>
          <RichList :items="jr.errs[i]" />
        </div>
      </div>
    </div>

    <div class="sec">
      <h2>{{ jr.s3 }}</h2>
      <RichList :items="jr.steps" ordered />
      <p v-html="jr.after"></p>
    </div>

    <PageNav prev="crianca" next="pleno" />
  </section>
</template>

<style scoped>
.errs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-top: 14px; }
.err { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 14px; font-size: 15px; }
.err h3 { color: var(--c); font-size: 16px; }
.err :deep(ul) { margin: 8px 0 0; padding-left: 18px; }
@media (max-width: 780px) { .errs { grid-template-columns: minmax(0, 1fr); } }
</style>
