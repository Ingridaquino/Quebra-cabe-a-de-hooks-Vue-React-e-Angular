<script setup>
import { computed } from 'vue';
import SimCard from './SimCard.vue';
import { FW_ORDER, CART } from '../../data/missions.js';
import { CURRENCY } from '../../i18n/missions.js';
import { useI18n } from '../../composables/useI18n.js';

// Fase 4: dois itens entram no carrinho. Passo ímpar = item entra; par = fim da atualização.
const props = defineProps({
  step: Number, outcome: Object, status: String, txt: Object, common: Object, context: Object,
});
const { lang } = useI18n();

const money = computed(() => {
  const [locale, currency] = CURRENCY[lang.value];
  const f = new Intl.NumberFormat(locale, { style: 'currency', currency });
  return (n) => f.format(n);
});
const done = computed(() => props.status === 'won' || props.status === 'lost');
const added = computed(() => CART.slice(0, Math.ceil(props.step / 2)));
const realTotal = computed(() => added.value.reduce((s, it) => s + it.price, 0));

function view(fw) {
  const b = props.outcome[fw];
  const adds = added.value.length;
  if (b === 'frozen') return { total: 0, renders: 1 + adds, flag: adds ? 'frozen' : null };
  if (b === 'late') {
    // useEffect + setTotal: no passo do item a tela ainda mostra o total anterior
    const pending = props.step % 2 === 1;
    const prev = CART.slice(0, adds - 1).reduce((s, it) => s + it.price, 0);
    return { total: pending ? prev : realTotal.value, renders: 1 + props.step, flag: pending ? 'stale' : null };
  }
  return { total: realTotal.value, renders: 1 + adds, flag: null };
}
const verdict = (fw) => (done.value ? (props.outcome[fw] === 'ok' ? 'ok' : 'bad') : null);
</script>

<template>
  <div>
    <ul class="cart" aria-hidden="true">
      <li v-for="(it, i) in CART" :key="i" :class="{ in: i < added.length }">
        <span>{{ txt.items[it.item] }}</span><b>{{ money(it.price) }}</b>
      </li>
    </ul>
    <div class="grid">
      <SimCard
        v-for="fw in FW_ORDER"
        :key="fw"
        :fw="fw"
        :context="context[fw]"
        :verdict="verdict(fw)"
        :broken="outcome[fw] === 'broken' && step > 0"
        :broken-text="common.broken"
        :empty="!outcome[fw]"
      >
        <div class="receipt" :class="view(fw).flag">
          <span class="lbl">{{ txt.sim.total }}</span>
          <b :key="view(fw).total + '-' + step" class="total">{{ money(view(fw).total) }}</b>
          <span v-if="view(fw).flag === 'stale'" class="flag">{{ txt.sim.stale }}</span>
          <span v-else-if="view(fw).flag === 'frozen'" class="flag">{{ txt.sim.frozen }}</span>
        </div>
        <template #foot>
          <span :class="{ warn: view(fw).renders > 1 + added.length }">{{ txt.sim.renders(view(fw).renders) }}</span>
          <span>{{ common.expected(money(realTotal)) }}</span>
        </template>
      </SimCard>
    </div>
  </div>
</template>

<style scoped>
.cart { list-style: none; padding: 0; margin: 0 0 12px; display: flex; gap: 8px; flex-wrap: wrap; }
.cart li { display: flex; gap: 10px; align-items: center; padding: 6px 12px; border-radius: 12px; border: 2px dashed var(--line); color: var(--mut); font-weight: 600; transition: all .35s; }
.cart li.in { border-style: solid; border-color: var(--mc); color: var(--ink); background: color-mix(in srgb, var(--mc) 12%, transparent); animation: drop .4s ease-out; }
.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.receipt { border-radius: 12px; background: var(--card); border: 1px solid var(--line); padding: 12px 10px; text-align: center; display: flex; flex-direction: column; gap: 2px; transition: background .3s; position: relative; }
.receipt::after { content: ""; position: absolute; left: 6px; right: 6px; bottom: -5px; height: 8px; background: radial-gradient(circle at 5px 0, transparent 4px, var(--card) 4.5px) 0 0 / 10px 8px repeat-x; }
.lbl { font-size: 12px; color: var(--mut); font-weight: 600; }
.total { font: 700 26px "Fredoka", sans-serif; animation: bump .35s ease-out; white-space: nowrap; }
.stale, .frozen { background: color-mix(in srgb, var(--ng) 12%, var(--card)); }
.stale .total, .frozen .total { color: var(--ng); }
.flag { font-size: 12px; font-weight: 700; color: var(--ng); }
.warn { color: var(--ng); font-weight: 700; }
:deep(footer) { display: flex; justify-content: space-between; gap: 6px; flex-wrap: wrap; }
@keyframes bump { from { transform: scale(1.3); } }
@keyframes drop { from { transform: translateY(-10px); opacity: 0; } }
@media (max-width: 640px) { .grid { grid-template-columns: minmax(0, 1fr); } }
</style>
