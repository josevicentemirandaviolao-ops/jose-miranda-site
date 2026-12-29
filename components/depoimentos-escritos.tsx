"use client";

import { useState } from "react";
import depoimentos from "@/lib/depoimentos.json";
import { enviar } from "@/lib/rastreamento";

const ROSTOS = ["A03", "A05", "A02", "A06", "B16"];

// Comentários reais do YouTube, com o texto como a pessoa escreveu.
// A lista e as fotos só são montadas depois que o bloco é aberto.
export function DepoimentosEscritos() {
  const [aberto, setAberto] = useState(false);

  return (
    <details
      onToggle={(e) => {
        const abriu = e.currentTarget.open;
        setAberto(abriu);
        if (abriu) enviar("depoimentos_abertos", { quantidade: depoimentos.length });
      }}
      className="group mt-6"
    >
      <summary className="max-w-2xl mx-auto block text-center p-6 rounded-3xl border border-[#d4a85350] bg-gradient-to-b from-[#241a04] to-[#141008] list-none [&::-webkit-details-marker]:hidden select-none cursor-pointer shadow-[0_0_50px_rgba(212,168,83,0.12)]">
        <span className="flex justify-center -space-x-3 mb-4">
          {ROSTOS.map((foto) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={foto} src={`/images/depoimentos/${foto}.webp`} alt="" width={52} height={52} loading="lazy" className="w-13 h-13 rounded-full ring-2 ring-[#d4a853]" />
          ))}
        </span>
        <span className="block font-[family-name:var(--font-playfair)] text-xl md:text-2xl font-bold text-white leading-snug">
          “Foi a melhor explicação sobre arpejos no sete cordas.”
        </span>
        <span className="block text-xs text-[#888880] mt-2">@eliasflorentino3010, no YouTube</span>
        <span className="inline-flex items-center gap-2 mt-5 px-7 py-3.5 rounded-full bg-[#d4a853] text-[#1a1200] text-sm font-bold uppercase tracking-wide">
          <span className="group-open:hidden">Ver mais {depoimentos.length - 1} comentários</span>
          <span className="hidden group-open:inline">Fechar comentários</span>
          <span className="group-open:rotate-180 transition-transform duration-200">▾</span>
        </span>
      </summary>
      {aberto && (
        <ul className="mt-4 columns-1 md:columns-2 gap-3">
          {depoimentos.filter((d) => d.foto !== "B01").map((d) => (
            <li key={d.foto} className="break-inside-avoid mb-3 bg-[#161616] border border-[#242424] rounded-2xl p-4">
              <div className="flex items-center gap-3 mb-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/depoimentos/${d.foto}.webp`} alt="" width={36} height={36} loading="lazy" className="rounded-full" />
                <span className="text-xs text-[#888880] break-all">{d.autor}</span>
              </div>
              <p className="text-[#c0b8a8] text-sm leading-relaxed whitespace-pre-line">{d.texto}</p>
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}
