<script setup>
import IconButton from './IconButton.vue';
import { useI18n } from '../../composables/useI18n.js';
import { useZoom } from '../../composables/useZoom.js';

const { t } = useI18n();
const { percent, isMax, cycle } = useZoom();
</script>

<template>
  <IconButton :label="t.font(percent)" @click="cycle">{{ isMax ? 'A−' : 'A+' }}</IconButton>
</template>
