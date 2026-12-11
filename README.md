# Quebra-cabeça de hooks: React, Vue e Angular

Página interativa para entender os hooks de React, Vue e Angular e a diferença entre eles. Feita em **Vue 3** (Composition API, `<script setup>`) com **Vite**.

## O que tem

- **4 fases-missão com simulação ao vivo**: em cada fase você encaixa uma peça de React, uma de Vue e uma de Angular, aperta **Executar código** e vê a simulação rodar passo a passo.
  1. **O contador teimoso**: estado (`useState`, `ref`, `signal`)
  2. **O carteiro da busca**: efeitos e dependências (`useEffect`, `watch`, `effect`)
  3. **Relógios fantasmas**: limpeza (`return () => …`, `onUnmounted`, `ngOnDestroy`)
  4. **O caixa da padaria**: valores derivados (`useMemo`, `computed`)
- **Gancho**, o mascote: narra cada passo e explica por que uma peça errada não funcionou.
- **Estrelas** (até 3 por fase, salvas no navegador), **sons** que podem ser desligados e **confete** ao vencer.
- **Desafio final**: encaixe 24 peças no conceito e no framework certos.
- **Aprender**: explicações para crianças, júnior, pleno e sênior.
- **Comparativo**: tabela lado a lado.

Também tem português, inglês e espanhol, tema claro e escuro, ajuste do tamanho do texto, navegação por teclado, suporte a leitores de tela e botão de voltar ao topo.

## Como rodar

```bash
npm install
npm run dev       # servidor de desenvolvimento
npm run build     # gera a versão final em dist/
npm run preview   # serve o dist/ localmente
```

O build usa caminhos relativos (`base: './'`), então a pasta `dist/` funciona no GitHub Pages ou em qualquer servidor estático.

## Estrutura

```
src/
├── App.vue                  # layout e troca de seções pelo hash da URL
├── main.js
├── styles/base.css          # tokens de cor e estilos globais
├── i18n/messages.js         # textos das seções de leitura e do desafio (pt, en, es)
├── i18n/missions.js         # textos das fases, do mascote e do início (pt, en, es)
├── data/code.js             # trechos de código (iguais nos três idiomas)
├── data/missions.js         # peças e comportamentos de cada fase
├── composables/
│   ├── useI18n.js           # idioma atual e textos
│   ├── useTheme.js          # tema claro/escuro
│   ├── useZoom.js           # tamanho do texto
│   ├── useHashRoute.js      # seção atual (#inicio, #jogo…)
│   ├── useCounterDemo.js    # estado do contador da página inicial
│   ├── useMission.js        # motor das fases: encaixar, executar passo a passo, dica, vitória
│   ├── useProgress.js       # estrelas por fase (localStorage)
│   ├── useSound.js          # sons gerados com Web Audio
│   ├── useCelebrate.js      # dispara o confete
│   ├── usePuzzle.js         # regras e estado do desafio final
│   ├── storage.js           # localStorage com proteção contra erros
│   └── focus.js             # foco no título da seção (acessibilidade)
├── components/
│   ├── layout/              # AppNav, LangSwitch, SoundToggle, ThemeToggle, FontSizeButton, IconButton, BackToTop, SkipLink
│   ├── game/                # Mascot, MascotSays, MissionShell, MissionSlot, StarRow, Confetti
│   ├── sims/                # SimCard e as simulações: StateSim, EffectSim, CleanupSim, DerivedSim
│   ├── shared/              # PageHeader, PageNav, LearnTabs, CodeTabs, RichList
│   ├── home/                # PhaseArt, CounterDemo, DemoPane, PathCards
│   ├── puzzle/              # PuzzleBoard, PuzzleTray, PuzzleFeedback, PuzzleStats
│   └── kids/                # KidStory e as ilustrações em SVG
└── views/                   # uma view por seção
```

O estado compartilhado (idioma, fases, contador, desafio) fica em composables no nível do módulo. Assim, trocar de idioma ou de seção não perde o progresso.

### Como uma fase funciona

Cada peça em `data/missions.js` tem um comportamento (`ok`, `bad`, `leak`, `late`…). Ao executar, `useMission` avança um passo por vez e cada simulação desenha a tela a partir de `step` e do comportamento encaixado em cada framework. Para criar uma fase nova: adicione a definição em `data/missions.js`, os textos em `i18n/missions.js` e uma simulação em `components/sims/`.

Para adicionar um idioma, crie mais uma chave em `src/i18n/messages.js`, com a mesma estrutura das outras, e inclua o código em `LANGS`, no arquivo `useI18n.js`.

Versões consideradas no conteúdo: React 19, Vue 3.5 e Angular 20+.
