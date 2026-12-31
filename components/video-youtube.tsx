"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { acompanharVideo, NomeVideo } from "@/lib/rastreamento";

// Mostra só a capa; o player do YouTube carrega no toque.
export function VideoYoutube({ id, titulo, video, capa, chamada }: { id: string; titulo: string; video: NomeVideo; capa?: string; chamada?: string }) {
  const [tocar, setTocar] = useState(false);
  const iframe = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (tocar && iframe.current) return acompanharVideo(iframe.current, video);
  }, [tocar, video]);

  if (tocar) {
    return (
      <iframe
        ref={iframe}
        src={`https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1&enablejsapi=1`}
        title={titulo}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setTocar(true)}
      aria-label={`Tocar: ${titulo}`}
      className="group relative block w-full h-full cursor-pointer"
    >
      <Image src={capa ?? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`} alt="" fill className="object-cover" />
      {capa || chamada ? <Pilula texto={chamada ?? "Assista aos depoimentos"} maior={!!chamada} /> : (
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-[68px] items-center justify-center rounded-xl bg-black/70 group-hover:bg-[#ff0000] transition-colors">
            <Triangulo className="w-6 h-6" />
          </span>
        </span>
      )}
    </button>
  );
}

function Triangulo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`text-white ${className}`} aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

// O play fica embaixo, sem cobrir rosto nem título, e diz o que é.
function Pilula({ texto, maior }: { texto: string; maior: boolean }) {
  return (
    <span className={`absolute ${maior ? "right-2.5 bottom-2.5 md:right-6 md:bottom-5" : "left-1/2 top-[89%] -translate-x-1/2 -translate-y-1/2"}`}>
      <span className={`chama-play flex items-center gap-2 whitespace-nowrap rounded-full bg-[#ff0000] font-bold text-white ${maior ? "px-3.5 py-2.5 text-xs min-[380px]:text-[13px] md:px-7 md:py-3.5 md:text-lg" : "px-4 py-2 md:px-6 md:py-3 text-xs md:text-base"}`}>
        <Triangulo className="w-4 h-4 md:w-5 md:h-5" /> {texto}
      </span>
    </span>
  );
}
