// Sinais da página de vendas. Só empurra eventos para window.dataLayer:
// quem repassa para GA4, Meta e afins é o Tag Manager (instalado à parte).
// Nomes e detalhes: EMPRESA/Site e Paginas de Venda/RASTREAMENTO_pagina_arpejos.md

export type PosicaoCompra = "topo" | "solucao" | "conteudo" | "preco" | "final";
export type PosicaoWhatsapp = "faq" | "rodape";
export type NomeVideo = "vendas" | "depoimento" | "oferta_frases" | "oferta_dicionario" | "oferta_arpejos";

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
  // Caixas de compra das páginas de oferta.
  "comprar", "presente",
];

const MARCOS_ROLAGEM = [25, 50, 75, 90, 100];

export function observarPagina() {
  const esperas = new Map<Element, number>();

  // Tempo em cada parte: conta a que está no meio da tela, só com a aba à vista.
  const tempos = new Map<string, number>();
  const tempoEnviado = new Map<string, number>();
  let atual: string | null = null;
  let desde: number | null = null;

  function fecharTempo() {
    if (atual && desde !== null) tempos.set(atual, (tempos.get(atual) ?? 0) + performance.now() - desde);
    desde = null;
  }
  function abrirTempo() {
    desde = document.hidden ? null : performance.now();
  }
  // Cada envio leva só os segundos novos: nos relatórios, basta somar.
  function enviarTempos() {
    fecharTempo();
    tempos.forEach((ms, secao) => {
      const segundos = Math.round(ms / 1000);
      const novos = segundos - (tempoEnviado.get(secao) ?? 0);
      if (novos < 1) return;
      tempoEnviado.set(secao, segundos);
      enviar("secao_tempo", { secao, segundos_na_secao: novos });
    });
  }
  function aoMudarVisibilidade() {
    if (document.hidden) enviarTempos();
    else abrirTempo();
  }
  document.addEventListener("visibilitychange", aoMudarVisibilidade);
  window.addEventListener("pagehide", enviarTempos);

  // Botões das ofertas que descem até a caixa de compra. O aceitar e o recusar
  // ficam dentro da caixa da Hotmart e não dá para medir daqui.
  function medirClique(evento: MouseEvent) {
    const links = Array.from(document.querySelectorAll('a[href="#comprar"], a[href="#presente"]'));
    const ordem = links.findIndex((link) => link.contains(evento.target as Node));
    if (ordem >= 0) enviar("clique_oferta", { ordem: ordem + 1 });
  }
  document.addEventListener("click", medirClique);

  // A margem reduz a área observada a uma linha no meio da tela.
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const { target, isIntersecting } of entradas) {
        window.clearTimeout(esperas.get(target));
        if (!isIntersecting) {
          if (atual === target.id) {
            fecharTempo();
            atual = null;
          }
          continue;
        }
        fecharTempo();
        atual = target.id;
        abrirTempo();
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
    document.removeEventListener("visibilitychange", aoMudarVisibilidade);
    window.removeEventListener("pagehide", enviarTempos);
    document.removeEventListener("click", medirClique);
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
const MARCOS_SEGUNDOS = [5, 15, 30, 45, 60, 90, 120, 180, 240, 300, 420, 600, 900, 1200, 1800];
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

  // Segundos realmente tocados (pular para a frente não conta) e ponto em que parou.
  let segundos = 0;
  let ultimaBatida: number | null = null;
  let posicao = 0;
  let duracao = 0;
  let jaResumido = 0;

  function resumir() {
    const total = Math.round(segundos);
    const novos = total - jaResumido; // só o que ainda não foi enviado
    if (novos < 1) return;
    jaResumido = total;
    enviar("video_resumo", {
      video,
      segundos_assistidos: novos,
      parou_em: Math.round(posicao),
      duracao: Math.round(duracao),
    });
  }
  function aoMudarVisibilidade() {
    if (document.hidden) resumir();
  }
  document.addEventListener("visibilitychange", aoMudarVisibilidade);
  window.addEventListener("pagehide", resumir);

  carregarApiDoYoutube().then(() => {
    if (parado || !window.YT) return;
    const player = new window.YT.Player(iframe);
    relogio = window.setInterval(() => {
      if (player.getPlayerState?.() !== TOCANDO) {
        ultimaBatida = null;
        return;
      }
      const agora = performance.now();
      if (ultimaBatida !== null) segundos += Math.min(agora - ultimaBatida, 2000) / 1000;
      ultimaBatida = agora;
      posicao = player.getCurrentTime();
      duracao = player.getDuration();
      enviarUmaVez(`inicio:${video}`, "video_inicio", { video });
      for (const marco of MARCOS_SEGUNDOS) {
        if (segundos >= marco) {
          enviarUmaVez(`tempo:${video}:${marco}`, "video_tempo", { video, segundos: marco });
        }
      }
      if (!duracao) return;
      const assistido = (posicao / duracao) * 100;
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
    document.removeEventListener("visibilitychange", aoMudarVisibilidade);
    window.removeEventListener("pagehide", resumir);
    resumir();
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
