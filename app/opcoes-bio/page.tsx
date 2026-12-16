"use client";
import Image from "next/image";

const BIO_TEXT = (
  <>
    <p className="text-[#b0a890] leading-relaxed mb-4">
      Violonista, compositor e professor diplomado pelo{" "}
      <strong className="text-[#e8e0d0]">Conservatório de Tatuí</strong>, uma das maiores escolas de música clássica brasileira do país.
    </p>
    <p className="text-[#b0a890] leading-relaxed mb-4">
      Com mais de <strong className="text-[#e8e0d0]">20 anos de experiência</strong> e dezenas de milhares de seguidores no YouTube, José tocou em rodas de choro, sambas e palcos por todo o Brasil.
    </p>
    <p className="text-[#b0a890] leading-relaxed">
      Seus alunos elogiam consistentemente a qualidade do ensino — a precisão técnica e didática que só vem de quem viveu a música brasileira de dentro.
    </p>
  </>
);

const TEXT_BLOCK = (
  <div className="absolute bottom-16 left-0 z-10 p-8 md:p-16 max-w-xl">
    <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
    <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-[1.0]">José<br />Miranda</h2>
    {BIO_TEXT}
    <div className="mt-5 flex items-center gap-3">
      <span className="h-px w-8 bg-[#d4a85350]" />
      <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
    </div>
  </div>
);

export default function OpcoesBio() {
  return (
    <div className="bg-[#0d0d0d]">

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center gap-6 py-2 px-4 bg-black/95 backdrop-blur text-[11px] tracking-widest uppercase">
        <a href="#g5-vX" className="text-[#d4a853] hover:text-white transition-colors font-bold">VX · Original</a>
        <a href="#g5-vX2" className="text-[#00e5ff] hover:text-white transition-colors font-bold">VX2 · Rosto clareado</a>
      </nav>

      <div className="pt-8">

        {/* VX — Original sem clareador */}
        <div id="g5-vX">
          <div className="px-6 py-2 bg-[#111] text-[11px] text-[#d4a853] tracking-wide">VX · Original</div>
          <section className="relative overflow-hidden bg-[#080808]" style={{ height: "115vh" }}>
            <Image src="/images/ze-foto-7.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />
            {/* Vinheta borda */}
            <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(0,0,0,0.45) 100%)` }} />
            {/* Radial VA do canto */}
            <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 115% 95% at -5% 115%, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.88) 18%, rgba(0,0,0,0.70) 35%, rgba(0,0,0,0.40) 52%, rgba(0,0,0,0.12) 68%, transparent 85%)` }} />
            {/* Linear VB */}
            <div className="absolute inset-0 pointer-events-none" style={{ background: `linear-gradient(to top right, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.85) 15%, rgba(0,0,0,0.65) 30%, rgba(0,0,0,0.35) 48%, rgba(0,0,0,0.08) 62%, transparent 75%)` }} />
            {/* Backlight sutil atrás de José */}
            <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 45% 50% at 62% 36%, rgba(212,168,83,0.10) 0%, transparent 70%)` }} />
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#080808] to-transparent" />
            {TEXT_BLOCK}
          </section>
        </div>

        {/* VX2 — Rosto clareado (coordenadas calculadas via JS: 29% x 20%) */}
        <div id="g5-vX2">
          <div className="px-6 py-2 bg-[#111] text-[11px] text-[#00e5ff] tracking-wide">VX2 · Rosto clareado</div>
          <section className="relative overflow-hidden bg-[#080808]" style={{ height: "115vh" }}>
            <Image src="/images/ze-foto-7.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />
            {/* Vinheta borda */}
            <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(0,0,0,0.45) 100%)` }} />
            {/* Radial VA do canto */}
            <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 115% 95% at -5% 115%, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.88) 18%, rgba(0,0,0,0.70) 35%, rgba(0,0,0,0.40) 52%, rgba(0,0,0,0.12) 68%, transparent 85%)` }} />
            {/* Linear VB */}
            <div className="absolute inset-0 pointer-events-none" style={{ background: `linear-gradient(to top right, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.85) 15%, rgba(0,0,0,0.65) 30%, rgba(0,0,0,0.35) 48%, rgba(0,0,0,0.08) 62%, transparent 75%)` }} />
            {/* Backlight sutil atrás de José */}
            <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 45% 50% at 62% 36%, rgba(212,168,83,0.10) 0%, transparent 70%)` }} />
            {/* Clareador rosto — coordenadas calculadas via JS: face em 29% x 19.6% da viewport */}
            <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 8% 11% at 29% 20%, rgba(255,230,190,0.18) 0%, rgba(255,230,190,0.05) 60%, transparent 100%)` }} />
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#080808] to-transparent" />
            {TEXT_BLOCK}
          </section>
        </div>

      </div>
    </div>
  );
}
