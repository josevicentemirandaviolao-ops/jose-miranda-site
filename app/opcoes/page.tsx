"use client";
import Image from "next/image";
import { motion } from "framer-motion";

function CtaBlock() {
  return (
    <div className="mt-8">
      <a
        href="https://pay.hotmart.com/U88185022F?checkoutMode=10&hotfeature=51"
        className="inline-block bg-[#c97020] text-white font-bold text-sm tracking-widest uppercase px-8 py-4 rounded"
      >
        QUERO DOMINAR O VIOLÃO BRASILEIRO
      </a>
      <p className="mt-2 text-xs text-[#666]">12x de R$39,92 · ou R$397 à vista</p>
    </div>
  );
}

/* ─── OPÇÃO A — Imersiva full-bleed (inspirado False Saint) ─────────────── */
/* Foto cobre 100% do fundo. Texto sobreposto com gradiente. */
function HeroA() {
  return (
    <section className="relative h-screen overflow-hidden bg-[#0d0d0d]">
      {/* Foto full-bleed */}
      <Image
        src="/images/jose-hero.png"
        alt="José Miranda"
        fill
        className="object-cover object-[center_top]"
        priority
      />
      {/* Gradiente para legibilidade do texto */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#000000ee] via-[#00000099] to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent" />
      {/* Warm spotlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 70% at 65% 45%, rgba(212,168,83,0.15) 0%, transparent 65%)`,
        }}
      />
      {/* Texto */}
      <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-20 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#d4a853] mb-6">
            Conservatório de Tatuí · +20 anos de ensino
          </p>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.0] text-white mb-6">
            Mapeie os arpejos,<br />
            escalas e cromatismos<br />
            do <span className="text-[#d4a853]">violão brasileiro</span>
          </h1>
          <p className="text-[#aaa] text-lg leading-relaxed max-w-md">
            Aprenda a linguagem do violão 7 cordas e toque com maestria em qualquer roda, em qualquer tom.
          </p>
          <CtaBlock />
        </motion.div>
      </div>
    </section>
  );
}

/* ─── OPÇÃO B — Cinematográfica / título sobre a foto ───────────────────── */
/* Foto à direita ocupando 65%. Título grande invade a foto. */
function HeroB() {
  return (
    <section className="relative h-screen overflow-hidden bg-[#080808] flex items-center">
      {/* Foto — lado direito, ocupa 65% */}
      <div className="absolute right-0 top-0 bottom-0 w-[65%]">
        <Image
          src="/images/jose-braco.png"
          alt="José Miranda"
          fill
          className="object-cover object-[center_center]"
          priority
        />
        {/* Funde à esquerda com o fundo */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#08080860] to-transparent" />
        {/* Warm glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 70% 60% at 50% 45%, rgba(212,168,83,0.18) 0%, transparent 70%)`,
          }}
        />
      </div>

      {/* Texto — sobrepõe levemente a foto */}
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
            Mapeie<br />
            os arpejos<br />
            <span className="text-[#d4a853]">e escalas</span>
          </h1>
          <p className="text-[#999] text-lg leading-relaxed max-w-md">
            Aprenda a linguagem do violão 7 cordas e toque com maestria em qualquer roda, em qualquer tom.
          </p>
          <CtaBlock />
        </motion.div>
      </div>
    </section>
  );
}

/* ─── OPÇÃO C — Retrato emocional / abraço ──────────────────────────────── */
/* Foto centralizada grande. Título embaixo com fusão. */
function HeroC() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0a0800] flex flex-col">
      {/* Foto ocupa 65% da altura, centralizada */}
      <div className="relative w-full" style={{ height: "65vh" }}>
        <Image
          src="/images/jose-abraco.png"
          alt="José Miranda"
          fill
          className="object-cover object-[center_20%]"
          priority
        />
        {/* Escurece as bordas laterais */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0800] via-transparent to-[#0a0800]" />
        {/* Funde para baixo com o texto */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0a0800] to-transparent" />
        {/* Warm glow central */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 60% 60% at 50% 40%, rgba(212,168,83,0.20) 0%, transparent 65%)`,
          }}
        />
      </div>

      {/* Texto emerge da foto */}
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
            Mapeie os arpejos, escalas<br />
            e cromatismos do{" "}
            <span className="text-[#d4a853]">violão brasileiro</span>
          </h1>
          <p className="text-[#999] text-lg leading-relaxed max-w-xl mx-auto">
            Aprenda a linguagem do violão 7 cordas e toque com maestria em qualquer roda, em qualquer tom.
          </p>
          <CtaBlock />
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Página de seleção ─────────────────────────────────────────────────── */
export default function Opcoes() {
  return (
    <div className="bg-[#0d0d0d]">
      {/* Nav de âncoras */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center gap-6 py-3 bg-black/80 backdrop-blur text-xs tracking-widest uppercase text-[#d4a853]">
        <a href="#opcao-a" className="hover:text-white transition-colors">A — Imersiva</a>
        <a href="#opcao-b" className="hover:text-white transition-colors">B — Cinematográfica</a>
        <a href="#opcao-c" className="hover:text-white transition-colors">C — Retrato</a>
      </nav>

      <div id="opcao-a" className="pt-10">
        <div className="text-center py-3 bg-[#1a1200] text-[#d4a853] text-xs tracking-widest uppercase">
          Opção A — Imersiva · foto cobre toda a tela · Ze sorrindo tocando e olhando para a câmera
        </div>
        <HeroA />
      </div>

      <div id="opcao-b" className="pt-10">
        <div className="text-center py-3 bg-[#1a1200] text-[#d4a853] text-xs tracking-widest uppercase">
          Opção B — Cinematográfica · foto à direita 65% · Ze olhando pro braço do violão
        </div>
        <HeroB />
      </div>

      <div id="opcao-c" className="pt-10">
        <div className="text-center py-3 bg-[#1a1200] text-[#d4a853] text-xs tracking-widest uppercase">
          Opção C — Retrato emocional · foto centralizada com fusão · Ze abraçando o violão
        </div>
        <HeroC />
      </div>
    </div>
  );
}
