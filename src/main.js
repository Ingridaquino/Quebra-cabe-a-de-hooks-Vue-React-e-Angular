import { createApp } from 'vue';
import App from './App.vue';
import './styles/base.css';
import { applySavedTheme } from './composables/useTheme.js';
import { applySavedZoom } from './composables/useZoom.js';

// aplica preferências salvas antes do primeiro render, para não piscar
applySavedTheme();
applySavedZoom();

createApp(App).mount('#app');
