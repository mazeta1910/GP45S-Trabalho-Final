import {
  ATRIBUTO_MAX,
  ATRIBUTO_MIN,
  ATRIBUTOS,
  PONTOS_ATRIBUTOS,
  normalizarPersonagem,
} from "./personagem.js";

/**
 * Menu principal: início, criação de personagem, créditos, opções.
 */

/**
 * @param {{
 *   raizEl: HTMLElement,
 *   opcoes: import("./opcoes.js").OpcoesJogo,
 *   onNovoJogo: (personagem: import("./personagem.js").Personagem) => void,
 *   onContinuar: () => void,
 *   temSave: boolean,
 *   modal?: { alerta: (mensagem: string, opcoes?: object) => Promise<void> }
 * }} cfg
 */
export function configurarMenuPrincipal({
  raizEl,
  opcoes,
  onNovoJogo,
  onContinuar,
  temSave,
  modal,
}) {
  const btnContinuar = raizEl.querySelector("#btn-continuar");
  const btnNovoJogo = raizEl.querySelector("#btn-novo-jogo");
  const btnCreditos = raizEl.querySelector("#btn-creditos");
  const btnOpcoes = raizEl.querySelector("#btn-opcoes");
  const btnConfirmarPersonagem = raizEl.querySelector("#btn-confirmar-personagem");
  const inputNome = raizEl.querySelector("#criar-nome");
  const rangeMusica = raizEl.querySelector("#opt-volume-musica");
  const rangeSfx = raizEl.querySelector("#opt-volume-sfx");
  const checkMudo = raizEl.querySelector("#opt-mudo");
  const atributosRestantesEl = raizEl.querySelector("#atributos-restantes");

  /** @type {Record<string, number>} */
  const atributos = {
    inteligencia: 0,
    carisma: 0,
    aparencia: 0,
  };

  function mostrarPainel(nome) {
    for (const painel of raizEl.querySelectorAll("[data-painel]")) {
      painel.hidden = painel.dataset.painel !== nome;
    }
  }

  function atualizarTrilha(rangeEl) {
    if (!rangeEl) return;
    rangeEl.style.setProperty("--valor", `${rangeEl.value}%`);
  }

  function sincronizarOpcoesNaUI() {
    if (rangeMusica) {
      rangeMusica.value = String(Math.round(opcoes.dados.volumeMusica * 100));
      atualizarTrilha(rangeMusica);
    }
    if (rangeSfx) {
      rangeSfx.value = String(Math.round(opcoes.dados.volumeSfx * 100));
      atualizarTrilha(rangeSfx);
    }
    if (checkMudo) checkMudo.checked = opcoes.dados.mudo;
  }

  function pontosUsados() {
    return ATRIBUTOS.reduce((soma, chave) => soma + atributos[chave], 0);
  }

  function pontosRestantes() {
    return PONTOS_ATRIBUTOS - pontosUsados();
  }

  function resetarAtributos() {
    atributos.inteligencia = 0;
    atributos.carisma = 0;
    atributos.aparencia = 0;
    renderAtributos();
  }

  function renderAtributos() {
    const restante = pontosRestantes();
    if (atributosRestantesEl) {
      atributosRestantesEl.textContent = `${restante} pts`;
      atributosRestantesEl.classList.toggle("atributos-restantes--ok", restante === 0);
    }

    for (const linha of raizEl.querySelectorAll(".atributo-linha")) {
      const chave = linha.dataset.atributo;
      if (!chave || !(chave in atributos)) continue;
      const valorEl = linha.querySelector("[data-valor]");
      if (valorEl) valorEl.textContent = String(atributos[chave]);

      const btnMenos = linha.querySelector('.btn-atributo[data-delta="-1"]');
      const btnMais = linha.querySelector('.btn-atributo[data-delta="1"]');
      if (btnMenos instanceof HTMLButtonElement) {
        btnMenos.disabled = atributos[chave] <= ATRIBUTO_MIN;
      }
      if (btnMais instanceof HTMLButtonElement) {
        btnMais.disabled = atributos[chave] >= ATRIBUTO_MAX || restante <= 0;
      }
    }
  }

  function ajustarAtributo(chave, delta) {
    if (!(chave in atributos)) return;
    const atual = atributos[chave];
    const proximo = atual + delta;
    if (proximo < ATRIBUTO_MIN || proximo > ATRIBUTO_MAX) return;
    if (delta > 0 && pontosRestantes() <= 0) return;
    atributos[chave] = proximo;
    renderAtributos();
  }

  function lerFormularioPersonagem() {
    const genero = raizEl.querySelector('input[name="criar-genero"]:checked')?.value;
    const origem = raizEl.querySelector('input[name="criar-origem"]:checked')?.value;
    const classe = raizEl.querySelector('input[name="criar-classe"]:checked')?.value;
    return normalizarPersonagem({
      nome: inputNome?.value ?? "",
      genero,
      origem,
      classe,
      inteligencia: atributos.inteligencia,
      carisma: atributos.carisma,
      aparencia: atributos.aparencia,
    });
  }

  for (const linha of raizEl.querySelectorAll(".atributo-linha")) {
    const chave = linha.dataset.atributo;
    for (const botao of linha.querySelectorAll(".btn-atributo")) {
      botao.addEventListener("click", () => {
        const delta = Number(botao.getAttribute("data-delta"));
        if (!chave || !Number.isFinite(delta)) return;
        ajustarAtributo(chave, delta);
      });
    }
  }

  if (btnContinuar) {
    btnContinuar.hidden = !temSave;
    btnContinuar.addEventListener("click", () => onContinuar());
  }

  btnNovoJogo?.addEventListener("click", () => {
    if (inputNome) inputNome.value = "";
    resetarAtributos();
    mostrarPainel("criar");
    inputNome?.focus();
  });

  btnConfirmarPersonagem?.addEventListener("click", () => {
    void (async () => {
      if (pontosRestantes() !== 0) {
        await modal?.alerta(`Distribua todos os ${PONTOS_ATRIBUTOS} pontos de atributo.`);
        return;
      }
      const personagem = lerFormularioPersonagem();
      if (!personagem) {
        const semNome = !(inputNome?.value ?? "").trim();
        await modal?.alerta(
          semNome
            ? "Digite um nome para o personagem."
            : "Confirme gênero, origem e posição social."
        );
        if (semNome) inputNome?.focus();
        return;
      }
      onNovoJogo(personagem);
    })();
  });

  btnCreditos?.addEventListener("click", () => mostrarPainel("creditos"));
  btnOpcoes?.addEventListener("click", () => {
    sincronizarOpcoesNaUI();
    mostrarPainel("opcoes");
  });

  for (const botao of raizEl.querySelectorAll("[data-voltar-inicio]")) {
    botao.addEventListener("click", () => mostrarPainel("inicio"));
  }

  rangeMusica?.addEventListener("input", () => {
    atualizarTrilha(rangeMusica);
    opcoes.atualizar({ volumeMusica: Number(rangeMusica.value) / 100 });
  });
  rangeSfx?.addEventListener("input", () => {
    atualizarTrilha(rangeSfx);
    opcoes.atualizar({ volumeSfx: Number(rangeSfx.value) / 100 });
  });
  checkMudo?.addEventListener("change", () => {
    opcoes.atualizar({ mudo: checkMudo.checked });
  });

  mostrarPainel("inicio");
  sincronizarOpcoesNaUI();
  renderAtributos();

  return {
    mostrar() {
      raizEl.hidden = false;
      if (btnContinuar) btnContinuar.hidden = !temSave;
      mostrarPainel("inicio");
    },
    esconder() {
      raizEl.hidden = true;
    },
    atualizarSave(existe) {
      temSave = existe;
      if (btnContinuar) btnContinuar.hidden = !existe;
    },
  };
}
