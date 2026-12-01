import { interpretarDestino } from "./carregadorCapitulos.js";
import { iniciarMinijogoTiming } from "./minijogoTiming.js";
import { iniciarMinijogoPuzzle } from "./minijogoPuzzle.js";
import {
  normalizarFlags,
  resolverCenaEntrada,
  resolverEscolhasCena,
  resolverTextoCena,
  tempoMemoriaPuzzle,
} from "./personagem.js";

/**
 * Navegação entre cenas (GDP-13) + capítulos (GDP-17) + save (GDP-11/14) + mini-jogos (GDP-19/20).
 */
export class NavegadorSimples {
  /**
   * @param {import("./motorInterface.js").MotorInterface} motor
   * @param {{ id?: string, titulo?: string, cenaInicial: string, cenas: Array<any> }} capitulo
   * @param {{
   *   onErro?: (mensagem: string) => void,
   *   onCapitulo?: (capitulo: any, meta?: { aviso?: boolean }) => void | Promise<void>,
   *   carregarCapituloPorId?: (id: string) => Promise<any>,
   *   gravador?: import("./gravadorArquivos.js").GravadorArquivos,
   *   cenaInicial?: string,
   *   minijogoEl?: HTMLElement,
   *   onCena?: (cena: any) => void,
   *   onVoltarMenu?: () => void,
   *   personagem?: import("./personagem.js").Personagem | null,
   *   flags?: Record<string, string | boolean | number>,
   *   avisoCapitulo?: boolean
   * }} [opcoes]
   */
  constructor(motor, capitulo, opcoes = {}) {
    this.motor = motor;
    this.onErro = opcoes.onErro ?? console.error;
    this.onCapitulo = opcoes.onCapitulo ?? (() => {});
    this.onCena = opcoes.onCena ?? (() => {});
    this.onVoltarMenu = opcoes.onVoltarMenu ?? null;
    this.carregarCapituloPorId = opcoes.carregarCapituloPorId ?? null;
    this.gravador = opcoes.gravador ?? null;
    this.minijogoEl = opcoes.minijogoEl ?? null;
    this.personagem = opcoes.personagem ?? null;
    this.flags = normalizarFlags(opcoes.flags);
    this._trocando = false;
    this._minijogoAtivo = null;
    /** @type {Map<string, number>} */
    this._falhasPorMinijogo = new Map();

    this.motor.aoEscolher((idEscolha) => {
      void this._aoEscolher(idEscolha);
    });

    void this._definirCapitulo(capitulo, opcoes.cenaInicial, {
      aviso: opcoes.avisoCapitulo !== false && !opcoes.cenaInicial,
    });
  }

  /** GDP-30 / GDP-31 — volta à cena inicial do capítulo atual. */
  reiniciarCapitulo() {
    if (this._trocando || !this.capitulo) {
      this.onErro("Nenhum capítulo carregado para reiniciar.");
      return false;
    }
    this._encerrarMinijogo();
    this._falhasPorMinijogo.clear();
    if (this.capitulo.id === "capitulo_1") {
      this.flags = {};
    }
    void this._definirCapitulo(this.capitulo, undefined, { aviso: true });
    return true;
  }

  /**
   * @param {{ id?: string, titulo?: string, cenaInicial: string, cenas: any[] }} capitulo
   * @param {string} [cenaInicial]
   * @param {{ aviso?: boolean }} [meta]
   */
  async _definirCapitulo(capitulo, cenaInicial, meta = {}) {
    this._encerrarMinijogo();
    this.motor.limpar();

    this.capitulo = capitulo;
    this.cenas = new Map(capitulo.cenas.map((cena) => [cena.id, cena]));
    this._falhasPorMinijogo.clear();

    const destino =
      cenaInicial ??
      resolverCenaEntrada(capitulo, this.personagem, this.flags) ??
      capitulo.cenaInicial;

    if (meta.aviso !== false) {
      await this.onCapitulo(capitulo, { aviso: true });
    } else {
      await this.onCapitulo(capitulo, { aviso: false });
    }

    this.irPara(destino);
  }

  /**
   * @param {string} idCena
   */
  irPara(idCena) {
    const cena = this.cenas.get(idCena);
    if (!cena) {
      this.onErro(`Cena "${idCena}" não encontrada no capítulo "${this.capitulo?.id ?? "?"}".`);
      return;
    }

    const cenaResolvida = this._resolverCena(cena);
    this.cenaAtual = cenaResolvida;
    this.onCena(cenaResolvida);
    this.gravador?.gravar({
      capitulo: this.capitulo?.id,
      cenaAtual: idCena,
      personagem: this.personagem,
      flags: this.flags,
    });

    if (cena.id === this.capitulo?.cenaInicial || cena.id === "game_over") {
      this._falhasPorMinijogo.clear();
    }

    if (cena.tipo === "minijogo") {
      this._iniciarMinijogo(cena);
      return;
    }

    this._encerrarMinijogo();
    this.motor.mostrarCena(cenaResolvida);
  }

  /**
   * Aplica texto/escolhas condicionais conforme o personagem e as flags.
   * @param {any} cena
   */
  _resolverCena(cena) {
    return {
      ...cena,
      texto: resolverTextoCena(cena, this.personagem, this.flags),
      escolhas: resolverEscolhasCena(cena, this.personagem, this.flags),
    };
  }

  /**
   * @param {any} cena
   */
  _iniciarMinijogo(cena) {
    if (!this.minijogoEl) {
      this.onErro("Mini-jogo pedido, mas o container não foi configurado.");
      return;
    }

    this.motor.limpar();
    this._encerrarMinijogo();

    const tipo = cena.minijogo ?? "timing";
    const maxFalhas = Number.isFinite(cena.maxFalhas) ? Number(cena.maxFalhas) : 3;
    const falhas = this._falhasPorMinijogo.get(cena.id) ?? 0;
    const tentativasRestantes = Math.max(1, maxFalhas - falhas);

    const aoResultado = (sucesso) => {
      this._minijogoAtivo = null;

      if (sucesso) {
        this._falhasPorMinijogo.delete(cena.id);
        const destino = cena.sucesso ?? cena.proximaSucesso;
        if (!destino) {
          this.onErro("Mini-jogo sem destino de sucesso.");
          return;
        }
        this.irPara(destino);
        return;
      }

      const novasFalhas = falhas + 1;
      this._falhasPorMinijogo.set(cena.id, novasFalhas);

      if (novasFalhas >= maxFalhas) {
        const gameOver = cena.gameOver ?? "game_over";
        this.irPara(gameOver);
        return;
      }

      const destino = cena.falha ?? cena.proximaFalha;
      if (!destino) {
        this.onErro("Mini-jogo sem destino de falha.");
        return;
      }
      this.irPara(destino);
    };

    if (tipo === "timing") {
      this._minijogoAtivo = iniciarMinijogoTiming({
        raizEl: this.minijogoEl,
        instrucao: cena.texto,
        tentativasRestantes,
        onResultado: aoResultado,
      });
      return;
    }

    if (tipo === "puzzle") {
      this._minijogoAtivo = iniciarMinijogoPuzzle({
        raizEl: this.minijogoEl,
        instrucao: cena.texto,
        sequencia: cena.sequencia,
        tempoMemoriaMs: tempoMemoriaPuzzle(this.personagem),
        onResultado: aoResultado,
      });
      return;
    }

    this.onErro(`Mini-jogo desconhecido: "${tipo}".`);
  }

  _encerrarMinijogo() {
    if (this._minijogoAtivo) {
      this._minijogoAtivo.encerrar();
      this._minijogoAtivo = null;
    }
  }

  async _aoEscolher(idEscolha) {
    if (this._trocando || this._minijogoAtivo) return;

    if (!this.cenaAtual?.escolhas) {
      this.onErro(`Escolha "${idEscolha}" inválida na cena atual.`);
      return;
    }

    const escolha = this.cenaAtual.escolhas.find((item) => item.id === idEscolha);
    if (!escolha) {
      this.onErro(`Escolha "${idEscolha}" não existe na cena "${this.cenaAtual.id}".`);
      return;
    }

    if (escolha.marca && typeof escolha.marca === "object") {
      this.flags = normalizarFlags({ ...this.flags, ...escolha.marca });
    }

    if (escolha.proxima === "reiniciar" || escolha.reiniciar) {
      this.reiniciarCapitulo();
      return;
    }

    let destino;
    try {
      destino = interpretarDestino(escolha.proxima);
    } catch (erro) {
      this.onErro(erro.message ?? String(erro));
      return;
    }

    if (destino.tipo === "cena") {
      this.irPara(destino.id);
      return;
    }

    if (destino.tipo === "menu") {
      this._encerrarMinijogo();
      if (this.onVoltarMenu) {
        this.onVoltarMenu();
        return;
      }
      location.reload();
      return;
    }

    if (!this.carregarCapituloPorId) {
      this.onErro(`Troca de capítulo pedida ("${destino.id}"), mas o carregador não foi configurado.`);
      return;
    }

    this._trocando = true;
    try {
      const proximo = await this.carregarCapituloPorId(destino.id);
      await this._definirCapitulo(proximo, undefined, { aviso: true });
    } catch (erro) {
      this.onErro(erro.message ?? String(erro));
    } finally {
      this._trocando = false;
    }
  }
}
