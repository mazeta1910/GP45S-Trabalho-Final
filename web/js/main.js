import { MotorInterface } from "./motorInterface.js";
import { NavegadorSimples } from "./navegadorSimples.js";
import { carregarIndice, carregarCapitulo } from "./carregadorCapitulos.js";
import { GravadorArquivos } from "./gravadorArquivos.js";
import { OpcoesJogo } from "./opcoes.js";
import { configurarMenuPrincipal } from "./menuPrincipal.js";
import { normalizarFlags, normalizarPersonagem, resumoPersonagem } from "./personagem.js";
import { criarModal } from "./modal.js";

const textoEl = document.getElementById("texto-cena");
const areaEscolhasEl = document.getElementById("area-escolhas");
const mensagemErroEl = document.getElementById("mensagem-erro");
const rotuloCapituloEl = document.getElementById("rotulo-capitulo");
const rotuloPersonagemEl = document.getElementById("rotulo-personagem");
const botaoMenuEl = document.getElementById("botao-menu");
const botaoReiniciarCapituloEl = document.getElementById("botao-reiniciar-capitulo");
const minijogoEl = document.getElementById("area-minijogo");
const caixaDialogoEl = document.querySelector(".caixa-dialogo");
const telaInicialEl = document.getElementById("tela-inicial");
const avisoCapituloEl = document.getElementById("aviso-capitulo");
const avisoCapituloTituloEl = document.getElementById("aviso-capitulo-titulo");
const modalJogoEl = document.getElementById("modal-jogo");
const modalTituloEl = document.getElementById("modal-titulo");
const modalTextoEl = document.getElementById("modal-texto");
const modalAcoesEl = document.getElementById("modal-acoes");

/** @type {{ motor: import("./motorInterface.js").MotorInterface, navegador: import("./navegadorSimples.js").NavegadorSimples } | null} */
let jogoAtual = null;
/** @type {ReturnType<typeof configurarMenuPrincipal> | null} */
let menu = null;
/** @type {GravadorArquivos | null} */
let gravador = null;
/** @type {ReturnType<typeof setTimeout> | null} */
let avisoTimer = null;

function mostrarErro(mensagem) {
  console.error(mensagem);
  mensagemErroEl.hidden = false;
  mensagemErroEl.textContent = mensagem;
}

function atualizarRotuloCapitulo(capitulo) {
  if (!rotuloCapituloEl) return;
  const titulo = capitulo?.titulo ?? capitulo?.id ?? "";
  rotuloCapituloEl.textContent = titulo ? `Capítulo: ${titulo}` : "";
}

function atualizarRotuloPersonagem(personagem) {
  if (!rotuloPersonagemEl) return;
  if (!personagem) {
    rotuloPersonagemEl.hidden = true;
    rotuloPersonagemEl.textContent = "";
    return;
  }
  rotuloPersonagemEl.hidden = false;
  rotuloPersonagemEl.textContent = resumoPersonagem(personagem);
}

function aoMudarCena(cena) {
  if (!caixaDialogoEl) return;
  caixaDialogoEl.hidden = cena?.tipo === "minijogo";
}

/**
 * @param {any} capitulo
 * @param {{ aviso?: boolean }} [meta]
 */
function aoMudarCapitulo(capitulo, meta = {}) {
  atualizarRotuloCapitulo(capitulo);
  if (meta.aviso === false) return Promise.resolve();
  return exibirAvisoCapitulo(capitulo);
}

/**
 * @param {{ titulo?: string, id?: string }} capitulo
 * @returns {Promise<void>}
 */
function exibirAvisoCapitulo(capitulo) {
  if (!avisoCapituloEl || !avisoCapituloTituloEl) return Promise.resolve();

  if (avisoTimer) {
    clearTimeout(avisoTimer);
    avisoTimer = null;
  }

  const titulo = capitulo?.titulo ?? capitulo?.id ?? "Sem título";
  avisoCapituloTituloEl.textContent = titulo;
  avisoCapituloEl.classList.remove("aviso-capitulo--sair");
  avisoCapituloEl.hidden = false;
  if (caixaDialogoEl) caixaDialogoEl.hidden = true;
  if (minijogoEl) minijogoEl.hidden = true;

  return new Promise((resolve) => {
    avisoTimer = setTimeout(() => {
      avisoCapituloEl.classList.add("aviso-capitulo--sair");
      avisoTimer = setTimeout(() => {
        avisoCapituloEl.hidden = true;
        avisoCapituloEl.classList.remove("aviso-capitulo--sair");
        avisoTimer = null;
        resolve();
      }, 520);
    }, 1700);
  });
}

function voltarAoMenu() {
  if (avisoTimer) {
    clearTimeout(avisoTimer);
    avisoTimer = null;
  }
  if (avisoCapituloEl) {
    avisoCapituloEl.hidden = true;
    avisoCapituloEl.classList.remove("aviso-capitulo--sair");
  }
  jogoAtual?.navegador?._encerrarMinijogo?.();
  jogoAtual?.motor?.limpar();
  jogoAtual = null;
  atualizarRotuloCapitulo({});
  atualizarRotuloPersonagem(null);
  if (caixaDialogoEl) caixaDialogoEl.hidden = true;
  menu?.atualizarSave(Boolean(gravador?.existe()));
  menu?.mostrar();
}

async function iniciar() {
  try {
    const indice = await carregarIndice();
    gravador = new GravadorArquivos({ onErro: mostrarErro });
    const opcoes = new OpcoesJogo();
    window.gdpOpcoes = opcoes;

    const modal = criarModal({
      raizEl: modalJogoEl,
      tituloEl: modalTituloEl,
      textoEl: modalTextoEl,
      acoesEl: modalAcoesEl,
    });

    botaoMenuEl?.addEventListener("click", () => {
      void (async () => {
        botaoMenuEl.blur();
        const ok = await modal.confirmar("Deseja mesmo voltar ao menu principal?");
        if (!ok) return;
        voltarAoMenu();
      })();
    });

    botaoReiniciarCapituloEl?.addEventListener("click", () => {
      void (async () => {
        botaoReiniciarCapituloEl.blur();
        if (!jogoAtual?.navegador) return;
        const ok = await modal.confirmar("Reiniciar este capítulo? Você volta para a primeira cena dele.");
        if (!ok) return;
        jogoAtual.navegador.reiniciarCapitulo();
      })();
    });

    async function entrarNoJogo({ continuarSave, personagemNovo = null }) {
      let capituloInicial;
      let cenaInicial;
      let personagem = personagemNovo;
      let flags = {};
      let avisoCapitulo = true;

      if (continuarSave) {
        const salvo = gravador.ler();
        personagem = normalizarPersonagem(salvo?.personagem) ?? personagem;
        flags = normalizarFlags(salvo?.flags);
        if (salvo?.capitulo) {
          try {
            const capSalvo = await carregarCapitulo(indice, salvo.capitulo);
            if (capSalvo.cenas.some((c) => c.id === salvo.cenaAtual)) {
              capituloInicial = capSalvo;
              cenaInicial = salvo.cenaAtual;
              avisoCapitulo = salvo.cenaAtual === capSalvo.cenaInicial;
            }
          } catch {
            // Save antigo ou inválido: começa do início.
          }
        }
      } else {
        gravador.apagar();
        flags = {};
      }

      if (!personagem) {
        await modal.alerta("Não há personagem válido. Crie um novo jogo.");
        return;
      }

      capituloInicial ??= await carregarCapitulo(indice, indice.capituloInicial);

      const motor = new MotorInterface({ textoEl, areaEscolhasEl });
      const navegador = new NavegadorSimples(motor, capituloInicial, {
        onErro: mostrarErro,
        onCapitulo: aoMudarCapitulo,
        onCena: aoMudarCena,
        carregarCapituloPorId: (id) => carregarCapitulo(indice, id),
        gravador,
        cenaInicial,
        minijogoEl,
        personagem,
        flags,
        avisoCapitulo,
        onVoltarMenu: voltarAoMenu,
      });

      jogoAtual = { motor, navegador };
      atualizarRotuloPersonagem(personagem);
      menu.esconder();
    }

    menu = configurarMenuPrincipal({
      raizEl: telaInicialEl,
      opcoes,
      temSave: gravador.existe(),
      modal,
      onNovoJogo: (personagem) => void entrarNoJogo({ continuarSave: false, personagemNovo: personagem }),
      onContinuar: () => void entrarNoJogo({ continuarSave: true }),
    });
  } catch (erro) {
    mostrarErro(erro.message ?? String(erro));
    textoEl.textContent = "Não foi possível iniciar o protótipo.";
  }
}

iniciar();
