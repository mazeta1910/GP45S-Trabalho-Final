# Sprint 3 – Narrativa e Mini-jogos

Documento pronto para colar no Confluence (mesmo molde das Sprints 1 e 2).

---

**Status:** [inserir: `/status` → CONCLUÍDA, cor verde]  
**Período:** [ajustar datas da sprint no Jira]  
**Projeto Jira:** GDP  
**Repositório:** https://github.com/mazeta1910/GP45S-Trabalho-Final  
**Épico:** MVP - Escopo Reduzido  
**Jogo:** Cristal Plains

### Objetivo da sprint
O jogador percorre uma narrativa expandida, com mais diálogos e ramificações, e enfrenta mini-jogos integrados às cenas (timing e puzzle), com falha, sucesso e game over.

### Equipe e responsabilidades

| Integrante | Issues | Pontos |
|---|---|---|
| Matheus Cardoso Pereira Santos | GDP-30, GDP-32, GDP-19, GDP-20 | a conferir no Jira |
| Fatima Zahraa Bassam Nesser | [preencher] | |
| Laura Maria Howeler | [preencher] | |
| Tamara Aline Tafarel | [preencher] | |
| **Total** | | a conferir |

### Escopo da sprint
[inserir: `/jira` com a consulta]

```
project = GDP AND sprint = "Sprint 3 – Narrativa e Mini-jogos" ORDER BY rank
```

Se o nome no Jira for ligeiramente diferente, ajuste a string. Alternativa:

```
project = GDP AND sprint in openSprints() ORDER BY rank
```

**Issues previstas**

| Key | Item | O que entrega |
|---|---|---|
| GDP-30 | Reiniciar capítulo atual | Botão no HUD volta à `cenaInicial` do capítulo |
| GDP-32 | Expansão da narrativa e novos diálogos | Mais cenas, falas e ramificações nos capítulos |
| GDP-19 | Mini-jogo de timing | Atravessar a trilha no momento certo |
| GDP-20 | Mini-jogo de puzzle + integração | Puzzle dos selos (memória) ligado às cenas |

### Tecnologia
HTML + CSS + JavaScript + JSON  
Mini-jogos: `minijogoTiming.js`, `minijogoPuzzle.js`  
Narrativa: `data/capitulos/capitulo_1.json`, `capitulo_2.json` (+ evolução com `capitulo_3.json`)

### Dependências
- Depende dos capítulos e da navegação da Sprint 2 (GDP-17 / carregador).
- O reinício de capítulo (GDP-30) usa o navegador já existente.
- Os mini-jogos entram como cenas `tipo: "minijogo"` no fluxo narrativo.

### Decisões e riscos

| Data | Tipo | Descrição |
|---|---|---|
| — | Decisão | Mini-jogos embutidos nas cenas JSON (`tipo: "minijogo"`), sem engine separada. |
| — | Decisão | Até 3 falhas consecutivas no mesmo mini-jogo levam a `game_over`. |
| — | Decisão | Timing: Espaço/Agir na zona clara; Puzzle: memorizar sequência e repetir. |
| — | Risco | Puzzle fixo demais reduziria rejogabilidade → sequência passou a ser aleatória; tempo ligado à Inteligência na evolução posterior. |

### Documentação das histórias
- GDP-30 – Reiniciar capítulo → seção abaixo
- GDP-32 – Expansão narrativa → seção abaixo
- GDP-19 / GDP-20 – Mini-jogos → seção abaixo

### Definition of Done
Uma issue só é considerada concluída quando:
- [x] Os critérios de aceitação foram atendidos
- [x] Foi testada no navegador
- [ ] Foi revisada por outro integrante
- [ ] A documentação no Confluence está atualizada
- [ ] O status no Jira está atualizado
- [x] O código está no repositório GitHub

### Critérios de aceite (resumo)

**GDP-30 — Reiniciar capítulo**
- [x] Existe controle no HUD para reiniciar o capítulo atual
- [x] Ao reiniciar, o jogador volta à primeira cena daquele capítulo
- [x] O fluxo não quebra o save de forma inconsistente

**GDP-32 — Expansão narrativa**
- [x] Capítulos com mais diálogos e escolhas morais
- [x] Ramificações (ajudar, abandonar, mentir, cooperar, etc.)
- [x] Progressão até o capítulo seguinte / finais jogáveis

**GDP-19 — Timing**
- [x] Mini-jogo de timing jogável no capítulo 1 (trilha)
- [x] Sucesso e falha levam a cenas distintas
- [x] Falhas repetidas podem levar a game over

**GDP-20 — Puzzle**
- [x] Mini-jogo de memória/puzzle no capítulo 2 (selos)
- [x] Integrado ao fluxo de cenas (`sucesso` / `falha` / `gameOver`)
- [x] Instruções claras na interface do mini-jogo

### Como testar
```bash
cd web
npx serve -l 5173
```
1. Novo jogo → capítulo 1 até o mini-jogo da trilha (Espaço na zona clara)
2. Seguir ao capítulo 2 e abrir a sala dos selos (puzzle)
3. Errar de propósito até ver a cena de falha / game over
4. Usar o botão de reiniciar capítulo no HUD e conferir o retorno à cena inicial

### Arquivos principais

```
web/js/navegadorSimples.js
web/js/minijogoTiming.js
web/js/minijogoPuzzle.js
web/js/main.js
web/data/capitulos/capitulo_1.json
web/data/capitulos/capitulo_2.json
web/data/capitulos/capitulo_3.json
web/SPRINT-2.md   # notas técnicas iniciais da implementação
```

### Entregas (detalhe)

#### Reiniciar capítulo (GDP-30)
- Controle compacto no HUD
- Chama `navegador.reiniciarCapitulo()`
- Volta à `cenaInicial` (ou entrada por flags, na evolução atual)

#### Narrativa expandida (GDP-32)
- Diálogos reescritos
- Escolhas com consequências
- Troca de capítulo via `capitulo:capitulo_X`
- Evolução posterior: flags de rota, 3º capítulo e múltiplos finais

#### Mini-jogo de timing (GDP-19)
```json
{
  "id": "cena_minijogo_trilha",
  "tipo": "minijogo",
  "minijogo": "timing",
  "maxFalhas": 3,
  "texto": "Instrução…",
  "sucesso": "cena_08_sucesso",
  "falha": "cena_08_falha",
  "gameOver": "game_over"
}
```

#### Mini-jogo de puzzle (GDP-20)
```json
{
  "id": "cena_minijogo_selo",
  "tipo": "minijogo",
  "minijogo": "puzzle",
  "maxFalhas": 3,
  "texto": "Memorize a sequência…",
  "sucesso": "cena_mapa_sucesso",
  "falha": "cena_mapa_falha",
  "gameOver": "game_over"
}
```

### Evoluções relacionadas (pós-escopo mínimo)
| Item | Descrição |
|---|---|
| Puzzle aleatório | Formas sorteadas a cada tentativa |
| Inteligência | Altera o tempo de memorização do puzzle |
| Cap. 3 + finais | Rotas distintas conforme flags da história |

### Acompanhamento da sprint

| Data | Integrante | O que foi feito | Próximo passo | Impedimentos |
|---|---|---|---|---|
| — | Matheus | Reinício, narrativa expandida, timing, puzzle, game over | Documentar Sprint 3 no Confluence; alinhar Jira | — |

### Encerramento da sprint (preencher no fim)
- **Entregue:** GDP-30, GDP-32, GDP-19, GDP-20 no protótipo web; narrativa jogável com mini-jogos e game over.
- **Não entregue:** [preencher se algo ficou de fora no Jira]
- **O que funcionou bem:** Integrar mini-jogos como cenas JSON manteve o pipeline simples.
- **O que melhorar:** Mais variedade de puzzles; balancear dificuldade com atributos.
- **Itens para a próxima sprint:** Identidade visual (menu, opções, HUD) e/ou áudio (GDP-28 / GDP-29).

---

## Como criar no Confluence

1. **+ Criar** → página **Sprint 3 – Narrativa e Mini-jogos**
2. Cole o conteúdo a partir do bloco de Status
3. Na barra lateral, deixe no mesmo nível das outras sprints
4. Insira o macro `/jira` com a consulta da sprint
5. Atualize datas, responsáveis e pontos conforme o Jira
