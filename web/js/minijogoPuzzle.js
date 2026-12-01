/**
 * GDP-19 / GDP-20 — Mini-jogo de puzzle (memória):
 * sequência aleatória aparece por alguns segundos e some; o jogador precisa repetir.
 */

const POOL_SIMBOLOS = ["✦", "◆", "○", "▲", "■", "◇", "●", "△"];
const TEMPO_MEMORIA_MS = 3000;
const TAMANHO_SEQUENCIA = 4;

/**
 * @param {{
 *   raizEl: HTMLElement,
 *   instrucao?: string,
 *   sequencia?: string[],
 *   tamanho?: number,
 *   tempoMemoriaMs?: number,
 *   onResultado: (sucesso: boolean) => void
 * }} opcoes
 * @returns {{ encerrar: () => void }}
 */
export function iniciarMinijogoPuzzle({
  raizEl,
  instrucao,
  sequencia,
  tamanho = TAMANHO_SEQUENCIA,
  tempoMemoriaMs = TEMPO_MEMORIA_MS,
  onResultado,
}) {
  raizEl.hidden = false;
  raizEl.replaceChildren();
  raizEl.classList.add("minijogo-ativo");

  const alvo = gerarSequenciaAleatoria(tamanho, sequencia);
  const botoesOrdem = embaralhar([...alvo]);

  const painel = document.createElement("div");
  painel.className = "minijogo-painel";

  const titulo = document.createElement("p");
  titulo.className = "minijogo-titulo";
  titulo.textContent = "Mini-jogo: puzzle dos selos";

  const texto = document.createElement("p");
  texto.className = "minijogo-instrucao";
  texto.textContent =
    instrucao ??
    "Memorize a sequência. Ela some em poucos segundos; depois repita sem errar.";

  const ordem = document.createElement("p");
  ordem.className = "minijogo-ordem minijogo-ordem--visivel";
  ordem.textContent = `Ordem: ${alvo.join("  ")}`;

  const contagem = document.createElement("p");
  contagem.className = "minijogo-tentativas";
  contagem.textContent = `Memorize… ${(tempoMemoriaMs / 1000).toFixed(1)}s`;

  const progresso = document.createElement("p");
  progresso.className = "minijogo-progresso";
  progresso.textContent = "Progresso: —";
  progresso.hidden = true;

  const area = document.createElement("div");
  area.className = "minijogo-puzzle-botoes";

  painel.append(titulo, texto, ordem, contagem, progresso, area);
  raizEl.appendChild(painel);

  let vivo = true;
  let podeClicar = false;
  let indice = 0;
  /** @type {ReturnType<typeof setTimeout> | null} */
  let timerSumir = null;
  /** @type {ReturnType<typeof setInterval> | null} */
  let timerTick = null;
  const botoes = [];

  function encerrar() {
    if (!vivo) return;
    vivo = false;
    if (timerSumir) clearTimeout(timerSumir);
    if (timerTick) clearInterval(timerTick);
    raizEl.hidden = true;
    raizEl.classList.remove("minijogo-ativo");
    raizEl.replaceChildren();
  }

  function atualizarProgresso() {
    const feito = alvo.slice(0, indice).join("  ") || "—";
    progresso.textContent = `Progresso: ${feito}`;
  }

  function liberarEntrada() {
    if (!vivo) return;
    podeClicar = true;
    ordem.textContent = `Ordem: ${"• ".repeat(alvo.length).trim()}`;
    ordem.classList.remove("minijogo-ordem--visivel");
    ordem.classList.add("minijogo-ordem--oculta");
    contagem.textContent = "Agora repita a sequência.";
    progresso.hidden = false;
    botoes.forEach((botao) => {
      botao.disabled = false;
    });
  }

  botoesOrdem.forEach((simbolo) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao-escolha minijogo-selo";
    botao.textContent = simbolo;
    botao.disabled = true;
    botao.setAttribute("aria-label", `Selo ${simbolo}`);
    botao.addEventListener("click", () => {
      if (!vivo || !podeClicar) return;

      if (simbolo !== alvo[indice]) {
        encerrar();
        onResultado(false);
        return;
      }

      indice += 1;
      botao.disabled = true;
      atualizarProgresso();

      if (indice >= alvo.length) {
        encerrar();
        onResultado(true);
      }
    });
    botoes.push(botao);
    area.appendChild(botao);
  });

  let restanteMs = tempoMemoriaMs;
  contagem.textContent = `Memorize… ${(restanteMs / 1000).toFixed(1)}s`;
  timerTick = setInterval(() => {
    restanteMs = Math.max(0, restanteMs - 100);
    if (restanteMs <= 0) {
      if (timerTick) clearInterval(timerTick);
      timerTick = null;
      contagem.textContent = "Memorize… 0.0s";
      return;
    }
    contagem.textContent = `Memorize… ${(restanteMs / 1000).toFixed(1)}s`;
  }, 100);

  timerSumir = setTimeout(liberarEntrada, tempoMemoriaMs);

  return { encerrar };
}

/**
 * Gera uma sequência aleatória única a cada partida.
 * @param {number} tamanho
 * @param {string[] | undefined} poolPreferido
 */
function gerarSequenciaAleatoria(tamanho, poolPreferido) {
  const pool =
    Array.isArray(poolPreferido) && poolPreferido.length >= tamanho
      ? [...new Set(poolPreferido)]
      : [...POOL_SIMBOLOS];

  while (pool.length < tamanho) {
    pool.push(...POOL_SIMBOLOS);
  }

  const escolhidos = embaralhar(pool).slice(0, tamanho);
  return embaralhar(escolhidos);
}

function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}
