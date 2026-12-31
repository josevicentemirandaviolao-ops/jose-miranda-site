"use client";

// Vídeo da oferta: começa sozinho sem som (o navegador não deixa começar com som).
// Um toque liga o som e volta o vídeo ao começo.

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { acompanharVideo, observarPagina } from "@/lib/rastreamento";

export function VideoOferta({ id, titulo }: { id: string; titulo: string }) {
  const quadro = useRef<HTMLIFrameElement>(null);
  const [comSom, setComSom] = useState(false);
  const caminho = usePathname();
  const nome = caminho.includes("dicionario") ? "oferta_dicionario" : caminho.includes("arpejos") ? "oferta_arpejos" : "oferta_frases";

  // Medição das duas páginas de oferta: este vídeo é o que elas têm em comum.
  useEffect(() => observarPagina(), []);

  // O vídeo só conta depois do toque: antes disso ele toca sozinho, sem som.
  useEffect(() => {
    if (comSom && quadro.current) return acompanharVideo(quadro.current, nome);
  }, [comSom, nome]);

  const comando = (func: string, args: unknown[] = []) =>
    quadro.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "*");

  const ouvir = () => {
    comando("unMute");
    comando("setVolume", [100]);
    comando("seekTo", [0, true]);
    comando("playVideo");
    setComSom(true);
  };

  return (
    <div className="relative w-full h-full">
      <iframe
        ref={quadro}
        src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&playsinline=1&rel=0&enablejsapi=1`}
        title={titulo}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
      />
      {!comSom && (
        <button type="button" onClick={ouvir} className="absolute inset-0 flex items-end justify-center pb-[5%] cursor-pointer">
          <span className="chama-play whitespace-nowrap rounded-full bg-[#ff0000] px-3 py-2.5 text-[11px] min-[400px]:text-xs md:px-5 md:py-3 md:text-base font-black text-white">
            🔊 TOQUE PARA OUVIR
          </span>
        </button>
      )}
    </div>
  );
}
