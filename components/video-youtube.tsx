"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { acompanharVideo, NomeVideo } from "@/lib/rastreamento";

// Mostra só a capa; o player do YouTube carrega no toque.
export function VideoYoutube({ id, titulo, video, capa }: { id: string; titulo: string; video: NomeVideo; capa?: string }) {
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
      <span className={capa ? "absolute left-[25%] top-[87%] -translate-x-1/2 -translate-y-1/2" : "absolute inset-0 flex items-center justify-center"}>
        <span className="flex h-12 w-[68px] items-center justify-center rounded-xl bg-black/70 group-hover:bg-[#ff0000] transition-colors">
          <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
