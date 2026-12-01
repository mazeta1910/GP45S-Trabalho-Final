/**
 * Modal interno do jogo (substitui alert/confirm do navegador).
 */

/**
 * @param {{
 *   raizEl: HTMLElement,
 *   tituloEl: HTMLElement,
 *   textoEl: HTMLElement,
 *   acoesEl: HTMLElement
 * }} refs
 */
export function criarModal({ raizEl, tituloEl, textoEl, acoesEl }) {
  /** @type {((valor: boolean) => void) | null} */
  let resolverAtual = null;

  function fechar(valor) {
    raizEl.hidden = true;
    acoesEl.replaceChildren();
    const resolver = resolverAtual;
    resolverAtual = null;
    resolver?.(valor);
  }

  /**
   * @param {string} mensagem
   * @param {{ titulo?: string, confirmar?: string }} [opcoes]
   * @returns {Promise<void>}
   */
  function alerta(mensagem, opcoes = {}) {
    return new Promise((resolve) => {
      resolverAtual = () => resolve();
      tituloEl.textContent = opcoes.titulo ?? "Aviso";
      textoEl.textContent = mensagem;
      acoesEl.replaceChildren();

      const ok = document.createElement("button");
      ok.type = "button";
      ok.className = "botao-modal botao-modal-principal";
      ok.textContent = opcoes.confirmar ?? "Ok";
      ok.addEventListener("click", () => fechar(true));
      acoesEl.appendChild(ok);

      raizEl.hidden = false;
      ok.focus();
    });
  }

  /**
   * @param {string} mensagem
   * @param {{ titulo?: string, confirmar?: string, cancelar?: string }} [opcoes]
   * @returns {Promise<boolean>}
   */
  function confirmar(mensagem, opcoes = {}) {
    return new Promise((resolve) => {
      resolverAtual = (valor) => resolve(Boolean(valor));
      tituloEl.textContent = opcoes.titulo ?? "Confirmar";
      textoEl.textContent = mensagem;
      acoesEl.replaceChildren();

      const cancelar = document.createElement("button");
      cancelar.type = "button";
      cancelar.className = "botao-modal";
      cancelar.textContent = opcoes.cancelar ?? "Cancelar";
      cancelar.addEventListener("click", () => fechar(false));

      const ok = document.createElement("button");
      ok.type = "button";
      ok.className = "botao-modal botao-modal-principal";
      ok.textContent = opcoes.confirmar ?? "Confirmar";
      ok.addEventListener("click", () => fechar(true));

      acoesEl.append(cancelar, ok);
      raizEl.hidden = false;
      ok.focus();
    });
  }

  raizEl.addEventListener("click", (evento) => {
    if (evento.target === raizEl) fechar(false);
  });

  window.addEventListener("keydown", (evento) => {
    if (raizEl.hidden || evento.key !== "Escape") return;
    evento.preventDefault();
    fechar(false);
  });

  return { alerta, confirmar };
}
