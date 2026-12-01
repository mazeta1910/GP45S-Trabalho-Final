export const CHAVE_OPCOES = "gdp:opcoes";

const PADRAO = {
  volumeMusica: 0.7,
  volumeSfx: 0.8,
  mudo: false,
};

/**
 * Opções persistidas (GDP-36). Volume fica pronto para a sprint de áudio.
 */
export class OpcoesJogo {
  /**
   * @param {{ armazenamento?: Storage }} [cfg]
   */
  constructor({ armazenamento = globalThis.localStorage } = {}) {
    this.armazenamento = armazenamento;
    this.dados = { ...PADRAO, ...this._ler() };
  }

  get volumeMusica() {
    return this.dados.mudo ? 0 : this.dados.volumeMusica;
  }

  get volumeSfx() {
    return this.dados.mudo ? 0 : this.dados.volumeSfx;
  }

  get mudo() {
    return this.dados.mudo;
  }

  /**
   * @param {Partial<typeof PADRAO>} parcial
   */
  atualizar(parcial) {
    this.dados = { ...this.dados, ...parcial };
    this._salvar();
    return this.dados;
  }

  _ler() {
    try {
      const bruto = this.armazenamento.getItem(CHAVE_OPCOES);
      if (!bruto) return {};
      const json = JSON.parse(bruto);
      return json && typeof json === "object" ? json : {};
    } catch {
      return {};
    }
  }

  _salvar() {
    try {
      this.armazenamento.setItem(CHAVE_OPCOES, JSON.stringify(this.dados));
    } catch {
      // ignore quota / private mode
    }
  }
}
