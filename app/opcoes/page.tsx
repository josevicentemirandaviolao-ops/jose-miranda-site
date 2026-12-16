"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const FOTOS = [
  { id: "hero",    src: "/images/jose-hero.png",    label: "Sorrindo tocando · olhando pra câmera" },
  { id: "bio",     src: "/images/jose-bio.png",     label: "Com violão · olhando pra câmera e sorrindo" },
  { id: "braco",   src: "/images/jose-braco.png",   label: "Olhando pro braço do violão" },
  { id: "hehh",    src: "/images/jose-hehh.png",    label: "Olhando pro violão hehh" },
  { id: "sentado", src: "/images/jose-sentado.png", label: "Sentado com violão no peito" },
  { id: "abraco",  src: "/images/jose-abraco.png",  label: "Abraçando o violão" },
];

/* ─── Layout B — Cinematográfica ───────────────────────────────────────── */
function HeroB({ foto }: { foto: typeof FOTOS[0] }) {
  return (
    <section className="relative h-screen overflow-hidden bg-[#080808] flex items-center">
      <div className="absolute right-0 top-0 bottom-0 w-[65%]">
        <Image src={foto.src} alt="José Miranda" fill className="object-cover object-[center_center]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#08080860] to-transparent" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 70% 60% at 50% 45%, rgba(212,168,83,0.18) 0%, transparent 70%)` }}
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
          <p className="text-[#999] text-lg leading-relaxed max-w-md">
            Aprenda a linguagem do violão 7 cordas e toque com maestria em qualquer roda, em qualquer tom.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Layout C — Retrato ────────────────────────────────────────────────── */
function HeroC({ foto }: { foto: typeof FOTOS[0] }) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0a0800] flex flex-col">
      <div className="relative w-full" style={{ height: "65vh" }}>
        <Image src={foto.src} alt="José Miranda" fill className="object-cover object-[center_20%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0800] via-transparent to-[#0a0800]" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0a0800] to-transparent" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 60% 60% at 50% 40%, rgba(212,168,83,0.20) 0%, transparent 65%)` }}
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
          <p className="text-[#999] text-lg leading-relaxed max-w-xl mx-auto">
            Aprenda a linguagem do violão 7 cordas e toque com maestria em qualquer roda, em qualquer tom.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Página ─────────────────────────────────────────────────────────────── */
export default function Opcoes() {
  return (
    <div className="bg-[#0d0d0d]">

      {/* Nav fixa */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center gap-6 py-3 bg-black/90 backdrop-blur text-[10px] tracking-widest uppercase">
        <span className="text-[#d4a853]">B — Cinematográfica:</span>
        {FOTOS.map((f, i) => (
          <a key={f.id} href={`#b-${f.id}`} className="text-[#666] hover:text-white transition-colors">B{i + 1}</a>
        ))}
        <span className="text-[#d4a853] ml-4">C — Retrato:</span>
        {FOTOS.map((f, i) => (
          <a key={f.id} href={`#c-${f.id}`} className="text-[#666] hover:text-white transition-colors">C{i + 1}</a>
        ))}
      </nav>

      {/* Título */}
      <div className="pt-14 pb-6 text-center">
        <p className="text-[#d4a853] text-xs tracking-widest uppercase">Escolha a combinação que você prefere</p>
      </div>

      {/* ── B: todas as fotos ── */}
      <div className="mb-2 px-6 pt-4">
        <p className="text-[#d4a853] text-xs tracking-widest uppercase border-b border-[#d4a85330] pb-2">Layout B — Cinematográfica</p>
      </div>
      {FOTOS.map((foto, i) => (
        <div key={foto.id} id={`b-${foto.id}`}>
          <div className="px-6 py-2 bg-[#111] text-xs text-[#555] tracking-wide">
            B{i + 1} · {foto.label}
          </div>
          <HeroB foto={foto} />
        </div>
      ))}

      {/* ── C: todas as fotos ── */}
      <div className="mb-2 px-6 pt-8">
        <p className="text-[#d4a853] text-xs tracking-widest uppercase border-b border-[#d4a85330] pb-2">Layout C — Retrato emocional</p>
      </div>
      {FOTOS.map((foto, i) => (
        <div key={foto.id} id={`c-${foto.id}`}>
          <div className="px-6 py-2 bg-[#111] text-xs text-[#555] tracking-wide">
            C{i + 1} · {foto.label}
          </div>
          <HeroC foto={foto} />
        </div>
      ))}

    </div>
  );
}
