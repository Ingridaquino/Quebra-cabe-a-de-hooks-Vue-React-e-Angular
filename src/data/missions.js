// Definição das 4 fases-missão. O código das peças é igual nos três idiomas;
// os textos ficam em src/i18n/missions.js.
//
// Cada peça tem um framework (fw) e um comportamento (b). Ao executar, cada
// missão (r, v, a) recebe o comportamento da peça encaixada; se a peça for de
// outro framework, o comportamento é 'broken'. A fase é vencida quando as três
// missões terminam com 'ok'.

export const FW_NAMES = { r: 'React', v: 'Vue', a: 'Angular' };
export const FW_ORDER = ['r', 'v', 'a'];

export const MISSIONS = [
  {
    id: 'estado',
    color: 'var(--m1)',
    steps: 4,
    context: {
      r: 'const [n, setN] = useState(0)',
      v: 'const n = ref(0)',
      a: 'n = signal(0)',
    },
    pieces: [
      { id: 'r-ok', fw: 'r', b: 'ok', code: 'setN(n + 1)' },
      { id: 'r-bad', fw: 'r', b: 'bad', code: 'n = n + 1' },
      { id: 'v-ok', fw: 'v', b: 'ok', code: 'n.value++' },
      { id: 'v-bad', fw: 'v', b: 'bad', code: 'n++' },
      { id: 'a-ok', fw: 'a', b: 'ok', code: 'n.update(v => v + 1)' },
      { id: 'a-bad', fw: 'a', b: 'bad', code: 'n() + 1' },
    ],
  },
  {
    id: 'efeito',
    color: 'var(--m2)',
    steps: 4,
    context: {
      r: 'const [q, setQ] = useState(\'\')',
      v: 'const q = ref(\'\')',
      a: 'q = signal(\'\')',
    },
    pieces: [
      { id: 'r-ok', fw: 'r', b: 'ok', code: 'useEffect(() => search(q), [q])' },
      { id: 'r-all', fw: 'r', b: 'all', code: 'useEffect(() => search(q))' },
      { id: 'r-none', fw: 'r', b: 'none', code: 'useEffect(() => search(q), [])' },
      { id: 'v-ok', fw: 'v', b: 'ok', code: 'watch(q, (now) => search(now))' },
      { id: 'v-bad', fw: 'v', b: 'none', code: 'watch(q.value, search)' },
      { id: 'a-ok', fw: 'a', b: 'ok', code: 'effect(() => search(this.q()))' },
      { id: 'a-bad', fw: 'a', b: 'none', code: 'effect(() => search(this.q))' },
    ],
  },
  {
    id: 'limpeza',
    color: 'var(--m3)',
    steps: 5,
    context: {
      r: 'useEffect(() => {\n  const id = setInterval(tick, 1000);\n  ▢\n}, []);',
      v: 'let id;\nonMounted(() => { id = setInterval(tick, 1000) });\n▢',
      a: 'ngOnInit() { this.id = setInterval(tick, 1000) }\n▢',
    },
    pieces: [
      { id: 'r-ok', fw: 'r', b: 'ok', code: 'return () => clearInterval(id);' },
      { id: 'r-bad', fw: 'r', b: 'instant', code: 'return clearInterval(id);' },
      { id: 'v-ok', fw: 'v', b: 'ok', code: 'onUnmounted(() => clearInterval(id))' },
      { id: 'v-bad', fw: 'v', b: 'instant', code: 'onMounted(() => clearInterval(id))' },
      { id: 'a-ok', fw: 'a', b: 'ok', code: 'ngOnDestroy() { clearInterval(this.id) }' },
      { id: 'a-bad', fw: 'a', b: 'leak', code: "ngOnDestroy() { console.log('bye') }" },
    ],
  },
  {
    id: 'derivado',
    color: 'var(--m4)',
    steps: 4,
    context: {
      r: 'const [items, setItems] = useState([])',
      v: 'const items = ref([])',
      a: 'items = signal([])',
    },
    pieces: [
      { id: 'r-ok', fw: 'r', b: 'ok', code: 'const total = useMemo(() => sum(items), [items])' },
      { id: 'r-bad', fw: 'r', b: 'late', code: 'useEffect(() => setTotal(sum(items)), [items])' },
      { id: 'v-ok', fw: 'v', b: 'ok', code: 'const total = computed(() => sum(items.value))' },
      { id: 'v-bad', fw: 'v', b: 'frozen', code: 'const total = ref(sum(items.value))' },
      { id: 'a-ok', fw: 'a', b: 'ok', code: 'total = computed(() => sum(this.items()))' },
      { id: 'a-bad', fw: 'a', b: 'frozen', code: 'total = signal(sum(this.items()))' },
    ],
  },
];

export const MISSION_IDS = MISSIONS.map((m) => m.id);
export const missionById = (id) => MISSIONS.find((m) => m.id === id);

// eventos da fase 2: a busca muda 3 vezes e o tema muda 1 vez
export const EFFECT_EVENTS = [
  { kind: 'q', word: 0 },
  { kind: 'q', word: 1 },
  { kind: 'theme' },
  { kind: 'q', word: 2 },
];

// sequência da fase 3: o componente aparece e some
export const CLEANUP_SEQ = ['mount', 'unmount', 'mount', 'unmount', 'mount'];

// fase 4: itens adicionados ao carrinho (preço em unidades da moeda)
export const CART = [
  { item: 0, price: 2 },
  { item: 1, price: 5 },
];
