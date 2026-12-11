<script setup>
import { useI18n } from '../../composables/useI18n.js';

const { t } = useI18n();
</script>

<template>
  <footer class="foot">
    <div class="wrap">
      <p>
        {{ t.ms.footer.made }}
        © 2026 <a href="https://ia-dev.netlify.app/" target="_blank" rel="noopener">Ingrid Aquino</a>
      </p>
      <p class="bye"><span lang="ja">おわり</span> — {{ t.ms.footer.bye }}</p>
    </div>
  </footer>
</template>

<style scoped>
.foot { border-top: 2px dashed var(--line); padding: 28px 0 84px; font-size: 14.5px; color: var(--mut); text-align: center; }
p { margin: 0; }
a { color: var(--ink); font-weight: 600; text-decoration-color: var(--m1); text-underline-offset: 3px; }
a:hover { color: var(--m1); }
.bye { margin-top: 6px; font: 600 15px "Fredoka", "Space Grotesk", sans-serif; color: var(--ink); }
.bye span { color: var(--m1); }
</style>
