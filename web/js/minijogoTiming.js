/**
 * GDP-19 / GDP-20 — Mini-jogo de timing ("passar despercebido").
 * O jogador pressiona Espaço / clica quando o marcador está na zona segura.
 */

/**
 * @param {{
 *   raizEl: HTMLElement,
 *   instrucao?: string,
 *   tentativasRestantes?: number,
 *   onResultado: (sucesso: boolean) => void
 * }} opcoes
 * @returns {{ encerrar: () => void }}
 */
export function iniciarMinijogoTiming({
  raizEl,
  instrucao,
  tentativasRestantes,
  onResultado,
}) {
  raizEl.hidden = false;
  raizEl.replaceChildren();
  raizEl.classList.add("minijogo-ativo");

  const painel = document.createElement("div");
  painel.className = "minijogo-painel";

  const titulo = document.createElement("p");
  titulo.className = "minijogo-titulo";
  titulo.textContent = "Mini-jogo: passar despercebido";

  const texto = document.createElement("p");
  texto.className = "minijogo-instrucao";
  texto.textContent =
    instrucao ??
    "Quando o marcador estiver na zona clara, pressione Espaço ou clique em Agir.";

  if (typeof tentativasRestantes === "number") {
    const aviso = document.createElement("p");
    aviso.className = "minijogo-tentativas";
    aviso.textContent =
      tentativasRestantes <= 1
        ? "Última tentativa — falhar agora é game over."
        : `Tentativas restantes após esta: ${tentativasRestantes - 1}`;
    painel.append(titulo, texto, aviso);
  } else {
    painel.append(titulo, texto);
  }

  const trilha = document.createElement("div");
  trilha.className = "minijogo-trilha";
  trilha.setAttribute("role", "presentation");

  const zona = document.createElement("div");
  zona.className = "minijogo-zona";

  const marcador = document.createElement("div");
  marcador.className = "minijogo-marcador";

  trilha.append(zona, marcador);

  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "botao-escolha minijogo-agir";
  botao.textContent = "Agir";

  painel.append(trilha, botao);
  raizEl.appendChild(painel);

  let pos = 0;
  let direcao = 1;
  let vivo = true;
  let ultimo = performance.now();

  const zonaInicio = 0.36;
  const zonaFim = 0.64;

  function frame(agora) {
    if (!vivo) return;
    const dt = Math.min(0.05, (agora - ultimo) / 1000);
    ultimo = agora;
    pos += direcao * dt * 0.85;
    if (pos >= 1) {
      pos = 1;
      direcao = -1;
    } else if (pos <= 0) {
      pos = 0;
      direcao = 1;
    }
    marcador.style.left = `${pos * 100}%`;
    requestAnimationFrame(frame);
  }

  function tentar() {
    if (!vivo) return;
    const sucesso = pos >= zonaInicio && pos <= zonaFim;
    encerrar();
    onResultado(sucesso);
  }

  function onKey(evento) {
    if (evento.code === "Space" || evento.key === " ") {
      evento.preventDefault();
      tentar();
    }
  }

  function encerrar() {
    if (!vivo) return;
    vivo = false;
    window.removeEventListener("keydown", onKey);
    botao.removeEventListener("click", tentar);
    raizEl.hidden = true;
    raizEl.classList.remove("minijogo-ativo");
    raizEl.replaceChildren();
  }

  botao.addEventListener("click", tentar);
  window.addEventListener("keydown", onKey);
  requestAnimationFrame(frame);

  return { encerrar };
}
