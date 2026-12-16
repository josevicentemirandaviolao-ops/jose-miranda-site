"use client";
import Image from "next/image";

const PERGUNTA = "Você já tentou aprender arpejos e escalas no violão de 7 cordas e travou?";

// Variante genérica reutilizável
function Variante({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div id={id}>
      <div className="px-6 py-2 bg-[#111] text-[11px] text-[#555] tracking-widest uppercase">{label}</div>
      {children}
    </div>
  );
}

export default function OpcoesPergunta() {
  return (
    <div className="bg-[#0d0d0d]">

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex flex-wrap justify-center gap-x-4 gap-y-1 py-2 px-4 bg-black/95 backdrop-blur text-[10px] tracking-widest uppercase">
        {["A1","A2","B1","B2","C1","C2","D1","D2"].map(v => (
          <a key={v} href={`#v${v}`} className="text-[#555] hover:text-[#d4a853] transition-colors">{v}</a>
        ))}
      </nav>

      <div className="pt-8">

        {/* ── A: Foto direita flutuando, texto esquerda ── */}

        <Variante id="vA1" label="A1 · foto 1 · texto esquerda · fundo escuro puro">
          <section className="relative bg-[#080808] overflow-hidden min-h-[80vh] flex items-center">
            <div className="relative z-10 w-1/2 p-16">
              <p className="text-[11px] tracking-[0.3em] uppercase text-[#d4a853] mb-6">Para quem já toca violão</p>
              <h2 className="text-5xl font-bold text-white leading-[1.1] mb-8">{PERGUNTA}</h2>
              <p className="text-[#888] text-sm">Se sim, este método foi feito para você.</p>
            </div>
            <div className="absolute right-0 bottom-0 h-full w-[52%]">
              <Image src="/images/ze-pergunta-1.webp" alt="José Miranda" fill className="object-contain object-right-bottom" />
            </div>
          </section>
        </Variante>

        <Variante id="vA2" label="A2 · foto 2 · texto esquerda · fundo escuro puro">
          <section className="relative bg-[#080808] overflow-hidden min-h-[80vh] flex items-center">
            <div className="relative z-10 w-1/2 p-16">
              <p className="text-[11px] tracking-[0.3em] uppercase text-[#d4a853] mb-6">Para quem já toca violão</p>
              <h2 className="text-5xl font-bold text-white leading-[1.1] mb-8">{PERGUNTA}</h2>
              <p className="text-[#888] text-sm">Se sim, este método foi feito para você.</p>
            </div>
            <div className="absolute right-0 bottom-0 h-full w-[52%]">
              <Image src="/images/ze-pergunta-2.webp" alt="José Miranda" fill className="object-contain object-right-bottom" />
            </div>
          </section>
        </Variante>

        {/* ── B: Fundo âmbar escuro, foto centralizada ── */}

        <Variante id="vB1" label="B1 · foto 1 · fundo âmbar escuro · foto centro">
          <section className="relative overflow-hidden min-h-[80vh] flex items-center" style={{ background: "linear-gradient(135deg, #0d0a04 0%, #1a1205 60%, #0d0a04 100%)" }}>
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 70% at 70% 60%, rgba(212,168,83,0.08) 0%, transparent 70%)" }} />
            <div className="relative z-10 w-[45%] p-16">
              <p className="text-[11px] tracking-[0.3em] uppercase text-[#d4a853] mb-6">Para quem já toca violão</p>
              <h2 className="text-5xl font-bold text-white leading-[1.1] mb-8">{PERGUNTA}</h2>
              <p className="text-[#888] text-sm">Se sim, este método foi feito para você.</p>
            </div>
            <div className="absolute right-0 bottom-0 h-[95%] w-[55%]">
              <Image src="/images/ze-pergunta-1.webp" alt="José Miranda" fill className="object-contain object-right-bottom" />
            </div>
          </section>
        </Variante>

        <Variante id="vB2" label="B2 · foto 2 · fundo âmbar escuro · foto centro">
          <section className="relative overflow-hidden min-h-[80vh] flex items-center" style={{ background: "linear-gradient(135deg, #0d0a04 0%, #1a1205 60%, #0d0a04 100%)" }}>
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 70% at 70% 60%, rgba(212,168,83,0.08) 0%, transparent 70%)" }} />
            <div className="relative z-10 w-[45%] p-16">
              <p className="text-[11px] tracking-[0.3em] uppercase text-[#d4a853] mb-6">Para quem já toca violão</p>
              <h2 className="text-5xl font-bold text-white leading-[1.1] mb-8">{PERGUNTA}</h2>
              <p className="text-[#888] text-sm">Se sim, este método foi feito para você.</p>
            </div>
            <div className="absolute right-0 bottom-0 h-[95%] w-[55%]">
              <Image src="/images/ze-pergunta-2.webp" alt="José Miranda" fill className="object-contain object-right-bottom" />
            </div>
          </section>
        </Variante>

        {/* ── C: Dividido — fundo escuro esquerda, foto direita com fade ── */}

        <Variante id="vC1" label="C1 · foto 1 · split escuro/foto com fade">
          <section className="relative bg-[#060606] overflow-hidden min-h-[80vh] flex items-center">
            <div className="absolute right-0 top-0 bottom-0 w-[55%]">
              <Image src="/images/ze-pergunta-1.webp" alt="José Miranda" fill className="object-contain object-right-bottom" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #060606 0%, rgba(6,6,6,0.6) 30%, transparent 60%)" }} />
            </div>
            <div className="relative z-10 w-[55%] p-16">
              <div className="w-12 h-px bg-[#d4a853] mb-8" />
              <h2 className="text-5xl font-bold text-white leading-[1.1] mb-8">{PERGUNTA}</h2>
              <p className="text-[#777] text-sm leading-relaxed">Se sim, este método foi feito para você.</p>
            </div>
          </section>
        </Variante>

        <Variante id="vC2" label="C2 · foto 2 · split escuro/foto com fade">
          <section className="relative bg-[#060606] overflow-hidden min-h-[80vh] flex items-center">
            <div className="absolute right-0 top-0 bottom-0 w-[55%]">
              <Image src="/images/ze-pergunta-2.webp" alt="José Miranda" fill className="object-contain object-right-bottom" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #060606 0%, rgba(6,6,6,0.6) 30%, transparent 60%)" }} />
            </div>
            <div className="relative z-10 w-[55%] p-16">
              <div className="w-12 h-px bg-[#d4a853] mb-8" />
              <h2 className="text-5xl font-bold text-white leading-[1.1] mb-8">{PERGUNTA}</h2>
              <p className="text-[#777] text-sm leading-relaxed">Se sim, este método foi feito para você.</p>
            </div>
          </section>
        </Variante>

        {/* ── D: Centralizado — foto centro, texto acima e abaixo ── */}

        <Variante id="vD1" label="D1 · foto 1 · centralizado · texto em cima">
          <section className="relative bg-[#080808] overflow-hidden min-h-[90vh] flex flex-col items-center justify-center text-center px-8">
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(212,168,83,0.05) 0%, transparent 70%)" }} />
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#d4a853] mb-6 relative z-10">Para quem já toca violão</p>
            <h2 className="text-5xl md:text-6xl font-bold text-white leading-[1.1] mb-10 max-w-2xl relative z-10">{PERGUNTA}</h2>
            <div className="relative w-72 h-80">
              <Image src="/images/ze-pergunta-1.webp" alt="José Miranda" fill className="object-contain" />
            </div>
            <p className="text-[#666] text-sm mt-6 relative z-10">Se sim, este método foi feito para você.</p>
          </section>
        </Variante>

        <Variante id="vD2" label="D2 · foto 2 · centralizado · texto em cima">
          <section className="relative bg-[#080808] overflow-hidden min-h-[90vh] flex flex-col items-center justify-center text-center px-8">
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(212,168,83,0.05) 0%, transparent 70%)" }} />
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#d4a853] mb-6 relative z-10">Para quem já toca violão</p>
            <h2 className="text-5xl md:text-6xl font-bold text-white leading-[1.1] mb-10 max-w-2xl relative z-10">{PERGUNTA}</h2>
            <div className="relative w-72 h-80">
              <Image src="/images/ze-pergunta-2.webp" alt="José Miranda" fill className="object-contain" />
            </div>
            <p className="text-[#666] text-sm mt-6 relative z-10">Se sim, este método foi feito para você.</p>
          </section>
        </Variante>

      </div>
    </div>
  );
}
