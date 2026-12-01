import { MotorInterface } from "./motorInterface.js";
import { NavegadorSimples } from "./navegadorSimples.js";
import { carregarIndice, carregarCapitulo } from "./carregadorCapitulos.js";
import { GravadorArquivos } from "./gravadorArquivos.js";

const textoEl = document.getElementById("texto-cena");
const areaEscolhasEl = document.getElementById("area-escolhas");
const mensagemErroEl = document.getElementById("mensagem-erro");
const rotuloCapituloEl = document.getElementById("rotulo-capitulo");
const botaoRecomecarEl = document.getElementById("botao-recomecar");
const botaoReiniciarCapituloEl = document.getElementById("botao-reiniciar-capitulo");
const minijogoEl = document.getElementById("area-minijogo");
const caixaDialogoEl = document.querySelector(".caixa-dialogo");
const telaInicialEl = document.getElementById("tela-inicial");
const btnContinuarEl = document.getElementById("btn-continuar");
const btnNovoJogoEl = document.getElementById("btn-novo-jogo");

function mostrarErro(mensagem) {
  console.error(mensagem);
  mensagemErroEl.hidden = false;
  mensagemErroEl.textContent = mensagem;
}

function atualizarRotuloCapitulo(capitulo) {
  if (!rotuloCapituloEl) return;
  const titulo = capitulo.titulo ?? capitulo.id ?? "";
  rotuloCapituloEl.textContent = titulo ? `Capítulo: ${titulo}` : "";
}

function aoMudarCena(cena) {
  if (!caixaDialogoEl) return;
  caixaDialogoEl.hidden = cena?.tipo === "minijogo";
}

async function iniciar() {
  try {
    const indice = await carregarIndice();
    const gravador = new GravadorArquivos({ onErro: mostrarErro });

    botaoRecomecarEl?.addEventListener("click", () => {
      if (!confirm("Recomeçar do início? O progresso salvo será apagado.")) return;
      gravador.apagar();
      location.reload();
    });

    if (gravador.existe()) {
      btnContinuarEl.hidden = false;
    }

    async function entrarNoJogo(continuarSave) {
      let capituloInicial;
      let cenaInicial;

      if (continuarSave) {
        const salvo = gravador.ler();
        if (salvo?.capitulo) {
          try {
            const capSalvo = await carregarCapitulo(indice, salvo.capitulo);
            if (capSalvo.cenas.some((c) => c.id === salvo.cenaAtual)) {
              capituloInicial = capSalvo;
              cenaInicial = salvo.cenaAtual;
            }
          } catch {
            // Save antigo ou inválido: começa do início.
          }
        }
      } else {
        gravador.apagar();
      }

      capituloInicial ??= await carregarCapitulo(indice, indice.capituloInicial);

      const motor = new MotorInterface({ textoEl, areaEscolhasEl });
      const navegador = new NavegadorSimples(motor, capituloInicial, {
        onErro: mostrarErro,
        onCapitulo: atualizarRotuloCapitulo,
        onCena: aoMudarCena,
        carregarCapituloPorId: (id) => carregarCapitulo(indice, id),
        gravador,
        cenaInicial,
        minijogoEl,
      });

      botaoReiniciarCapituloEl?.addEventListener("click", () => {
        botaoReiniciarCapituloEl.blur();
        if (!confirm("Reiniciar este capítulo? Você volta para a primeira cena dele.")) return;
        navegador.reiniciarCapitulo();
      });

      telaInicialEl.hidden = true;
    }

    btnContinuarEl.addEventListener("click", () => void entrarNoJogo(true));
    btnNovoJogoEl.addEventListener("click", () => void entrarNoJogo(false));
  } catch (erro) {
    mostrarErro(erro.message ?? String(erro));
    textoEl.textContent = "Não foi possível iniciar o protótipo.";
  }
}

iniciar();
