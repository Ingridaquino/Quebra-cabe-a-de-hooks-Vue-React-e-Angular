<script setup>
import IconButton from './IconButton.vue';
import { useI18n } from '../../composables/useI18n.js';
import { useSound } from '../../composables/useSound.js';

const { t } = useI18n();
const { enabled, toggle } = useSound();
</script>

<template>
  <IconButton :label="enabled ? t.ms.soundOn : t.ms.soundOff" @click="toggle">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />
      <template v-if="enabled"><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" /></template>
      <template v-else><path d="M17 9l5 6M22 9l-5 6" /></template>
    </svg>
  </IconButton>
</template>
