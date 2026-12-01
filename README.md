# GP45S — Trabalho Final (GDP)

Trabalho final da disciplina de Gestão de Projetos de Software (GP45S).

Protótipo web de jogo narrativo com escolhas morais.  
Stack: **HTML + CSS + JavaScript + JSON** (sem Unity).

## Como rodar

```bash
cd web
npx serve -l 5173
```

Abra: [http://localhost:5173](http://localhost:5173)

> Não abra o `index.html` direto pelo Explorer (`file://`). O navegador bloqueia o `fetch` do JSON e os módulos ES.

Alternativa com Python:

```bash
cd web
python -m http.server 5173
```

## Estrutura

```
web/
├── index.html
├── css/interface.css
├── js/
│   ├── motorInterface.js      # GDP-8 — Motor de interface
│   ├── navegadorSimples.js    # GDP-13 + capítulos + mini-jogos
│   ├── carregadorCapitulos.js # GDP-17 — índice + um capítulo por vez
│   ├── minijogoTiming.js      # GDP-19/20 — mini-jogo de timing
│   └── main.js
├── data/
│   ├── cenas-teste.json       # legado (Sprint 1)
│   └── capitulos/             # GDP-17 / GDP-32
│       ├── indice.json
│       ├── capitulo_1.json
│       └── capitulo_2.json
├── GDP-8-MOTOR-INTERFACE.md
└── GDP-17-CAPITULOS.md
```

## Sprint 2 — o que entrou no protótipo

| Issue | Item | Como testar |
|-------|------|-------------|
| GDP-30 | Reiniciar capítulo atual | Botão **↺** no canto superior direito |
| GDP-32 | Expansão da narrativa | Novos diálogos em `capitulo_1.json` e `capitulo_2.json` |
| GDP-19 / GDP-20 | Mini-jogos integrados | Cenas `tipo: "minijogo"` (trilha / sala dos selos) |

## Sprint 1 — responsabilidades (resumo)

| Issue | Item | Observação |
|-------|------|------------|
| GDP-9 | Tela base no navegador | Área do jogo + fundo estático |
| GDP-5 / GDP-7 | Narrativa + carregador JSON | Formato e leitura das cenas |
| GDP-10 / GDP-8 | Interface de escolhas + motor | Protótipo em `web/` |
| GDP-13 | Navegação entre cenas | Hoje: `navegadorSimples.js` |

## Contrato da interface (GDP-8)

- `mostrarCena(cena)` — exibe texto e escolhas  
- `aoEscolher(id)` — notifica a escolha do jogador  

Formato da cena: ver `web/data/cenas-teste.json`.

## Gestão do projeto

- Jira: projeto GDP  
- Épico ativo: MVP - Escopo Reduzido  
- Épico adiado: Fora do escopo do semestre  
- Documentação de interface: Confluence (página da GDP-10)
