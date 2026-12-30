"use client";

// Vídeo da oferta: começa sozinho sem som (o navegador não deixa começar com som).
// Um toque liga o som e volta o vídeo ao começo.

import { useRef, useState } from "react";

export function VideoOferta({ id, titulo }: { id: string; titulo: string }) {
  const quadro = useRef<HTMLIFrameElement>(null);
  const [comSom, setComSom] = useState(false);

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
