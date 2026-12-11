# Quebra-cabeça de hooks: React, Vue e Angular

Página interativa para entender os hooks de React, Vue e Angular e a diferença entre eles. Feita em **Vue 3** (Composition API, `<script setup>`) com **Vite**.

## O que tem

- **Início**: um contador ao vivo que mostra quais linhas de código cada framework executa de novo a cada clique.
- **Quebra-cabeça**: encaixe 24 peças de código (`useState`, `ref()`, `signal()`, `useEffect`, `onMounted`, `ngOnInit`…) no conceito e no framework certos.
- **Para crianças**: explicação com desenhos e comparações do dia a dia.
- **Júnior, Pleno e Sênior**: explicações por nível, do básico aos modelos de reatividade.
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
├── i18n/messages.js         # todos os textos em pt, en e es
├── data/code.js             # trechos de código (iguais nos três idiomas)
├── composables/
│   ├── useI18n.js           # idioma atual e textos
│   ├── useTheme.js          # tema claro/escuro
│   ├── useZoom.js           # tamanho do texto
│   ├── useHashRoute.js      # seção atual (#inicio, #jogo…)
│   ├── useCounterDemo.js    # estado do contador da página inicial
│   ├── usePuzzle.js         # regras e estado do quebra-cabeça
│   ├── storage.js           # localStorage com proteção contra erros
│   └── focus.js             # foco no título da seção (acessibilidade)
├── components/
│   ├── layout/              # AppNav, LangSwitch, ThemeToggle, FontSizeButton, IconButton, BackToTop, SkipLink
│   ├── shared/              # PageHeader, PageNav, CodeTabs, RichList
│   ├── home/                # CounterDemo, DemoPane, PathCards
│   ├── puzzle/              # PuzzleBoard, PuzzleTray, PuzzleFeedback, PuzzleStats
│   └── kids/                # KidStory e as ilustrações em SVG
└── views/                   # uma view por seção
```

O estado compartilhado (idioma, contador, quebra-cabeça) fica em composables no nível do módulo. Assim, trocar de idioma ou de seção não perde o progresso.

Para adicionar um idioma, crie mais uma chave em `src/i18n/messages.js`, com a mesma estrutura das outras, e inclua o código em `LANGS`, no arquivo `useI18n.js`.

Versões consideradas no conteúdo: React 19, Vue 3.5 e Angular 20+.
