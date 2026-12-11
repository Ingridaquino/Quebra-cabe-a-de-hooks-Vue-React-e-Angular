<script setup>
import { computed } from 'vue';
import PageHeader from '../components/shared/PageHeader.vue';
import LearnTabs from '../components/shared/LearnTabs.vue';
import PageNav from '../components/shared/PageNav.vue';
import RichList from '../components/shared/RichList.vue';
import { useI18n } from '../composables/useI18n.js';

const FWS = [{ fw: 'r', name: 'React' }, { fw: 'v', name: 'Vue' }, { fw: 'a', name: 'Angular' }];
const { t } = useI18n();
const sr = computed(() => t.value.sr);
</script>

<template>
  <section>
    <LearnTabs />
    <PageHeader :kicker="sr.k" :title="sr.h" :lead="sr.lead" />

    <div class="sec">
      <h2>{{ sr.s1 }}</h2>
      <div class="flow">
        <div v-for="({ fw, name }, i) in FWS" :key="fw" :class="fw">
          <h3>{{ name }}</h3>
          <ol class="chain">
            <li v-for="(step, j) in sr.chain[i]" :key="j">{{ step }}</li>
          </ol>
        </div>
      </div>
      <p v-html="sr.p1"></p>
    </div>

    <div class="sec"><h2>{{ sr.s2 }}</h2><RichList :items="sr.l2" /></div>
    <div class="sec"><h2>{{ sr.s3 }}</h2><RichList :items="sr.l3" /></div>
    <div class="sec"><h2>{{ sr.s4 }}</h2><RichList :items="sr.l4" /></div>

    <PageNav prev="pleno" next="comparar" />
  </section>
</template>

<style scoped>
.flow { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-top: 14px; }
.flow > div { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 14px; }
h3 { color: var(--c); font-size: 16px; }
.chain { list-style: none; padding: 0; margin: 10px 0 0; display: flex; flex-direction: column; gap: 18px; font-size: 14px; }
.chain li { padding: 6px 10px; border-radius: 6px; background: color-mix(in srgb, var(--c) 9%, transparent); position: relative; }
.chain li + li::before { content: "↓"; position: absolute; top: -19px; left: 50%; color: var(--mut); font-size: 12px; }
@media (max-width: 780px) { .flow { grid-template-columns: minmax(0, 1fr); } }
</style>
