<script setup>
import { computed } from 'vue';
import PageHeader from '../components/shared/PageHeader.vue';
import LearnTabs from '../components/shared/LearnTabs.vue';
import PageNav from '../components/shared/PageNav.vue';
import CodeTabs from '../components/shared/CodeTabs.vue';
import RichList from '../components/shared/RichList.vue';
import { CODE } from '../data/code.js';
import { useI18n } from '../composables/useI18n.js';

const { t } = useI18n();
const pl = computed(() => t.value.pl);

const staleTabs = computed(() => [
  { label: pl.value.tBug, c: 'r', code: CODE.staleBug(pl.value.cm), note: pl.value.nBug },
  { label: pl.value.tOk, c: 'r', code: CODE.staleOk, note: pl.value.nOk },
  { label: 'Vue / Angular', c: 'v', code: CODE.staleVA, note: pl.value.nVA },
]);
const cleanupTabs = [
  { label: 'React', c: 'r', code: CODE.clean.r },
  { label: 'Vue', c: 'v', code: CODE.clean.v },
  { label: 'Angular', c: 'a', code: CODE.clean.a },
];
</script>

<template>
  <section>
    <LearnTabs />
    <PageHeader :kicker="pl.k" :title="pl.h" :lead="pl.lead" />

    <div class="sec">
      <h2>{{ pl.s1 }}</h2>
      <p v-html="pl.p1"></p>
      <CodeTabs :label="pl.s1" :items="staleTabs" />
    </div>

    <div class="sec">
      <h2>{{ pl.s2 }}</h2>
      <p>{{ pl.p2 }}</p>
      <CodeTabs :label="pl.s2" :items="cleanupTabs" />
    </div>

    <div class="sec">
      <h2>{{ pl.s3 }}</h2>
      <p>{{ pl.p3 }}</p>
      <pre><code>{{ CODE.derive }}</code></pre>
      <p v-html="pl.p3b"></p>
    </div>

    <div class="sec">
      <h2>{{ pl.s4 }}</h2>
      <p>{{ pl.p4 }}</p>
      <RichList :items="pl.l4" />
    </div>

    <div class="sec">
      <h2>{{ pl.s5 }}</h2>
      <RichList :items="pl.l5" />
    </div>

    <PageNav prev="junior" next="senior" />
  </section>
</template>
