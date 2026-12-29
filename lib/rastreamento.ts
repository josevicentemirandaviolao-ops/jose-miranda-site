// Sinais da página de vendas. Só empurra eventos para window.dataLayer:
// quem repassa para GA4, Meta e afins é o Tag Manager (instalado à parte).
// Nomes e detalhes: EMPRESA/Site e Paginas de Venda/RASTREAMENTO_pagina_arpejos.md

export type PosicaoCompra = "topo" | "solucao" | "conteudo" | "preco" | "final";
export type PosicaoWhatsapp = "faq" | "rodape";
export type NomeVideo = "vendas" | "depoimento";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function enviar(event: string, detalhes: Record<string, string | number>) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...detalhes });
}

// O que já saiu nesta visita (vale até a página ser recarregada).
const jaEnviados = new Set<string>();

function enviarUmaVez(chave: string, event: string, detalhes: Record<string, string | number>) {
  if (jaEnviados.has(chave)) return;
  jaEnviados.add(chave);
  enviar(event, detalhes);
}

/* ── Seções e rolagem ─────────────────────────────────────── */

const SECOES = [
  "hero", "vsl", "dor", "solucao", "para_quem", "pergunta", "o_que_recebe", "resultados",
  "bonus", "preco", "depoimentos", "bio", "garantia", "faq", "final",
];

const MARCOS_ROLAGEM = [25, 50, 75, 90, 100];

export function observarPagina() {
  const esperas = new Map<Element, number>();

  // A margem reduz a área observada a uma linha no meio da tela.
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const { target, isIntersecting } of entradas) {
        window.clearTimeout(esperas.get(target));
        if (!isIntersecting) continue;
        esperas.set(
          target,
          window.setTimeout(() => {
            enviarUmaVez(`secao:${target.id}`, "secao_vista", {
              secao: target.id,
              ordem: SECOES.indexOf(target.id) + 1,
            });
          }, 1000),
        );
      }
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );

  for (const id of SECOES) {
    const secao = document.getElementById(id);
    if (secao) observador.observe(secao);
  }

  function medirRolagem() {
    const visto = window.scrollY + window.innerHeight;
    const total = document.documentElement.scrollHeight;
    for (const marco of MARCOS_ROLAGEM) {
      // 2px de folga: no celular o fim da página pode parar uma fração antes.
      if (visto + 2 >= (total * marco) / 100) {
        enviarUmaVez(`rolagem:${marco}`, "rolagem", { porcentagem: marco });
      }
    }
  }
  window.addEventListener("scroll", medirRolagem, { passive: true });

  return () => {
    observador.disconnect();
    esperas.forEach((espera) => window.clearTimeout(espera));
    window.removeEventListener("scroll", medirRolagem);
  };
}

/* ── Vídeos do YouTube ────────────────────────────────────── */

type Player = {
  getPlayerState?: () => number;
  getCurrentTime: () => number;
  getDuration: () => number;
};

declare global {
  interface Window {
    YT?: { Player: new (alvo: HTMLIFrameElement) => Player };
    onYouTubeIframeAPIReady?: () => void;
  }
}

const MARCOS_VIDEO = [10, 25, 50, 75, 95];
const TOCANDO = 1;

let apiDoYoutube: Promise<void> | null = null;

// A API do player só é baixada depois do primeiro toque num vídeo.
function carregarApiDoYoutube() {
  apiDoYoutube ??= new Promise<void>((pronta) => {
    if (window.YT?.Player) return pronta();
    window.onYouTubeIframeAPIReady = () => pronta();
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(script);
  });
  return apiDoYoutube;
}

/** Acompanha um iframe do YouTube (com enablejsapi=1). Devolve a função que para. */
export function acompanharVideo(iframe: HTMLIFrameElement, video: NomeVideo) {
  let relogio: number | undefined;
  let parado = false;

  carregarApiDoYoutube().then(() => {
    if (parado || !window.YT) return;
    const player = new window.YT.Player(iframe);
    relogio = window.setInterval(() => {
      if (player.getPlayerState?.() !== TOCANDO) return;
      enviarUmaVez(`inicio:${video}`, "video_inicio", { video });
      const duracao = player.getDuration();
      if (!duracao) return;
      const assistido = (player.getCurrentTime() / duracao) * 100;
      for (const marco of MARCOS_VIDEO) {
        if (assistido >= marco) {
          enviarUmaVez(`progresso:${video}:${marco}`, "video_progresso", { video, porcentagem: marco });
        }
      }
    }, 500);
  });

  return () => {
    parado = true;
    window.clearInterval(relogio);
  };
}

/* ── Link da Hotmart ──────────────────────────────────────── */

// Só letras, números e hífen: a Hotmart não aceita underline no sck.
function limpar(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const ORIGENS_META = ["facebook", "fb", "instagram", "ig", "meta"];

/** Repassa UTM, fbclid e gclid e acrescenta sck = origem|criativo|botão (até 30 caracteres). */
export function linkHotmart(base: string, busca: string, posicao: PosicaoCompra) {
  const entrada = new URLSearchParams(busca);
  const link = new URL(base);
  entrada.forEach((valor, nome) => {
    if (nome.startsWith("utm_") || nome === "fbclid" || nome === "gclid") {
      link.searchParams.set(nome, valor);
    }
  });

  const fonte = limpar(entrada.get("utm_source") ?? "");
  let origem = ORIGENS_META.includes(fonte) ? "meta" : fonte;
  if (!origem) origem = entrada.has("fbclid") ? "meta" : entrada.has("gclid") ? "google" : "direto";
  origem = origem.slice(0, 8).replace(/-+$/, "");

  const sobra = 30 - origem.length - posicao.length - 2;
  const criativo = (limpar(entrada.get("utm_content") ?? "") || "sem").slice(0, sobra).replace(/-+$/, "");
  link.searchParams.set("sck", `${origem}|${criativo}|${posicao}`);
  return link.toString();
}
