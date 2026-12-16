"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const FOTOS = [
  { n: 2, label: "Sorrindo tocando · camisa azul floral · olhando pra câmera" },
  { n: 3, label: "Abraçando o violão · camisa branca" },
  { n: 4, label: "Tocando · camisa branca · olhando pro violão" },
  { n: 5, label: "Tocando · camisa floral preta · olhando pro violão" },
  { n: 6, label: "Sorrindo · camisa branca · olhando pra câmera" },
  { n: 7, label: "Rindo tocando · camisa azul floral · olhando pra câmera" },
  { n: 8, label: "Sorrindo tocando · camisa azul clara · olhando pra câmera" },
];

/* ─── Layout B — Cinematográfica: foto à direita 65%, título grande ─────── */
function HeroB({ n, idx }: { n: number; idx: number }) {
  return (
    <section className="relative h-screen overflow-hidden bg-[#080808] flex items-center">
      <div className="absolute right-0 top-0 bottom-0 w-[65%]">
        <Image
          src={`/images/ze-foto-${n}.webp`}
          alt="José Miranda"
          fill
          className="object-cover object-[center_top]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#08080870] to-transparent" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 65% 55% at 48% 42%, rgba(212,168,83,0.16) 0%, transparent 70%)` }}
        />
      </div>
      <div className="relative z-10 w-full px-8 md:px-16">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#d4a853] mb-5">
            Conservatório de Tatuí · +20 anos de ensino
          </p>
          <h1 className="text-5xl md:text-[5.5rem] lg:text-[7rem] font-bold leading-[0.95] text-white mb-6">
            Mapeie<br />os arpejos<br /><span className="text-[#d4a853]">e escalas</span>
          </h1>
          <p className="text-[#999] text-base leading-relaxed max-w-sm">
            Aprenda a linguagem do violão 7 cordas e toque com maestria em qualquer roda, em qualquer tom.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Layout C — Retrato: foto centralizada, título emerge embaixo ───────── */
function HeroC({ n, idx }: { n: number; idx: number }) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0a0800] flex flex-col">
      <div className="relative w-full" style={{ height: "65vh" }}>
        <Image
          src={`/images/ze-foto-${n}.webp`}
          alt="José Miranda"
          fill
          className="object-cover object-[center_15%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0800] via-transparent to-[#0a0800]" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0a0800] to-transparent" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 60% 60% at 50% 38%, rgba(212,168,83,0.18) 0%, transparent 65%)` }}
        />
      </div>
      <div className="relative z-10 flex flex-col items-center text-center px-6 -mt-20 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#d4a853] mb-5">
            Conservatório de Tatuí · +20 anos de ensino
          </p>
          <h1 className="text-4xl md:text-6xl font-bold leading-[1.05] text-white mb-5">
            Mapeie os arpejos, escalas<br />e cromatismos do{" "}
            <span className="text-[#d4a853]">violão brasileiro</span>
          </h1>
          <p className="text-[#999] text-base leading-relaxed max-w-lg mx-auto">
            Aprenda a linguagem do violão 7 cordas e toque com maestria em qualquer roda, em qualquer tom.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default function Opcoes() {
  return (
    <div className="bg-[#0d0d0d]">

      {/* Nav fixa */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex flex-wrap justify-center gap-x-4 gap-y-1 py-2 px-4 bg-black/95 backdrop-blur text-[10px] tracking-widest uppercase">
        <span className="text-[#d4a853]">B:</span>
        {FOTOS.map((f, i) => (
          <a key={`nb${f.n}`} href={`#b-${f.n}`} className="text-[#555] hover:text-white transition-colors">B{i + 1}</a>
        ))}
        <span className="text-[#d4a853] ml-3">C:</span>
        {FOTOS.map((f, i) => (
          <a key={`nc${f.n}`} href={`#c-${f.n}`} className="text-[#555] hover:text-white transition-colors">C{i + 1}</a>
        ))}
      </nav>

      <div className="pt-12 pb-4 text-center">
        <p className="text-[#444] text-[10px] tracking-widest uppercase">14 combinações · escolha e me avisa</p>
      </div>

      {/* ── B ── */}
      <div className="px-6 pt-2 mb-1">
        <p className="text-[#d4a853] text-[10px] tracking-widest uppercase border-b border-[#d4a85330] pb-2">
          Layout B — Cinematográfica · foto à direita, título à esquerda
        </p>
      </div>
      {FOTOS.map((f, i) => (
        <div key={`b${f.n}`} id={`b-${f.n}`}>
          <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">
            B{i + 1} · {f.label}
          </div>
          <HeroB n={f.n} idx={i} />
        </div>
      ))}

      {/* ── C ── */}
      <div className="px-6 pt-6 mb-1">
        <p className="text-[#d4a853] text-[10px] tracking-widest uppercase border-b border-[#d4a85330] pb-2">
          Layout C — Retrato · foto centralizada, título emerge embaixo
        </p>
      </div>
      {FOTOS.map((f, i) => (
        <div key={`c${f.n}`} id={`c-${f.n}`}>
          <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">
            C{i + 1} · {f.label}
          </div>
          <HeroC n={f.n} idx={i} />
        </div>
      ))}

    </div>
  );
}
