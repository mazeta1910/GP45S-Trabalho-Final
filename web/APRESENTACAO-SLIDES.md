# Cristal Plains — Roteiro de Slides (GP45S)

Use 1 slide = 1 bloco abaixo. Título do slide em negrito; o restante vai no corpo.  
Sugestão de tempo: **10–12 min** de fala + demo.

---

## BLoco A — Abertura (1–2 min)

### Slide 1 — Capa
- **Cristal Plains**
- Gestão de Projetos de Software (GP45S)
- UTFPR — Campus Pato Branco
- Equipe: Fátima Zahraa (PO), Laura (Scrum Master), Matheus e Tamara (Dev)
- Protótipo web: HTML + CSS + JavaScript + JSON

### Slide 2 — O que vamos mostrar
1. Problema e personas (Design Thinking)
2. Visão do produto e backlog
3. Planejamento ágil (épicos, sprints, riscos, comunicação)
4. O que foi executado no Jira/Confluence
5. Demonstração do protótipo

---

## BLoco B — Imersão e problema (2 min)

### Slide 3 — Passo 1: Identificação do problema
**Problema central**
- Jogadores casuais com rotina atarefada não aproveitam o tempo de lazer
- Jogos mal otimizados em PCs médios/baixos
- Mecânicas complexas/demoradas atrapalham narrativas boas

**Fonte:** Entrega 4 (Imersão profunda) + Levantamento de Requisitos

### Slide 4 — Insight da imersão (Cacio / persona técnica)
**Persona:** Cacio José Gazola (desenvolvedor do projeto)

**História (resumo)**
- Quer um indie narrativo para relaxar em pouco tempo
- Compra o jogo, mas trava no PC e esbarra em mecânicas difíceis
- Fecha o jogo sem aproveitar a história

**Insight**
- Otimização para hardware intermediário/baixo
- Mecânicas simples e rápidas de aprender
- Narrativa envolvente com rejogabilidade desde os primeiros minutos

### Slide 5 — Personas (visão geral)
| Persona | Papel | Dor principal |
|---|---|---|
| Samara Amiri | Jogadora | Quer descompressão; escolhas pesadas demais cansam |
| Rodrigo Silva | Jogador | Pouco tempo; abandona jogos longos |
| João | Jogador | PC limitado; odeia travamento e curva íngreme |
| Cacio | Técnico | Narrativa complexa sem quebrar performance |

---

## Bloco C — Visão e solução (2 min)

### Slide 6 — Visão do produto
- RPG / aventura **narrativa**
- Público: 18–35 anos, Steam/Itch.io, hardware médio/baixo
- Referências de leveza: Stardew Valley, Undertale
- Referências narrativas: Disco Elysium, Life is Strange
- Tema: poder, ética, corrupção (metáfora do cristal)

### Slide 7 — Direção inicial (3 prioridades)
1. **Performance** — fluidez em hardware de entrada
2. **Narrativa** — diálogos ramificados sem texto excessivo
3. **Rejogabilidade** — mesma noite, pontos de vista diferentes, mesmo final

### Slide 8 — Ideação: problema → solução (Cacio)
| Problema enfrentado | Solução |
|---|---|
| Equilibrar narrativa complexa com leveza técnica | Mini-jogos no lugar de cutscenes |
| Diálogos/salvamento sem gargalos | Save leve por atributos/flags |
| Rejogabilidade sem explosão de finais | Uma noite, vários pontos de vista, mesmo desfecho |

*(Opcional no slide: 1 linha de Samara/Rodrigo/João só para mostrar que cada imersão gerou solução)*

### Slide 9 — Soluções técnicas derivadas (persona técnica)
**Problema 1:** carregamento lento / RAM alta + tutorial longo  
**Solução 1:** arte leve, assets sob demanda, ação contextual simples

**Problema 2:** escalar pontos de vista sem quebrar o código  
**Solução 2:** arquitetura data-driven (JSON), motor separado da história

---

## Bloco D — Backlog e Story Map (2 min)

### Slide 10 — Backlog (fatia vertical do valor)
Mostrar 6–8 histórias curtas (não as 10 inteiras):
1. Fluidez em hardware limitado
2. Arte leve
3. Diálogos ramificados
4. Mini-jogos no lugar de cutscenes
5. Capítulos curtos (~40 min)
6. Escolhas morais com consequência
7. Salvamento automático
8. Menu intuitivo

### Slide 11 — Épicos (story mapping)
| ID | Épico | Persona | Importância (valor) |
|---|---|---|---|
| E01 | Arquitetura orientada a dados | Cacio | Estabilidade e escala de conteúdo |
| E03 | Progressão + auto-save | Jogador | Retenção com pouco tempo |
| E04 | Pipeline gráfico / memória | Cacio | Fluidez em hardware fraco |
| E06 | Diálogos e escolhas morais | Jogador | Núcleo narrativo |
| E07 | Múltiplas perspectivas | Jogador | Rejogabilidade |
| E02 | Jogabilidade leve / mini-jogos | Jogador | Interação sem peso |
| E05 | Multiplayer local | Jogador | Baixa (fora do MVP) |

**Linha de corte do MVP:** E01, E03, E04, E06 (+ base de interface)

### Slide 12 — Sprints executadas
| Sprint | Foco |
|---|---|
| 1 | Esqueleto jogável |
| 2 | Persistência e capítulos |
| 3 | Narrativa e mini-jogos |
| 4 | Identidade visual |
| 5 | Trilha e efeitos *(planejada)* |

---

## Bloco E — Gestão do projeto (1,5 min)

### Slide 13 — Plano de comunicação (resumo)
- Daily: WhatsApp/Discord (assíncrono)
- Planning: Meet/presencial
- Status: Confluence (semanal)
- Trabalho: Jira (contínuo)
- Decisões importantes: registradas no Jira/Confluence (não só no chat)

### Slide 14 — SWOT (1 quadro)
| | Positivo | Negativo |
|---|---|---|
| **Interno** | JSON/data-driven; arte leve; capítulos curtos | Equipe Dev pequena; risco em save/ramificações |
| **Externo** | Público casual + PC fraco; rejogabilidade barata (mesma noite) | Escopo narrativo inflar; otimização imprevisível |

### Slide 15 — Riscos principais
| Risco | Mitigação |
|---|---|
| Conhecimento concentrado em poucos Devs | Documentação + revisão cruzada |
| Performance / 60 FPS | Arte leve + testes cedo |
| Ramificação narrativa complexa | JSON desacoplado + limite de escopo |
| Escopo estourar o MVP | PO congela backlog; multiplayer fora |
| Poucas horas (outras disciplinas) | Sprints curtas, fatia vertical |

---

## Bloco F — Execução e entrega (2–3 min)

### Slide 16 — Sprint 1 (o que validou)
**Objetivo:** jogador joga uma sequência de cenas com escolhas a partir de JSON  
**Entrega:** motor de interface + carregador + navegação  
**Ponto da professora:** documentar interfaces no Confluence e registrar no Jira

### Slide 17 — Evolução até agora (mapa rápido)
- Save automático + capítulos
- Mini-jogos (timing + puzzle)
- Menu, opções, créditos, HUD
- Criação de personagem + atributos (INT/CAR/APA)
- Rotas narrativas e múltiplos finais no protótipo atual
- Modal in-game (sem pop-up do navegador)

### Slide 18 — Stack real do protótipo
- Web (sem Unity)
- `web/data/capitulos/*.json`
- `localStorage` para save e opções
- Repositório: github.com/mazeta1910/GP45S-Trabalho-Final

### Slide 19 — Demo (roteiro)
1. Menu **Cristal Plains**
2. Criar personagem (perfil + atributos)
3. Cap. 1: escolha na estrada → mini-jogo da trilha
4. Cap. 2: guarda / puzzle dos selos
5. Mostrar diferença de rota (proteger vs abandonar) **ou** Continuar save

---

## Bloco G — Fechamento (1 min)

### Slide 20 — O que aprendemos (gestão)
- Fatia vertical > só infraestrutura
- Persona técnica evita prometer o impossível
- Priorizar MVP: narrativa + performance; multiplayer fica para depois
- Jira + Confluence só funcionam se a documentação acompanhar a interface

### Slide 21 — Próximos passos
- Sprint 5: trilha e efeitos (ligar volumes já existentes)
- Refinar múltiplas perspectivas (visão original da “mesma noite”)
- Balancear atributos e mais conteúdo narrativo

### Slide 22 — Encerramento
- **Cristal Plains**
- Obrigado
- Perguntas?

---

## Dicas rápidas de design dos slides
- Fundo escuro / noir (combinando com o jogo), tipografia limpa
- Pouco texto: máximo 5 bullets por slide
- Tabelas só quando compararem (personas, sprints, riscos)
- No slide da demo, deixe só o roteiro em 4 linhas
- Evite colar histórias de usuário inteiras; use títulos curtos

## O que NÃO colocar (para não estourar tempo)
- Questionários de entrevista pergunta a pergunta
- Todas as 10+ US com Gherkin completo
- Discussão longa de numeração Story/Task do Jira
- Simulado da prova teórica
