export const MAX_ESCOLHAS = 7;

/**
 * Motor de interface (GDP-8 + GDP-37).
 *
 * Contrato:
 * - mostrarCena(cena)
 * - aoEscolher(fn)
 * - limpar() / destruir()
 */
export class MotorInterface {
  /**
   * @param {{
   *   textoEl: HTMLElement,
   *   areaEscolhasEl: HTMLElement,
   *   personagemEl?: HTMLElement | null,
   *   caixaEl?: HTMLElement | null,
   *   cenarioEl?: HTMLElement | null
   * }} refs
   */
  constructor({
    textoEl,
    areaEscolhasEl,
    personagemEl = document.getElementById("nome-personagem"),
    caixaEl = document.querySelector(".caixa-dialogo"),
    cenarioEl = document.querySelector(".cenario"),
  }) {
    if (!textoEl || !areaEscolhasEl) {
      throw new Error("MotorInterface: informe textoEl e areaEscolhasEl.");
    }

    this.textoEl = textoEl;
    this.areaEscolhasEl = areaEscolhasEl;
    this.personagemEl = personagemEl;
    this.caixaEl = caixaEl;
    this.cenarioEl = cenarioEl;
    this.cenarioAtual = null;
    this.cenaAtual = null;
    this._aoEscolher = null;
    this._bloqueado = false;
    this._onKeyDown = this._onKeyDown.bind(this);

    window.addEventListener("keydown", this._onKeyDown);
  }

  /**
   * @param {(idEscolha: string) => void} callback
   */
  aoEscolher(callback) {
    if (typeof callback !== "function") {
      throw new Error("MotorInterface.aoEscolher: callback inválido.");
    }
    this._aoEscolher = callback;
  }

  /**
   * @param {{
   *   id?: string,
   *   texto?: string,
   *   personagem?: string,
   *   cenario?: string,
   *   escolhas?: Array<{ id: string, texto: string, proxima?: string }>
   * }} cena
   */
  mostrarCena(cena) {
    if (!cena || typeof cena !== "object") {
      throw new Error("MotorInterface.mostrarCena: cena inválida.");
    }

    this._atualizarCenario(cena.cenario ?? "padrao");

    this._bloqueado = false;
    this.cenaAtual = cena;

    if (this.personagemEl) {
      const nome = typeof cena.personagem === "string" ? cena.personagem.trim() : "";
      this.personagemEl.hidden = !nome;
      this.personagemEl.textContent = nome;
    }

    this.textoEl.textContent = cena.texto ?? "";
    this.areaEscolhasEl.replaceChildren();

    if (this.caixaEl) {
      this.caixaEl.classList.remove("caixa-dialogo--entrar");
      void this.caixaEl.offsetWidth;
      this.caixaEl.classList.add("caixa-dialogo--entrar");
    }

    const escolhas = Array.isArray(cena.escolhas)
      ? cena.escolhas.slice(0, MAX_ESCOLHAS)
      : [];

    escolhas.forEach((escolha, indice) => {
      if (!escolha?.id || typeof escolha.texto !== "string") return;

      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "botao-escolha";
      botao.style.setProperty("--atraso", `${indice * 60}ms`);
      botao.dataset.escolhaId = escolha.id;
      botao.setAttribute("aria-label", `Escolha ${indice + 1}: ${escolha.texto}`);
      botao.textContent = `[${indice + 1}] ${escolha.texto}`;
      botao.addEventListener("click", () => this._escolher(escolha.id));
      this.areaEscolhasEl.appendChild(botao);
    });
  }

  _atualizarCenario(novoCenario) {
    if (!this.cenarioEl || this.cenarioAtual === novoCenario) return;

    this.cenarioAtual = novoCenario;
    this.cenarioEl.dataset.cenario = novoCenario;
    this.cenarioEl.classList.remove("fade-ativo");
    void this.cenarioEl.offsetWidth;
    this.cenarioEl.classList.add("fade-ativo");
  }

  limpar() {
    this.cenaAtual = null;
    this._bloqueado = false;
    this.textoEl.textContent = "";
    this.areaEscolhasEl.replaceChildren();
    if (this.personagemEl) {
      this.personagemEl.hidden = true;
      this.personagemEl.textContent = "";
    }
  }

  destruir() {
    window.removeEventListener("keydown", this._onKeyDown);
    this.limpar();
    this._aoEscolher = null;
  }

  _escolher(idEscolha) {
    if (this._bloqueado || !this.cenaAtual) return;
    if (!this._aoEscolher) {
      console.warn("MotorInterface: nenhuma callback registrada em aoEscolher().");
      return;
    }

    this._bloqueado = true;
    this.cenaAtual = null;
    this._desabilitarBotoes();
    this._aoEscolher(idEscolha);
  }

  _desabilitarBotoes() {
    this.areaEscolhasEl.querySelectorAll("button.botao-escolha").forEach((botao) => {
      botao.disabled = true;
    });
  }

  _onKeyDown(evento) {
    if (this._bloqueado || !this.cenaAtual?.escolhas?.length) return;

    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    const mapa = {
      Digit1: 0,
      Digit2: 1,
      Digit3: 2,
      Digit4: 3,
      Digit5: 4,
      Digit6: 5,
      Digit7: 6,
      Numpad1: 0,
      Numpad2: 1,
      Numpad3: 2,
      Numpad4: 3,
      Numpad5: 4,
      Numpad6: 5,
      Numpad7: 6,
    };

    const indice = mapa[evento.code];
    if (indice === undefined) return;

    const escolha = this.cenaAtual.escolhas[indice];
    if (!escolha?.id) return;

    evento.preventDefault();
    this._escolher(escolha.id);
  }
}
