<script setup>
import { computed } from 'vue';
import PageHeader from '../components/shared/PageHeader.vue';
import PageNav from '../components/shared/PageNav.vue';
import { useI18n } from '../composables/useI18n.js';

const COLS = [{ fw: 'r', name: 'React' }, { fw: 'v', name: 'Vue' }, { fw: 'a', name: 'Angular' }];
const { t } = useI18n();
const cmp = computed(() => t.value.cmp);
</script>

<template>
  <section>
    <PageHeader :kicker="cmp.k" :title="cmp.h" :lead="cmp.lead" />

    <table class="stack">
      <caption class="sr">{{ cmp.h }}</caption>
      <thead>
        <tr>
          <th scope="col">{{ cmp.head }}</th>
          <th v-for="c in COLS" :key="c.fw" scope="col" :class="c.fw">{{ c.name }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in cmp.rows" :key="i">
          <th scope="row">{{ row[0] }}</th>
          <td v-for="(cell, j) in row.slice(1)" :key="j" :data-l="COLS[j].name">{{ cell }}</td>
        </tr>
      </tbody>
    </table>

    <PageNav prev="senior" next="jogo" :next-label="cmp.test" />
  </section>
</template>

<style scoped>
table { width: 100%; border-collapse: collapse; font-size: 15px; margin-top: 18px; }
th, td { padding: 12px 14px; text-align: left; vertical-align: top; border-bottom: 1px solid var(--line); }
th { font: 600 15px "Space Grotesk", sans-serif; color: var(--c, var(--ink)); }
th[scope=row] { width: 18%; }
@media (max-width: 600px) {
  table { font-size: 13.5px; }
  thead { display: none; }
  tr { display: grid; padding-block: 10px; border-bottom: 1px solid var(--line); }
  td, th[scope=row] { display: flow-root; border: 0; padding: 3px 0; padding-inline-start: 6.5em; width: auto; }
  td::before { content: attr(data-l); float: inline-start; width: 6em; margin-inline-start: -6.5em; font-weight: 600; }
  th[scope=row] { padding-inline-start: 0; font-size: 15px; }
}
</style>
