// Trechos de código compartilhados pelos três idiomas
export const DEMO={
 r:['function Counter() {','  const [n, setN] = useState(0);','  const double = n * 2;','  console.log("render");','  return (','    <button>{n}</button>','  );','}'],
 v:['<script setup>','const n = ref(0);','const double = computed(','  () => n.value * 2);','console.log("setup");','<\/script>','<template>','  <button>{{ n }}</button>'],
 a:['class Counter {','  n = signal(0);','  double = computed(','    () => this.n() * 2);','  constructor() {','    console.log("init");','  }','  // <button>{{ n() }}</button>']};
export const HIT={r:[0,1,2,3,4,5,6,7],v:[7],a:[7]};
export const PZ=[
 {r:'const [n, setN] = useState(0)',v:'const n = ref(0)',a:'n = signal(0)'},
 {r:'const double = useMemo(() => n * 2, [n])',v:'const double = computed(() => n.value * 2)',a:'double = computed(() => this.n() * 2)'},
 {r:'useEffect(() => { … }, [n])',v:'watch(n, (now, before) => { … })',a:'effect(() => console.log(this.n()))'},
 {r:'useEffect(() => { … }, [])',v:'onMounted(() => { … })',a:'ngOnInit() { … }'},
 {r:'useEffect(() => { return () => clearInterval(id) }, [])',v:'onUnmounted(() => clearInterval(id))',a:'ngOnDestroy() { … }'},
 {r:'const el = useRef(null)',v:"const el = useTemplateRef('field')",a:"field = viewChild<ElementRef>('field')"},
 {r:'const theme = useContext(ThemeContext)',v:"const theme = inject('theme')",a:'theme = inject(ThemeService)'},
 {r:'function useCounter() { useState… }',v:'export function useCounter() { ref… }',a:"@Injectable({ providedIn: 'root' }) class CounterService"}];
export const CODE={
 jr:{
  r:`import { useState, useEffect } from 'react';

function Counter() {
  const [n, setN] = useState(0);

  useEffect(() => {
    document.title = \`Clicks: \${n}\`;
  }, [n]);

  return <button onClick={() => setN(n + 1)}>{n}</button>;
}`,
  v:`<script setup>
import { ref, watchEffect } from 'vue';

const n = ref(0);

watchEffect(() => {
  document.title = \`Clicks: \${n.value}\`;
});
<\/script>

<template>
  <button @click="n++">{{ n }}</button>
</template>`,
  a:`import { Component, signal, effect } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: \`<button (click)="add()">{{ n() }}</button>\`,
})
export class Counter {
  n = signal(0);

  constructor() {
    effect(() => document.title = \`Clicks: \${this.n()}\`);
  }

  add() { this.n.update(v => v + 1); }
}`},
 staleBug:c=>`useEffect(() => {
  const id = setInterval(() => setN(n + 1), 1000); // ${c}
  return () => clearInterval(id);
}, []);`,
 staleOk:`useEffect(() => {
  const id = setInterval(() => setN(prev => prev + 1), 1000);
  return () => clearInterval(id);
}, []);`,
 staleVA:`// Vue
onMounted(() => { id = setInterval(() => n.value++, 1000) });
// Angular
id = setInterval(() => this.n.update(v => v + 1), 1000);`,
 clean:{
  r:`useEffect(() => {
  const ctrl = new AbortController();
  fetch(\`/api/user/\${id}\`, { signal: ctrl.signal }).then(...);
  return () => ctrl.abort();
}, [id]);`,
  v:`watch(id, (newId, _, onCleanup) => {
  const ctrl = new AbortController();
  fetch(\`/api/user/\${newId}\`, { signal: ctrl.signal }).then(...);
  onCleanup(() => ctrl.abort());   // Vue 3.5+: onWatcherCleanup()
}, { immediate: true });`,
  a:`effect((onCleanup) => {
  const ctrl = new AbortController();
  fetch(\`/api/user/\${this.id()}\`, { signal: ctrl.signal }).then(...);
  onCleanup(() => ctrl.abort());
});
// resource() / httpResource()`},
 derive:`// ❌ React:   useEffect(() => setTotal(items.reduce(...)), [items])
// ✅ React:   const total = items.reduce(...)      // useMemo
// ✅ Vue:     const total = computed(() => items.value.reduce(...))
// ✅ Angular: total = computed(() => this.items().reduce(...))`
};

