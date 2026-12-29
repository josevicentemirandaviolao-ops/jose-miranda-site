"use client";

import { useState } from "react";
import depoimentos from "@/lib/depoimentos.json";
import { enviar } from "@/lib/rastreamento";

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
      <summary className="max-w-2xl mx-auto flex items-center justify-between gap-3 p-5 rounded-2xl bg-[#161616] border border-[#d4a85350] font-semibold text-[#e8e0d0] list-none select-none cursor-pointer">
        Ler comentários de alunos no YouTube
        <span className="text-[#d4a853] text-xl font-light shrink-0 group-open:rotate-45 transition-transform duration-200">+</span>
      </summary>
      {aberto && (
        <ul className="mt-4 columns-1 md:columns-2 gap-3">
          {depoimentos.map((d) => (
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
