<script setup>
import { computed } from 'vue';
import IconButton from './IconButton.vue';
import { useI18n } from '../../composables/useI18n.js';
import { useTheme } from '../../composables/useTheme.js';

const { t } = useI18n();
const { theme, toggle } = useTheme();
const isDark = computed(() => theme.value === 'dark');
</script>

<template>
  <IconButton :label="isDark ? t.toLight : t.toDark" @click="toggle">
    <!-- no escuro mostra o sol (ir para claro); no claro, a lua -->
    <svg v-if="isDark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
    <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
    </svg>
  </IconButton>
</template>
