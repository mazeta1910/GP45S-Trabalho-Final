# Sprint 5 – Trilha e efeitos

Documento pronto para colar no Confluence (mesmo molde das sprints anteriores).

---

**Status:** [inserir: `/status` → PLANEJADA ou A INICIAR, cor amarela]  
**Período:** [ajustar datas da sprint no Jira]  
**Projeto Jira:** GDP  
**Repositório:** https://github.com/mazeta1910/GP45S-Trabalho-Final  
**Épico:** MVP - Escopo Reduzido  
**Jogo:** Cristal Plains

### Objetivo da sprint
O jogador ouve trilha e efeitos sonoros coerentes com as cenas, controlados pelas opções já existentes (volume de música, volume de efeitos e mudo).

### Equipe e responsabilidades

| Integrante | Issues | Pontos |
|---|---|---|
| [Nome] | GDP-28 Trilha sonora e efeitos sonoros | a definir |
| [Nome] | GDP-29 Gerenciador de áudio e importar sons | a definir |
| [Nome] | [apoio / assets / testes] | a definir |
| **Total** | | a definir |

> Preencham responsáveis e pontos no planning.

### Escopo da sprint
[inserir: `/jira` com a consulta]

```
project = GDP AND sprint = "Sprint 5 – Trilha e efeitos" ORDER BY rank
```

Se o nome no Jira for outro (ex.: **Sprint 5 – Áudio** ou o antigo **Trilha e efeitos**), ajuste a string. Alternativa:

```
project = GDP AND sprint in openSprints() ORDER BY rank
```

**Issues previstas**

| Key | Item | O que entrega |
|---|---|---|
| GDP-28 | Trilha sonora e efeitos sonoros | Story — música de fundo + SFX nas ações/cenas principais |
| GDP-29 | Gerenciador de áudio e importar sons | Task — módulo que toca, pausa, ajusta volume e carrega arquivos |

### Tecnologia
HTML + CSS + JavaScript (Web Audio API e/ou elementos `<audio>`)  
Opções já prontas: `web/js/opcoes.js` (`volumeMusica`, `volumeSfx`, `mudo`)  
Assets sugeridos: `web/assets/audio/` (ex.: `menu.mp3`, `tema.mp3`, `click.wav`, `sucesso.wav`, `falha.wav`)

### Dependências
- A tela de **Opções** (GDP-36) já persiste volumes e mudo; esta sprint deve **consumir** esses valores.
- Não bloqueia a narrativa: se um áudio falhar ao carregar, o jogo continua sem som.
- Idealmente após Identidade visual (menu/HUD), para testar trilha no menu e SFX nos mini-jogos.

### Decisões e riscos

| Data | Tipo | Descrição |
|---|---|---|
| 01/12 | Decisão | Áudio ficou para sprint própria, depois do menu/HUD. |
| 01/12 | Decisão | Volumes da GDP-36 são a fonte de verdade; não criar segunda tela de opções. |
| — | Decisão sugerida | Trilha em loop no menu e por capítulo/cenário; SFX em escolha, sucesso/falha de mini-jogo e game over. |
| — | Risco | Direitos autorais: preferir sons livres (CC0) ou produção própria. |
| — | Risco | Autoplay bloqueado pelo navegador: iniciar áudio após o primeiro clique do jogador (Novo jogo / Continuar). |
| — | Risco | Tamanho dos arquivos: comprimir áudio para não pesar o protótipo. |

### Documentação das histórias
- GDP-28 – Trilha e efeitos → [criar subpágina se a professora pedir]
- GDP-29 – Gerenciador de áudio → seção técnica abaixo / subpágina

### Definition of Done
Uma issue só é considerada concluída quando:
- [ ] Os critérios de aceitação foram atendidos
- [ ] Foi testada no navegador (Chrome/Edge)
- [ ] Foi revisada por outro integrante
- [ ] A documentação no Confluence está atualizada
- [ ] O status no Jira está atualizado
- [ ] O código e os assets estão no repositório GitHub

### Critérios de aceite (resumo)

**GDP-29 — Gerenciador de áudio**
- [ ] Existe um módulo único para tocar música e efeitos (ex.: `audio.js`)
- [ ] Respeita `volumeMusica`, `volumeSfx` e `mudo` de `OpcoesJogo`
- [ ] Alterar sliders/mudo no menu atualiza o som em tempo real
- [ ] Sons ficam organizados em pasta de assets e são referenciados pelo código

**GDP-28 — Trilha e efeitos**
- [ ] Há trilha no menu principal e/ou durante o jogo
- [ ] Há pelo menos 2–3 efeitos (ex.: clique de escolha, sucesso de mini-jogo, falha/game over)
- [ ] Mudo silencia tudo
- [ ] O jogo não quebra se o arquivo de áudio estiver ausente

### Como testar (quando implementado)
```bash
cd web
npx serve -l 5173
```
1. Abrir o menu e ouvir a trilha (após o primeiro clique, se o navegador bloquear autoplay)
2. Em **Opções**, baixar o volume de música e subir o de efeitos; marcar **Mudo** e conferir
3. Jogar até um mini-jogo e ouvir SFX de sucesso/falha
4. Recarregar a página e confirmar que as preferências de volume continuam válidas

### Arquivos previstos

```
web/js/audio.js                 # gerenciador (a criar)
web/js/opcoes.js                # já existe — volumes/mudo
web/js/menuPrincipal.js         # ligar mudança de slider ao áudio
web/js/main.js / navegador…     # disparar SFX/trilha por evento de cena
web/assets/audio/               # trilhas e efeitos
```

### Escopo mínimo sugerido (MVP de áudio)

| Tipo | Quando toca | Exemplo |
|---|---|---|
| Música | Menu | `menu.mp3` em loop |
| Música | Jogo / capítulo | `tema-estrada.mp3` (ou uma trilha única) |
| SFX | Clique em escolha | `ui-click.wav` |
| SFX | Mini-jogo sucesso | `sucesso.wav` |
| SFX | Mini-jogo falha / game over | `falha.wav` |

Fora do mínimo (se sobrar tempo): crossfade entre trilhas, som ambiente por cenário, mute rápido no HUD.

### Acompanhamento da sprint

| Data | Integrante | O que foi feito | Próximo passo | Impedimentos |
|---|---|---|---|---|
| 01/12 | Matheus | Página da Sprint 5 criada no Confluence; opções de volume já prontas | Criar/ajustar sprint no Jira; escolher assets livres | Áudio ainda não implementado no código |

### Encerramento da sprint (preencher no fim)
- **Entregue:**
- **Não entregue:**
- **O que funcionou bem:**
- **O que melhorar:**
- **Itens para backlog / próxima entrega:**

---

## Como criar no Confluence

1. **+ Criar** → página **Sprint 5 – Trilha e efeitos**
2. Cole o conteúdo a partir do bloco de Status
3. Na barra lateral, deixe no mesmo nível das outras sprints
4. Insira o macro `/jira` com a consulta da sprint
5. Atualize datas, responsáveis e pontos no planning
6. (Opcional) Subpáginas GDP-28 e GDP-29 no formato da GDP-10
