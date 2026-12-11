<script setup>
import { useI18n } from '../../composables/useI18n.js';
import { focusPageTitle } from '../../composables/focus.js';

const { t } = useI18n();
</script>

<template>
  <!-- não muda o hash: a navegação entre seções usa o hash -->
  <a class="skip" href="#main" @click.prevent="focusPageTitle">{{ t.skip }}</a>
</template>

<style scoped>
.skip { position: absolute; left: 12px; top: -60px; z-index: 20; background: var(--ink); color: var(--bg); padding: 10px 16px; border-radius: 8px; text-decoration: none; font-weight: 600; }
.skip:focus { top: 10px; }
</style>
