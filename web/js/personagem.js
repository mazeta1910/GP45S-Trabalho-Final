/**
 * Criação de personagem, atributos, flags e resolução de variantes de cena.
 */

export const ATRIBUTOS = ["inteligencia", "carisma", "aparencia"];
export const PONTOS_ATRIBUTOS = 6;
export const ATRIBUTO_MIN = 0;
export const ATRIBUTO_MAX = 4;

/**
 * @typedef {{
 *   nome: string,
 *   genero: 'masculino' | 'feminino',
 *   origem: 'local' | 'estrangeiro',
 *   classe: 'plebeu' | 'nobre',
 *   inteligencia: number,
 *   carisma: number,
 *   aparencia: number
 * }} Personagem
 */

/**
 * @param {number} valor
 * @returns {number}
 */
function limitarAtributo(valor) {
  const n = Number(valor);
  if (!Number.isFinite(n)) return ATRIBUTO_MIN;
  return Math.min(ATRIBUTO_MAX, Math.max(ATRIBUTO_MIN, Math.round(n)));
}

/**
 * @param {Partial<Personagem>} bruto
 * @returns {Personagem | null}
 */
export function normalizarPersonagem(bruto) {
  if (!bruto || typeof bruto !== "object") return null;
  const nome = String(bruto.nome ?? "").trim();
  const genero = bruto.genero === "feminino" ? "feminino" : bruto.genero === "masculino" ? "masculino" : null;
  const origem = bruto.origem === "estrangeiro" ? "estrangeiro" : bruto.origem === "local" ? "local" : null;
  const classe = bruto.classe === "nobre" ? "nobre" : bruto.classe === "plebeu" ? "plebeu" : null;
  if (!nome || !genero || !origem || !classe) return null;

  const temAttrs = ATRIBUTOS.some((chave) => bruto[chave] != null);
  const padrao = temAttrs ? 0 : 2;
  const inteligencia = limitarAtributo(bruto.inteligencia ?? padrao);
  const carisma = limitarAtributo(bruto.carisma ?? padrao);
  const aparencia = limitarAtributo(bruto.aparencia ?? padrao);
  const soma = inteligencia + carisma + aparencia;
  if (soma !== PONTOS_ATRIBUTOS) return null;

  return { nome, genero, origem, classe, inteligencia, carisma, aparencia };
}

/**
 * Tempo de memorização do puzzle conforme inteligência.
 * 0 → 1.6s · 1 → 2.2s · 2 → 3.0s · 3 → 4.0s · 4 → 5.2s
 * @param {Personagem | null | undefined} personagem
 */
export function tempoMemoriaPuzzle(personagem) {
  const tabela = { 0: 1600, 1: 2200, 2: 3000, 3: 4000, 4: 5200 };
  const int = limitarAtributo(personagem?.inteligencia ?? 0);
  return tabela[int] ?? 1600;
}

/**
 * @param {unknown} bruto
 * @returns {Record<string, string | boolean | number>}
 */
export function normalizarFlags(bruto) {
  if (!bruto || typeof bruto !== "object" || Array.isArray(bruto)) return {};
  /** @type {Record<string, string | boolean | number>} */
  const limpo = {};
  for (const [chave, valor] of Object.entries(bruto)) {
    if (typeof valor === "string" || typeof valor === "boolean" || typeof valor === "number") {
      limpo[chave] = valor;
    }
  }
  return limpo;
}

/**
 * @param {Personagem | null | undefined} personagem
 * @param {Record<string, string | boolean | number> | null | undefined} flags
 */
export function montarContexto(personagem, flags = {}) {
  return { ...(flags ?? {}), ...(personagem ?? {}) };
}

/**
 * Suporta igualdade e sufixos Min/Max (ex.: carismaMin: 3).
 * @param {Record<string, unknown> | undefined} se
 * @param {Record<string, unknown> | null | undefined} contexto
 */
export function combinaCondicao(se, contexto) {
  if (!se || typeof se !== "object") return true;
  if (!contexto) return false;
  return Object.entries(se).every(([chave, valor]) => {
    if (chave.endsWith("Min")) {
      const base = chave.slice(0, -3);
      return Number(contexto[base]) >= Number(valor);
    }
    if (chave.endsWith("Max")) {
      const base = chave.slice(0, -3);
      return Number(contexto[base]) <= Number(valor);
    }
    return contexto[chave] === valor;
  });
}

/**
 * @param {any} cena
 * @param {Personagem | null | undefined} personagem
 * @param {Record<string, string | boolean | number> | null | undefined} flags
 */
export function resolverTextoCena(cena, personagem, flags = {}) {
  const contexto = montarContexto(personagem, flags);
  const variantes = Array.isArray(cena?.textos) ? cena.textos : [];
  for (const variante of variantes) {
    if (combinaCondicao(variante?.se, contexto) && typeof variante.texto === "string") {
      return variante.texto;
    }
  }
  return typeof cena?.texto === "string" ? cena.texto : "";
}

/**
 * @param {any} cena
 * @param {Personagem | null | undefined} personagem
 * @param {Record<string, string | boolean | number> | null | undefined} flags
 */
export function resolverEscolhasCena(cena, personagem, flags = {}) {
  const contexto = montarContexto(personagem, flags);
  const escolhas = Array.isArray(cena?.escolhas) ? cena.escolhas : [];
  return escolhas.filter((escolha) => combinaCondicao(escolha?.se, contexto));
}

/**
 * @param {any} capitulo
 * @param {Personagem | null | undefined} personagem
 * @param {Record<string, string | boolean | number> | null | undefined} flags
 */
export function resolverCenaEntrada(capitulo, personagem, flags = {}) {
  const contexto = montarContexto(personagem, flags);
  const entradas = Array.isArray(capitulo?.entradas) ? capitulo.entradas : [];
  for (const entrada of entradas) {
    if (combinaCondicao(entrada?.se, contexto) && typeof entrada.cena === "string") {
      return entrada.cena;
    }
  }
  return capitulo?.cenaInicial;
}

/**
 * @param {Personagem} personagem
 */
export function resumoPersonagem(personagem) {
  const genero = personagem.genero === "feminino" ? "Mulher" : "Homem";
  const origem = personagem.genero === "masculino"
    ? (personagem.origem === "estrangeiro" ? "estrangeiro" : "local")
    : (personagem.origem === "estrangeiro" ? "estrangeira" : "local");
  const classe = personagem.genero === "masculino"
    ? (personagem.classe === "nobre" ? "nobre" : "plebeu")
    : (personagem.classe === "nobre" ? "nobre" : "plebeia");
  return `${personagem.nome} · ${genero}, ${origem}, ${classe} · INT ${personagem.inteligencia} · CAR ${personagem.carisma} · APA ${personagem.aparencia}`;
}
