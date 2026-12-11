<script setup>
// kicker e lead podem conter HTML dos textos traduzidos (conteúdo nosso, não do usuário)
defineProps({
  kicker: String,
  title: { type: String, required: true },
  lead: String,
});
</script>

<template>
  <header>
    <p v-if="kicker" class="kicker">{{ kicker }}</p>
    <h1 tabindex="-1">{{ title }}</h1>
    <p v-if="lead" class="lead" v-html="lead"></p>
  </header>
</template>

<style scoped>
.kicker { font-size: 14px; color: var(--mut); margin: 0 0 8px; }
h1 { font-size: clamp(30px, 4.6vw, 48px); }
h1:focus { outline: none; }
.lead { font-size: 18px; color: var(--mut); max-width: 62ch; margin: 14px 0 0; }
</style>
