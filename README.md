# Crystal Plains (GP45S — Trabalho Final)

Trabalho final da disciplina **Gestão de Projetos de Software (GP45S)** — UTFPR Campus Pato Branco.

**Crystal Plains** é um jogo narrativo leve, de sessões curtas, em que cada escolha moral muda o rumo da história. O protótipo roda no navegador (HTML + CSS + JavaScript + JSON), sem Unity.

Repositório: [GP45S-Trabalho-Final](https://github.com/mazeta1910/GP45S-Trabalho-Final)

## Equipe e papéis

| Integrante | Papel |
|---|---|
| Fátima Zahraa Bassam Nesser | Product Owner |
| Laura Maria Howeler | Scrum Master |
| Matheus Cardoso Pereira Santos | Desenvolvedor |
| Tamara Aline Tafarel | Desenvolvedora |

Ferramentas: **Jira** (backlog/sprints) · **Confluence** (documentação) · **GitHub** (código)

Resumo do board (conforme apresentação): **25 tickets** · **13 concluídos** · **4 sprints** · **4 membros**

## Problema e personas (Design Thinking)

Jogadores casuais com pouco tempo sofrem com jogos pesados e complexos. Falta um título indie leve que una boa performance em PCs modestos com narrativa envolvente.

Dores principais:
- **Má otimização** — travamentos em PCs médios/baixos
- **Tempo escasso** — mecânicas longas sem salvamento rápido

**Persona principal (João, 21 anos):** estudante/trabalhador, PC intermediário/baixo, pouco tempo livre, evita controles complexos. Busca imersão, humor, escolhas com impacto, save automático e bom custo-benefício.

Insight: fluidez imediata, capítulos curtos e história ramificada.

## Visão do produto

Um jogo narrativo leve de sessões curtas, em que cada escolha moral muda o rumo da história.

Pilares:
- **Roda em qualquer PC** — fluidez em hardware de baixo desempenho
- **Sessões curtas** — narrativa em blocos objetivos
- **Sem perder o progresso** — salvamento automático e frequente

## Épicos (Story Map)

| ID | Épico |
|---|---|
| E1 | Arquitetura orientada a dados |
| E2 | Combate e jogabilidade leve |
| E3 | Progressão e salvamento contínuo |
| E4 | Renderização e gestão de memória |
| E5 | Multiplayer local compartilhado |
| E6 | Diálogos e escolhas morais |
| E7 | Múltiplas perspectivas narrativas |
| E8 | Presença transparente na loja |

Backlog organizado em **17 Stories** e **17 Tasks**, cobrindo estrutura do jogo, narrativa, escolhas, transição de cenários, save, capítulos, mini-jogos, menus, criação de personagem, HUD/diálogos e áudio.

### Fora do escopo atual
- Sessões rígidas de 40 minutos e otimização associada
- Mapeamento de teclas simultâneas (multiplayer local)
- Otimização/preparação avançada de assets 2D

## Sprints (Jira)

| Sprint | Foco |
|---|---|
| **1 — Esqueleto jogável** | Base jogável: cenas JSON, interface de escolhas, navegação |
| **2 — Persistência e capítulos** | Save, capítulos, transição entre cenários |
| **3 — Narrativa e mini-jogo** | Expansão narrativa, reinício de capítulo, timing e puzzle |
| **4 — Trilha e efeitos sonoros** | Trilha, efeitos e gerenciador de áudio |

## O que o protótipo web faz hoje

- Menu principal: Novo jogo, Continuar, Opções e Créditos
- Criação de personagem (nome, gênero, origem, posição social)
- Atributos: Inteligência, Carisma e Aparência (6 pontos)
- 3 capítulos com rotas e finais distintos (flags de história)
- Mini-jogo de timing (trilha) e puzzle de memória (selos aleatórios)
- INT altera o tempo do puzzle; CAR/APA liberam opções de diálogo
- Aviso de início de capítulo, HUD, save automático
- Modal interno (sem `alert`/`confirm` do navegador)
- Opções de volume/mudo persistidas (prontas para a Sprint 4 de áudio)

## Como rodar

```bash
cd web
npx serve -l 5173
```

Abra: [http://localhost:5173](http://localhost:5173)

> Não abra o `index.html` via `file://`. O navegador bloqueia o `fetch` do JSON e os módulos ES.

Alternativa:

```bash
cd web
python -m http.server 5173
```

## Estrutura do código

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
│   ├── opcoes.js           # volumes / mudo (localStorage)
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

Documentação auxiliar de sprints/apresentação (rascunhos da equipe):
- `web/SPRINT-3.md`, `web/SPRINT-5.md`, `web/SPRINT-IDENTIDADE-VISUAL.md`
- `web/APRESENTACAO-SLIDES.md`
