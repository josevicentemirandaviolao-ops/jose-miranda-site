"use client";
import Image from "next/image";

const PERGUNTA = "Você já tentou aprender arpejos e escalas no violão de 7 cordas e travou?";

function Label({ children }: { children: string }) {
  return <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-widest uppercase">{children}</div>;
}

export default function OpcoesPergunta() {
  return (
    <div className="bg-[#0d0d0d]">

      <nav className="fixed top-0 left-0 right-0 z-50 flex flex-wrap justify-center gap-x-4 py-2 px-4 bg-black/95 backdrop-blur text-[10px] tracking-widest uppercase">
        {["A1","A2","B1","B2","C1","C2","D1","D2"].map(v => (
          <a key={v} href={`#v${v}`} className="text-[#555] hover:text-[#d4a853] transition-colors">{v}</a>
        ))}
      </nav>

      <div className="pt-8">

        {/* A: foto escurecida com filter + fade lateral */}
        <Label>A1 · foto 1 · filtro cinematic + fade lateral</Label>
        <section id="vA1" className="relative bg-[#080808] overflow-hidden min-h-[80vh] flex items-center">
          <div className="absolute right-0 top-0 bottom-0 w-[55%]" style={{ filter: "brightness(0.75) contrast(1.1) saturate(0.8)" }}>
            <Image src="/images/ze-pergunta-1.webp" alt="José Miranda" fill className="object-contain object-right-bottom" />
          </div>
          {/* fade esquerda da foto */}
          <div className="absolute right-0 top-0 bottom-0 w-[55%] pointer-events-none" style={{ background: "linear-gradient(to right, #080808 0%, rgba(8,8,8,0.7) 25%, transparent 55%)" }} />
          {/* fade topo/base */}
          <div className="absolute right-0 top-0 bottom-0 w-[55%] pointer-events-none" style={{ background: "linear-gradient(to bottom, #080808 0%, transparent 15%, transparent 80%, #080808 100%)" }} />
          <div className="relative z-10 w-[55%] p-12 md:p-20">
            <div className="w-10 h-px bg-[#d4a853] mb-8" />
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-6">{PERGUNTA}</h2>
            <p className="text-[#777] text-sm">Se sim, este método foi feito para você.</p>
          </div>
        </section>

        <Label>A2 · foto 2 · filtro cinematic + fade lateral</Label>
        <section id="vA2" className="relative bg-[#080808] overflow-hidden min-h-[80vh] flex items-center">
          <div className="absolute right-0 top-0 bottom-0 w-[55%]" style={{ filter: "brightness(0.75) contrast(1.1) saturate(0.8)" }}>
            <Image src="/images/ze-pergunta-2.webp" alt="José Miranda" fill className="object-contain object-right-bottom" />
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-[55%] pointer-events-none" style={{ background: "linear-gradient(to right, #080808 0%, rgba(8,8,8,0.7) 25%, transparent 55%)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-[55%] pointer-events-none" style={{ background: "linear-gradient(to bottom, #080808 0%, transparent 15%, transparent 80%, #080808 100%)" }} />
          <div className="relative z-10 w-[55%] p-12 md:p-20">
            <div className="w-10 h-px bg-[#d4a853] mb-8" />
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-6">{PERGUNTA}</h2>
            <p className="text-[#777] text-sm">Se sim, este método foi feito para você.</p>
          </div>
        </section>

        {/* B: tom âmbar quente sobre a foto */}
        <Label>B1 · foto 1 · sobreposição âmbar + fade</Label>
        <section id="vB1" className="relative bg-[#080808] overflow-hidden min-h-[80vh] flex items-center">
          <div className="absolute right-0 top-0 bottom-0 w-[52%]" style={{ filter: "brightness(0.7) contrast(1.15) saturate(0.7)" }}>
            <Image src="/images/ze-pergunta-1.webp" alt="José Miranda" fill className="object-contain object-right-bottom" />
          </div>
          {/* sobreposição âmbar */}
          <div className="absolute right-0 top-0 bottom-0 w-[52%] pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 70% at 70% 40%, rgba(212,168,83,0.15) 0%, transparent 70%)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-[52%] pointer-events-none" style={{ background: "linear-gradient(to right, #080808 0%, rgba(8,8,8,0.65) 20%, transparent 50%)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-[52%] pointer-events-none" style={{ background: "linear-gradient(to bottom, #080808 0%, transparent 12%, transparent 82%, #080808 100%)" }} />
          <div className="relative z-10 w-[58%] p-12 md:p-20">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#d4a853] mb-5">Para quem toca violão</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-6">{PERGUNTA}</h2>
            <p className="text-[#777] text-sm">Se sim, este método foi feito para você.</p>
          </div>
        </section>

        <Label>B2 · foto 2 · sobreposição âmbar + fade</Label>
        <section id="vB2" className="relative bg-[#080808] overflow-hidden min-h-[80vh] flex items-center">
          <div className="absolute right-0 top-0 bottom-0 w-[52%]" style={{ filter: "brightness(0.7) contrast(1.15) saturate(0.7)" }}>
            <Image src="/images/ze-pergunta-2.webp" alt="José Miranda" fill className="object-contain object-right-bottom" />
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-[52%] pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 70% at 70% 40%, rgba(212,168,83,0.15) 0%, transparent 70%)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-[52%] pointer-events-none" style={{ background: "linear-gradient(to right, #080808 0%, rgba(8,8,8,0.65) 20%, transparent 50%)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-[52%] pointer-events-none" style={{ background: "linear-gradient(to bottom, #080808 0%, transparent 12%, transparent 82%, #080808 100%)" }} />
          <div className="relative z-10 w-[58%] p-12 md:p-20">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#d4a853] mb-5">Para quem toca violão</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-6">{PERGUNTA}</h2>
            <p className="text-[#777] text-sm">Se sim, este método foi feito para você.</p>
          </div>
        </section>

        {/* C: foto à esquerda, texto à direita */}
        <Label>C1 · foto 1 · foto esquerda, texto direita</Label>
        <section id="vC1" className="relative bg-[#080808] overflow-hidden min-h-[80vh] flex items-center">
          <div className="absolute left-0 top-0 bottom-0 w-[52%]" style={{ filter: "brightness(0.7) contrast(1.1) saturate(0.75)" }}>
            <Image src="/images/ze-pergunta-1.webp" alt="José Miranda" fill className="object-contain object-left-bottom" />
          </div>
          <div className="absolute left-0 top-0 bottom-0 w-[52%] pointer-events-none" style={{ background: "linear-gradient(to left, #080808 0%, rgba(8,8,8,0.65) 20%, transparent 50%)" }} />
          <div className="absolute left-0 top-0 bottom-0 w-[52%] pointer-events-none" style={{ background: "linear-gradient(to bottom, #080808 0%, transparent 12%, transparent 82%, #080808 100%)" }} />
          <div className="relative z-10 ml-auto w-[52%] p-12 md:p-20">
            <div className="w-10 h-px bg-[#d4a853] mb-8" />
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-6">{PERGUNTA}</h2>
            <p className="text-[#777] text-sm">Se sim, este método foi feito para você.</p>
          </div>
        </section>

        <Label>C2 · foto 2 · foto esquerda, texto direita</Label>
        <section id="vC2" className="relative bg-[#080808] overflow-hidden min-h-[80vh] flex items-center">
          <div className="absolute left-0 top-0 bottom-0 w-[52%]" style={{ filter: "brightness(0.7) contrast(1.1) saturate(0.75)" }}>
            <Image src="/images/ze-pergunta-2.webp" alt="José Miranda" fill className="object-contain object-left-bottom" />
          </div>
          <div className="absolute left-0 top-0 bottom-0 w-[52%] pointer-events-none" style={{ background: "linear-gradient(to left, #080808 0%, rgba(8,8,8,0.65) 20%, transparent 50%)" }} />
          <div className="absolute left-0 top-0 bottom-0 w-[52%] pointer-events-none" style={{ background: "linear-gradient(to bottom, #080808 0%, transparent 12%, transparent 82%, #080808 100%)" }} />
          <div className="relative z-10 ml-auto w-[52%] p-12 md:p-20">
            <div className="w-10 h-px bg-[#d4a853] mb-8" />
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-6">{PERGUNTA}</h2>
            <p className="text-[#777] text-sm">Se sim, este método foi feito para você.</p>
          </div>
        </section>

        {/* D: foto maior em cima do texto, desfocada levemente ao fundo */}
        <Label>D1 · foto 1 · foto grande centralizada, fade agressivo</Label>
        <section id="vD1" className="relative bg-[#060606] overflow-hidden min-h-[85vh] flex items-center justify-center">
          <div className="absolute inset-0" style={{ filter: "brightness(0.55) contrast(1.2) saturate(0.6)" }}>
            <Image src="/images/ze-pergunta-1.webp" alt="José Miranda" fill className="object-contain object-center" />
          </div>
          {/* fade pesado em cima do escuro */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 25%, rgba(6,6,6,0.6) 55%, rgba(6,6,6,0.95) 85%)" }} />
          <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to bottom, #060606 0%, transparent 20%, transparent 65%, #060606 100%)" }} />
          <div className="relative z-10 text-center px-8 max-w-2xl">
            <div className="flex items-center justify-center gap-3 mb-8">
              <span className="h-px w-8 bg-[#d4a853]" />
              <span className="text-[11px] tracking-[0.3em] uppercase text-[#d4a853]">Para quem toca violão</span>
              <span className="h-px w-8 bg-[#d4a853]" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-6">{PERGUNTA}</h2>
            <p className="text-[#666] text-sm">Se sim, este método foi feito para você.</p>
          </div>
        </section>

        <Label>D2 · foto 2 · foto grande centralizada, fade agressivo</Label>
        <section id="vD2" className="relative bg-[#060606] overflow-hidden min-h-[85vh] flex items-center justify-center">
          <div className="absolute inset-0" style={{ filter: "brightness(0.55) contrast(1.2) saturate(0.6)" }}>
            <Image src="/images/ze-pergunta-2.webp" alt="José Miranda" fill className="object-contain object-center" />
          </div>
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 25%, rgba(6,6,6,0.6) 55%, rgba(6,6,6,0.95) 85%)" }} />
          <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to bottom, #060606 0%, transparent 20%, transparent 65%, #060606 100%)" }} />
          <div className="relative z-10 text-center px-8 max-w-2xl">
            <div className="flex items-center justify-center gap-3 mb-8">
              <span className="h-px w-8 bg-[#d4a853]" />
              <span className="text-[11px] tracking-[0.3em] uppercase text-[#d4a853]">Para quem toca violão</span>
              <span className="h-px w-8 bg-[#d4a853]" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-6">{PERGUNTA}</h2>
            <p className="text-[#aaa] text-sm" style={{ textShadow: "0 1px 8px rgba(0,0,0,0.9)" }}>Se sim, este método foi feito para você.</p>
          </div>
        </section>

      </div>
    </div>
  );
}
