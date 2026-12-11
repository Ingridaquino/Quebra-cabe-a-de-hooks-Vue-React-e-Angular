import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// base relativa: o build funciona no GitHub Pages e abrindo o arquivo direto
export default defineConfig({
  base: './',
  plugins: [vue()],
});
