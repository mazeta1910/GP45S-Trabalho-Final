# Cristal Plains (GP45S — Trabalho Final)

Trabalho final da disciplina **Gestão de Projetos de Software (GP45S)**.

Protótipo web de jogo narrativo ambientado em um reino medieval. Escolhas, criação de personagem e atributos mudam diálogos, rotas e mini-jogos.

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

## O que o protótipo faz

- Menu principal com Novo jogo, Continuar, Opções e Créditos
- Criação de personagem (nome, gênero, origem, posição social)
- Atributos distribuíveis: Inteligência, Carisma e Aparência
- Narrativa em 3 capítulos com rotas e finais distintos
- Flags de história: o que você faz no cap. 1 altera o cap. 2 e o 3
- Mini-jogo de timing (trilha) e puzzle de memória (selos aleatórios)
- Inteligência altera o tempo para decorar o puzzle
- Carisma e Aparência liberam opções extras de diálogo
- Aviso de início de capítulo, HUD, save automático e modal interno (sem `alert` do navegador)

## Estrutura

```
web/
├── index.html
├── assets/                 # fundos (menu, estrada, floresta, guarda, interrogatório)
├── css/interface.css
├── js/
│   ├── main.js
│   ├── menuPrincipal.js    # menu + criação de personagem
│   ├── personagem.js       # atributos, flags e condições
│   ├── modal.js            # avisos/confirmações in-game
│   ├── opcoes.js
│   ├── motorInterface.js
│   ├── navegadorSimples.js
│   ├── carregadorCapitulos.js
│   ├── gravadorArquivos.js
│   ├── minijogoTiming.js
│   └── minijogoPuzzle.js
└── data/capitulos/
    ├── indice.json
    ├── capitulo_1.json     # A estrada
    ├── capitulo_2.json     # A guarda
    └── capitulo_3.json     # O mapa
```

## Sprints (resumo)

| Sprint | Foco |
|--------|------|
| 1 | Tela base, motor de interface, cenas JSON, navegação |
| 2 | Capítulos, save, reinício, mini-jogos, game over |
| 3 | Identidade visual, menu, opções, créditos, HUD |
| Evolução atual | Criação de personagem, atributos, ramificações, modal, aviso de capítulo |

## Equipe

- Matheus Cardoso Pereira Santos
- Fatima Zahraa Bassam Nesser
- Laura Maria Howeler
- Tamara Aline Tafarel

## Gestão do projeto

- Jira: projeto GDP
- Repositório: [GP45S-Trabalho-Final](https://github.com/mazeta1910/GP45S-Trabalho-Final)
