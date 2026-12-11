<script setup>
import PageHeader from '../components/shared/PageHeader.vue';
import CounterDemo from '../components/home/CounterDemo.vue';
import PathCards from '../components/home/PathCards.vue';
import { useI18n } from '../composables/useI18n.js';

const { t } = useI18n();
</script>

<template>
  <section>
    <PageHeader :kicker="t.home.k" :title="t.home.h" :lead="t.home.lead" />
    <CounterDemo />
    <PathCards :paths="t.home.paths" />
  </section>
</template>
