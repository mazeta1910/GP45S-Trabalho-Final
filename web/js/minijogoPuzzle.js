/**
 * GDP-19 / GDP-20 — Mini-jogo de puzzle: repetir a sequência dos selos.
 */

const SIMBOLOS_PADRAO = ["✦", "◆", "○", "▲"];

/**
 * @param {{
 *   raizEl: HTMLElement,
 *   instrucao?: string,
 *   sequencia?: string[],
 *   onResultado: (sucesso: boolean) => void
 * }} opcoes
 * @returns {{ encerrar: () => void }}
 */
export function iniciarMinijogoPuzzle({ raizEl, instrucao, sequencia, onResultado }) {
  raizEl.hidden = false;
  raizEl.replaceChildren();
  raizEl.classList.add("minijogo-ativo");

  const alvo = (sequencia?.length ? sequencia : SIMBOLOS_PADRAO).slice();
  const embaralhado = embaralhar([...alvo]);

  const painel = document.createElement("div");
  painel.className = "minijogo-painel";

  const titulo = document.createElement("p");
  titulo.className = "minijogo-titulo";
  titulo.textContent = "Mini-jogo: puzzle dos selos";

  const texto = document.createElement("p");
  texto.className = "minijogo-instrucao";
  texto.textContent =
    instrucao ??
    "Repita a sequência correta dos selos. Um erro encerra a tentativa.";

  const ordem = document.createElement("p");
  ordem.className = "minijogo-ordem";
  ordem.textContent = `Ordem: ${alvo.join("  ")}`;

  const progresso = document.createElement("p");
  progresso.className = "minijogo-progresso";
  progresso.textContent = "Progresso: —";

  const area = document.createElement("div");
  area.className = "minijogo-puzzle-botoes";

  painel.append(titulo, texto, ordem, progresso, area);
  raizEl.appendChild(painel);

  let vivo = true;
  let indice = 0;

  function encerrar() {
    if (!vivo) return;
    vivo = false;
    raizEl.hidden = true;
    raizEl.classList.remove("minijogo-ativo");
    raizEl.replaceChildren();
  }

  function atualizarProgresso() {
    const feito = alvo.slice(0, indice).join("  ") || "—";
    progresso.textContent = `Progresso: ${feito}`;
  }

  embaralhado.forEach((simbolo) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao-escolha minijogo-selo";
    botao.textContent = simbolo;
    botao.setAttribute("aria-label", `Selo ${simbolo}`);
    botao.addEventListener("click", () => {
      if (!vivo) return;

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
    area.appendChild(botao);
  });

  atualizarProgresso();
  return { encerrar };
}

function embaralhar(lista) {
  const original = [...lista];
  for (let i = lista.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  // Evita começar já na ordem correta (pouco frequente, mas possível).
  if (lista.every((item, idx) => item === original[idx])) {
    return embaralhar(lista);
  }
  return lista;
}
