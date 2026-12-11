<script setup>
// paths: [[idDaSeção, título, descrição], ...]
defineProps({ paths: { type: Array, required: true } });
</script>

<template>
  <div class="paths">
    <a v-for="[id, title, text] in paths" :key="id" class="path" :href="'#' + id">
      <b>{{ title }}</b><span>{{ text }}</span>
    </a>
  </div>
</template>

<style scoped>
.paths { margin-top: 48px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap: 10px; }
.path { display: block; text-decoration: none; background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 16px; transition: border-color .2s, transform .2s; }
.path:hover { border-color: var(--ink); transform: translateY(-2px); }
b { display: block; font: 600 17px "Space Grotesk", sans-serif; }
span { font-size: 14px; color: var(--mut); }
</style>
