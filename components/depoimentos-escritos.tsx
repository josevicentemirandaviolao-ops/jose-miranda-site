"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import depoimentos from "@/lib/depoimentos.json";
import { enviar } from "@/lib/rastreamento";

// Só quem comentou no YouTube com foto de rosto. Os alunos do vídeo já estão no card de cima.
const ROSTOS = ["A03", "A05", "A02", "A06", "B16"];

// Comentários reais do YouTube, com o texto como a pessoa escreveu.
// A lista e as fotos só são montadas depois que o bloco é aberto.
export function DepoimentosEscritos() {
  const [aberto, setAberto] = useState(false);
  const bloco = useRef<HTMLDetailsElement>(null);
  const calmo = useReducedMotion();

  function fecharPeloFim() {
    if (!bloco.current) return;
    bloco.current.open = false;
    bloco.current.scrollIntoView({ block: "center" });
  }

  return (
    <details
      ref={bloco}
      onToggle={(e) => {
        const abriu = e.currentTarget.open;
        setAberto(abriu);
        if (!abriu) return;
        enviar("depoimentos_abertos", { quantidade: depoimentos.length });
        // o bloco vai para o topo da tela, para ficar claro que algo abriu
        const caixa = e.currentTarget;
        setTimeout(() => caixa.scrollIntoView({ behavior: calmo ? "auto" : "smooth", block: "start" }), 80);
      }}
      className="group scroll-mt-3 mt-6 max-w-2xl mx-auto rounded-3xl border border-[#d4a85350] bg-[#141008] overflow-hidden shadow-[0_0_50px_rgba(212,168,83,0.12)]"
    >
      <summary className="block text-center p-6 bg-gradient-to-b from-[#241a04] to-[#141008] list-none [&::-webkit-details-marker]:hidden select-none cursor-pointer">
        <span className="block mb-5">
          {/* Os rostos chegam do meio para as pontas; depois uma onda leve passa por eles */}
          <span className="flex justify-center -space-x-2">
            {ROSTOS.map((foto, i) => (
              <motion.span
                key={foto}
                className="relative block"
                initial={calmo ? false : { opacity: 0, scale: 0.2, x: (2 - i) * 48, y: 26 }}
                whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-90px" }}
                transition={{ delay: 0.25 + Math.abs(2 - i) * 0.2, type: "spring", stiffness: 160, damping: 14 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/depoimentos/${foto}.webp`}
                  alt=""
                  width={64}
                  height={64}
                  loading="lazy"
                  className="rosto w-16 h-16 max-w-none rounded-full object-cover"
                  style={{ border: "2px solid #d4a853", animationDelay: `${2 + i * 0.25}s` }}
                />
              </motion.span>
            ))}
          </span>
        </span>
        <span className="block font-[family-name:var(--font-playfair)] text-xl md:text-2xl font-bold text-white leading-snug">
          “Foi a melhor explicação sobre arpejos no sete cordas.”
        </span>
        <span className="block text-xs text-[#888880] mt-2">@eliasflorentino3010, no YouTube</span>
        <span className="reflexo inline-flex items-center gap-2 mt-5 px-7 py-3.5 rounded-full bg-[#d4a853] text-[#1a1200] text-sm font-bold uppercase tracking-wide">
          <span className="group-open:hidden">Ver mais comentários</span>
          <span className="hidden group-open:inline">Fechar comentários</span>
          <span className="group-open:rotate-180 transition-transform duration-200">▾</span>
        </span>
      </summary>
      {aberto && (
        <motion.div
          className="px-3 pb-5"
          initial={calmo ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <div className="h-px mx-6 mb-4 bg-gradient-to-r from-transparent via-[#d4a85350] to-transparent" />
          <ul className="space-y-3">
            {depoimentos.filter((d) => d.foto !== "B01").map((d, i) => (
              <motion.li
                key={d.foto}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 + Math.min(i, 4) * 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#1b1608] border border-[#d4a85320] rounded-2xl p-4"
              >
                <div className="flex items-center gap-3 mb-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/images/depoimentos/${d.foto}.webp`} alt="" width={40} height={40} loading="lazy" className="rounded-full ring-1 ring-[#d4a85380]" />
                  <span className="text-xs text-[#a89c7c] break-all">{d.autor}</span>
                </div>
                <p className="text-[#d0c8b4] text-sm leading-relaxed whitespace-pre-line">{d.texto}</p>
              </motion.li>
            ))}
          </ul>
          <button
            type="button"
            onClick={fecharPeloFim}
            className="block mx-auto mt-5 px-6 py-3 rounded-full border border-[#d4a85380] text-[#d4a853] text-sm font-bold uppercase tracking-wide cursor-pointer"
          >
            Fechar comentários ▴
          </button>
        </motion.div>
      )}
    </details>
  );
}
