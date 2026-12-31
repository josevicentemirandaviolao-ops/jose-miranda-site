"use client";

// Aviso de cookies. O Tag Manager (e com ele GA4, Meta e Clarity) só é carregado
// depois do "OK". Os sinais que já estão no dataLayer são aproveitados.

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

const TAG_MANAGER = "GTM-WKV49RXD";
const CHAVE = "cookies-escolha";
const MUDOU = "cookies-mudou";

type Escolha = "aceito" | "recusado";
type Estado = Escolha | "nenhuma" | "servidor";

// Usadas quando o navegador não deixa gravar (a escolha vale só nesta visita).
let naMemoria: Escolha | null = null;
let reaberto = false;

function lerEscolha(): Estado {
  if (naMemoria) return naMemoria;
  try {
    const salva = window.localStorage.getItem(CHAVE);
    if (salva === "aceito" || salva === "recusado") return salva;
  } catch {}
  return "nenhuma";
}

function assinar(avisar: () => void) {
  window.addEventListener(MUDOU, avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(MUDOU, avisar);
    window.removeEventListener("storage", avisar);
  };
}

function carregarTagManager() {
  if (document.getElementById("tag-manager")) return;
  window.dataLayer = window.dataLayer || [];
  // No começo da fila: as etiquetas base ligam antes dos sinais que já esperavam.
  window.dataLayer.unshift({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.id = "tag-manager";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${TAG_MANAGER}`;
  document.head.appendChild(script);
}

// Apaga os cookies de medição gravados no endereço deste site.
function apagarCookies() {
  const partes = window.location.hostname.split(".");
  const dominios = ["", ...partes.map((_, i) => `; domain=.${partes.slice(i).join(".")}`)];
  for (const cookie of document.cookie.split(";")) {
    const nome = cookie.split("=")[0].trim();
    if (!/^(_ga|_gid|_gcl|_fbp|_fbc|_clck|_clsk)/.test(nome)) continue;
    for (const dominio of dominios) {
      document.cookie = `${nome}=; Max-Age=0; path=/${dominio}`;
    }
  }
}

function escolher(escolha: Escolha) {
  // Contagem anônima, só da primeira escolha (mudar depois não conta de novo).
  if (lerEscolha() === "nenhuma") {
    navigator.sendBeacon?.("/api/escolha", escolha === "aceito" ? "ok" : "nao");
  }
  naMemoria = escolha;
  reaberto = false;
  try {
    window.localStorage.setItem(CHAVE, escolha);
  } catch {}
  if (escolha === "recusado") {
    apagarCookies();
    // O que já carregou só para de medir recarregando a página.
    if (document.getElementById("tag-manager")) return window.location.reload();
  }
  window.dispatchEvent(new Event(MUDOU));
}

export function BotaoPreferenciasCookies({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        reaberto = true;
        window.dispatchEvent(new Event(MUDOU));
      }}
    >
      Preferências de cookies
    </button>
  );
}

export function AvisoCookies() {
  const caminho = usePathname();
  const escolha = useSyncExternalStore(assinar, lerEscolha, (): Estado => "servidor");
  const aberto = useSyncExternalStore(assinar, () => reaberto, () => false);

  // A medição é da página de vendas e das ofertas que vêm depois da compra.
  const medir = ["/", "/oferta-frases", "/oferta-dicionario", "/oferta-arpejos"].includes(caminho.replace(/(.)\/$/, "$1"));

  useEffect(() => {
    if (medir && escolha === "aceito") carregarTagManager();
  }, [medir, escolha]);

  // Nas ofertas o aviso não aparece, porque no celular cobria o botão do vídeo:
  // lá só é medido quem já tocou em "OK" na página de vendas.
  const naPagina = caminho === "/" || caminho.startsWith("/privacidade");
  if (!naPagina || escolha === "servidor" || (escolha !== "nenhuma" && !aberto)) return null;

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-2xl border border-[#2a2a2a] bg-[#161616f2] p-4 shadow-2xl sm:flex sm:items-center sm:gap-4"
    >
      <p className="text-[13px] leading-relaxed text-[#b8b0a0]">
        Usamos cookies para medir as visitas e os anúncios.{" "}
        <a href="/privacidade" className="text-[#d4a853] underline">
          Saiba mais
        </a>
        {aberto && escolha !== "nenhuma" && (
          <> · Sua escolha atual: {escolha === "aceito" ? "permitido" : "não permitido"}.</>
        )}
      </p>
      <div className="mt-3 flex flex-col items-center sm:mt-0 sm:shrink-0">
        <button
          type="button"
          className="w-full sm:w-44 rounded-xl bg-[#d4a853] px-6 py-3.5 text-lg font-bold text-[#1a1200] hover:bg-[#e3bb6a] transition-colors cursor-pointer"
          onClick={() => escolher("aceito")}
        >
          OK
        </button>
        <button
          type="button"
          className="mt-1 px-3 py-2 text-xs text-[#9a9488] underline underline-offset-2 cursor-pointer"
          onClick={() => escolher("recusado")}
        >
          Não permito
        </button>
      </div>
    </div>
  );
}
