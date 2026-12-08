# Sprint – Identidade visual

Documento pronto para colar no Confluence (mesmo molde das Sprints 1, 2 e 3).

> Ajuste o título da página e a consulta Jira para o nome exato da sprint no board (ex.: **Sprint 4 – Identidade visual**).

---

**Status:** [inserir: `/status` → CONCLUÍDA, cor verde]  
**Período:** [ajustar datas da sprint no Jira]  
**Projeto Jira:** GDP  
**Repositório:** https://github.com/mazeta1910/GP45S-Trabalho-Final  
**Épico:** MVP - Escopo Reduzido  
**Jogo:** Cristal Plains

### Objetivo da sprint
O jogador encontra um menu principal completo, opções persistidas, créditos e uma interface de jogo (HUD/diálogos) com identidade visual coerente (tom noir), pronta para demonstração.

### Equipe e responsabilidades

| Integrante | Issues | Pontos |
|---|---|---|
| Matheus Cardoso Pereira Santos | GDP-34, GDP-35, GDP-36, GDP-37 | a conferir no Jira |
| Fatima Zahraa Bassam Nesser | [preencher] | |
| Laura Maria Howeler | [preencher] | |
| Tamara Aline Tafarel | [preencher] | |
| **Total** | | a conferir |

### Escopo da sprint
[inserir: `/jira` com a consulta]

```
project = GDP AND sprint = "Sprint 4 – Identidade visual" ORDER BY rank
```

Se o nome no Jira for outro (ex.: **Sprint 4 – Identidade visual** ou só **Identidade visual**), ajuste a string. Alternativa:

```
project = GDP AND sprint in openSprints() ORDER BY rank
```

**Issues previstas**

| Key | Item | O que entrega |
|---|---|---|
| GDP-34 | Menu principal completo | Story — Novo jogo / Continuar / Opções / Créditos |
| GDP-35 | Implementar telas do menu | Task — painéis do menu no protótipo web |
| GDP-36 | Tela de opções | Volumes (música/efeitos), mudo e persistência em `localStorage` |
| GDP-37 | Polimento do HUD/diálogos | Tom noir, nome do personagem, animações, tipografia e fundos |

### Tecnologia
HTML + CSS + JavaScript + JSON  
Persistência de opções: `localStorage` (`gdp:opcoes`)  
Fontes: Cinzel (títulos) + Source Sans 3 (texto)  
Arte de fundo: `web/assets/`

### Dependências
- O menu **Continuar** depende do save (GDP-14 / GDP-11).
- O HUD/diálogos partem do motor de interface (GDP-8 / GDP-10).
- Os volumes da GDP-36 ficam prontos para áudio (GDP-28 / GDP-29), ainda sem trilha tocada.
- A sprint assume a narrativa e os mini-jogos já jogáveis.

### Decisões e riscos

| Data | Tipo | Descrição |
|---|---|---|
| 01/12 | Decisão | Foco em **identidade visual** (menu, opções, créditos, HUD), não em áudio. |
| 01/12 | Decisão | Tom visual **noir** (paleta fria/escura), caixa de diálogo baixa e mais transparente. |
| 01/12 | Decisão | Escolhas em fila com numeração `[1] [2]…`; ações do HUD em ícones compactos. |
| 01/12 | Decisão | Título do jogo no menu: **Cristal Plains** (marca em destaque). |
| 01/12 | Decisão | Avisos e confirmações usam **modal interno** (sem `alert`/`confirm` do navegador). |
| 01/12 | Risco | Sem áudio real ainda: sliders salvam valores, mas não há engine de som. |

### Documentação das histórias
- GDP-34 / GDP-35 – Menu principal → seção abaixo
- GDP-36 – Opções → seção abaixo
- GDP-37 – HUD / diálogos → seção abaixo

### Definition of Done
Uma issue só é considerada concluída quando:
- [x] Os critérios de aceitação foram atendidos
- [x] Foi testada no navegador
- [ ] Foi revisada por outro integrante
- [ ] A documentação no Confluence está atualizada
- [ ] O status no Jira está atualizado
- [x] O código está no repositório GitHub

### Critérios de aceite (resumo)

**GDP-34 / GDP-35 — Menu**
- [x] Existe tela inicial com **Novo jogo**, **Continuar** (se houver save), **Opções** e **Créditos**
- [x] **Continuar** só aparece quando existe progresso salvo
- [x] É possível voltar do painel de Opções/Créditos ao menu
- [x] O menu tem identidade visual própria (fundo + tipografia da marca)

**GDP-36 — Opções**
- [x] Controles de volume de música e efeitos
- [x] Opção **Mudo**
- [x] Preferências persistem entre sessões (`localStorage`)

**GDP-37 — HUD / diálogos**
- [x] Nome do personagem da cena aparece acima do texto
- [x] Animações básicas (entrada da caixa, fade do texto, botões)
- [x] HUD compacto (capítulo, personagem, menu, reiniciar)
- [x] Cenários com arte de fundo por ambiente
- [x] Aviso visual ao iniciar capítulo

### Como testar
```bash
cd web
npx serve -l 5173
```
1. Abrir http://localhost:5173 e ver o menu **Cristal Plains**
2. Abrir **Opções**, alterar volumes/mudo, recarregar e conferir persistência
3. Abrir **Créditos** e voltar
4. **Novo jogo** → criar personagem → conferir HUD noir e diálogos
5. Trocar de capítulo e ver o aviso de início
6. Voltar ao menu pelo ícone (modal de confirmação) e usar **Continuar** se houver save

### Arquivos principais

```
web/index.html
web/css/interface.css
web/js/menuPrincipal.js
web/js/opcoes.js
web/js/motorInterface.js
web/js/main.js
web/js/modal.js
web/assets/menu.jpg
web/assets/estrada.jpg
web/assets/floresta.jpg
web/assets/guarda.jpg
web/assets/interrogatorio.jpg
```

### Entregas de interface (detalhe)

#### Menu principal (GDP-34 / GDP-35)
- Marca **Cristal Plains** em destaque
- Fundo dedicado (`menu.jpg`)
- Painéis: início, criar personagem, opções, créditos
- Botões compactos
- Modal in-game para validação (ex.: nome vazio) e confirmações

#### Opções (GDP-36)
- Classe `OpcoesJogo` em `opcoes.js`
- Chave `gdp:opcoes`
- Campos: `volumeMusica`, `volumeSfx`, `mudo`

#### HUD e diálogos (GDP-37)
- Rótulo de capítulo + resumo do personagem
- Caixa de diálogo com nome do falante
- Ícones: menu principal e reiniciar capítulo
- Tipografia e paleta noir
- Fade de cenário e animações de entrada

### Evoluções entregues na mesma onda
| Item | Descrição |
|---|---|
| Criação de personagem | Nome, gênero, origem, posição social |
| Atributos | Inteligência, Carisma, Aparência (6 pontos, começam em 0) |
| Modal interno | Substitui pop-ups nativos do navegador |
| Aviso de capítulo | Tela de título ao iniciar/trocar capítulo |

### Acompanhamento da sprint

| Data | Integrante | O que foi feito | Próximo passo | Impedimentos |
|---|---|---|---|---|
| 01/12 | Matheus | Menu, opções, créditos, HUD noir, assets, modal, criação de personagem | Documentar no Confluence; alinhar status no Jira | Áudio ainda não implementado |

### Encerramento da sprint (preencher no fim)
- **Entregue:** Menu completo, opções persistidas, créditos, HUD/diálogos noir, fundos por cenário; modal interno; criação de personagem e atributos.
- **Não entregue:** Trilha sonora e efeitos sonoros reais (GDP-28 / GDP-29).
- **O que funcionou bem:** Fechar a “cara” do jogo para demo sem depender de Unity.
- **O que melhorar:** Ligar volumes às faixas de áudio; revisão cruzada da equipe.
- **Itens para a próxima sprint:** Áudio (GDP-28 / GDP-29) e balanceamento fino.

---

## Como criar no Confluence

1. **+ Criar** → página com o nome da sprint no Jira (ex.: **Sprint 4 – Identidade visual**)
2. Cole o conteúdo a partir do bloco de Status
3. Na barra lateral, deixe no mesmo nível das outras sprints
4. Insira o macro `/jira` com a consulta correta
5. Atualize datas, responsáveis e pontos conforme o Jira
6. (Opcional) Crie subpáginas GDP-34, GDP-36 e GDP-37 se pedirem documentação por história
