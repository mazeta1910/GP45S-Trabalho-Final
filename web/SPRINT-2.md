# Sprint 2 — Persistência e capítulos (implementação web)

## Entregas neste protótipo

### GDP-30 — Reiniciar capítulo atual
- Botão compacto **↺** no canto superior direito
- Chama `navegador.reiniciarCapitulo()` e volta à `cenaInicial` do capítulo atual

### GDP-32 — Expansão da narrativa e novos diálogos
- Capítulos 1 e 2 reescritos com mais cenas e falas
- Ramificações morais mantidas (ajudar, mentir, cooperar, etc.)

### GDP-19 / GDP-20 — Mini-jogos + integração
- Timing: `js/minijogoTiming.js` (capítulo 1 — trilha)
- Puzzle: `js/minijogoPuzzle.js` (capítulo 2 — selos)
- `maxFalhas` (padrão 3): falhas consecutivas no mesmo mini-jogo levam a `gameOver`
- `sucesso` / `falha` / `gameOver` apontam para cenas

Exemplo:
```json
{
  "id": "cena_minijogo_selo",
  "tipo": "minijogo",
  "minijogo": "puzzle",
  "maxFalhas": 3,
  "sequencia": ["✦", "◆", "○", "▲"],
  "texto": "Instrução…",
  "sucesso": "cena_08_sucesso",
  "falha": "cena_08_falha",
  "gameOver": "game_over"
}
```

## Como testar
```bash
cd web
npx serve -l 5173
```
1. Jogar o capítulo 1 até o mini-jogo da trilha (Espaço na zona clara)
2. Seguir ao capítulo 2 e abrir a gaveta (segundo mini-jogo)
3. Clicar em **↺** no meio do capítulo e conferir o reinício
