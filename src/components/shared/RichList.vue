<script setup>
// lista cujos itens vêm dos textos traduzidos e podem ter <b> e <code>
defineProps({
  items: { type: Array, required: true },
  ordered: Boolean,
});
</script>

<template>
  <component :is="ordered ? 'ol' : 'ul'" class="list">
    <li v-for="(item, i) in items" :key="i" v-html="item"></li>
  </component>
</template>

<style scoped>
.list { padding-left: 20px; }
li { margin-bottom: 8px; max-width: 70ch; }
</style>
