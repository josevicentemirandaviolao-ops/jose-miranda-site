"use client";
import Image from "next/image";
import { motion } from "framer-motion";

// Fotos disponíveis (sem a ze-foto-3 que vai para a capa)
const FOTOS = [
  { n: 2, label: "Sorrindo tocando · camisa azul floral · olhando pra câmera" },
  { n: 4, label: "Tocando · camisa branca · olhando pro violão" },
  { n: 5, label: "Tocando · camisa floral preta · olhando pro violão" },
  { n: 6, label: "Sorrindo · camisa branca · olhando pra câmera" },
  { n: 7, label: "Rindo tocando · camisa azul floral · olhando pra câmera" },
  { n: 8, label: "Sorrindo tocando · camisa azul clara · olhando pra câmera" },
];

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

/* ─── Layout B aplicado à bio ───────────────────────────────────────────── */
/* Foto à direita ocupando 50%, texto à esquerda com credenciais */
function BioB({ n }: { n: number }) {
  return (
    <section className="relative min-h-[80vh] overflow-hidden bg-[#0d0d0d] flex items-center">
      {/* Foto direita */}
      <div className="hidden md:block absolute right-0 top-0 bottom-0 w-[50%]">
        <Image
          src={`/images/ze-foto-${n}.webp`}
          alt="José Miranda"
          fill
          className="object-cover object-[center_top]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d50] to-transparent" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 70% 60% at 48% 42%, rgba(212,168,83,0.14) 0%, transparent 70%)` }}
        />
      </div>

      {/* Foto mobile */}
      <div className="md:hidden relative w-full h-64">
        <Image src={`/images/ze-foto-${n}.webp`} alt="José Miranda" fill className="object-cover object-[center_top]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] to-transparent" />
      </div>

      {/* Texto esquerda */}
      <div className="relative z-10 w-full md:w-[55%] px-8 md:px-16 py-16">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          {/* Badge credencial */}
          <div className="inline-flex items-center gap-2 border border-[#d4a85340] rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4a853]" />
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#e8e0d0] mb-6">José Miranda</h2>
          {BIO_TEXT}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Layout D — Editorial íntimo ───────────────────────────────────────── */
/* Foto em moldura portrait à esquerda, texto à direita com tipografia grande */
function BioD({ n }: { n: number }) {
  return (
    <section className="relative overflow-hidden bg-[#0d0d0d] py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-center">

        {/* Foto — moldura portrait */}
        <motion.div
          className="relative w-full md:w-[38%] flex-shrink-0"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Spotlight atrás */}
          <div
            className="absolute -inset-8 pointer-events-none"
            style={{ background: `radial-gradient(ellipse 80% 70% at 50% 50%, rgba(212,168,83,0.12) 0%, transparent 70%)` }}
          />
          {/* Moldura */}
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#d4a85318]">
            <Image
              src={`/images/ze-foto-${n}.webp`}
              alt="José Miranda"
              fill
              className="object-cover object-[center_top]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d80] via-transparent to-transparent" />
          </div>
          {/* Nome sobreposto na moldura */}
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-[9px] tracking-[0.25em] uppercase text-[#d4a853] mb-1">Diplomado em Choro</p>
            <p className="text-white font-bold text-lg">José Miranda</p>
          </div>
        </motion.div>

        {/* Texto */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-4">Quem criou este método</p>
          <h2 className="text-5xl md:text-6xl font-bold text-[#e8e0d0] leading-[1.0] mb-8">
            José<br />Miranda
          </h2>
          {BIO_TEXT}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Layout E — Reverso: foto ESQUERDA, texto direita, sem moldura ─────── */
function BioE({ n }: { n: number }) {
  return (
    <section className="relative min-h-[80vh] overflow-hidden bg-[#0d0d0d] flex items-center">
      {/* Foto esquerda */}
      <div className="hidden md:block absolute left-0 top-0 bottom-0 w-[48%]">
        <Image src={`/images/ze-foto-${n}.webp`} alt="José Miranda" fill className="object-cover object-[center_top]" />
        <div className="absolute inset-0 bg-gradient-to-l from-[#0d0d0d] via-[#0d0d0d40] to-transparent" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 70% 60% at 52% 42%, rgba(212,168,83,0.14) 0%, transparent 70%)` }} />
      </div>
      {/* Foto mobile */}
      <div className="md:hidden relative w-full h-64">
        <Image src={`/images/ze-foto-${n}.webp`} alt="José Miranda" fill className="object-cover object-[center_top]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] to-transparent" />
      </div>
      {/* Texto direita */}
      <div className="relative z-10 w-full md:w-[55%] md:ml-auto px-8 md:px-16 py-16">
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-4">Quem criou este método</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#e8e0d0] mb-6">José Miranda</h2>
          {BIO_TEXT}
          <div className="mt-6 flex items-center gap-3">
            <span className="h-px w-8 bg-[#d4a85350]" />
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Layout F — Faixa: foto panorâmica no topo, texto emerge embaixo ───── */
function BioF({ n }: { n: number }) {
  return (
    <section className="relative overflow-hidden bg-[#0a0800]">
      {/* Foto — faixa panorâmica */}
      <div className="relative w-full" style={{ height: "55vh" }}>
        <Image src={`/images/ze-foto-${n}.webp`} alt="José Miranda" fill className="object-cover object-[center_15%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0800] via-transparent to-[#0a0800]" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0a0800] to-transparent" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 55% 55% at 50% 38%, rgba(212,168,83,0.16) 0%, transparent 65%)` }} />
        {/* Nome sobreposto na foto */}
        <div className="absolute bottom-8 left-0 right-0 text-center z-10">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#d4a853] mb-2">Quem criou este método</p>
          <h2 className="text-5xl md:text-7xl font-bold text-white leading-none">José Miranda</h2>
        </div>
      </div>
      {/* Texto abaixo */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 py-12 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <div className="inline-flex items-center gap-2 border border-[#d4a85340] rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4a853]" />
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
          </div>
          {BIO_TEXT}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Layout G — Grande: foto ocupa largura total, texto no canto esq. ──── */
function BioG({ n }: { n: number }) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#080808]">
      {/* Foto full-width — rosto posicionado no centro-direita */}
      <Image src={`/images/ze-foto-${n}.webp`} alt="José Miranda" fill className="object-cover object-[62%_top]" />

      {/* Vinheta nas bordas apenas — NÃO cobre o rosto */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 45%, rgba(0,0,0,0.55) 100%)`,
        }}
      />

      {/* Escuro APENAS atrás do bloco de texto — canto inferior esquerdo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 65% 60% at 10% 95%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.50) 50%, transparent 100%)`,
        }}
      />

      {/* Fundo inferior para fundir com a próxima seção */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#080808] to-transparent" />

      {/* Warm spotlight no rosto — centro-direita */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 45% 50% at 62% 38%, rgba(212,168,83,0.13) 0%, transparent 65%)`,
        }}
      />

      {/* Texto — canto inferior esquerdo */}
      <div className="absolute bottom-0 left-0 z-10 p-8 md:p-16 max-w-xl">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-[1.0]">José<br />Miranda</h2>
          {BIO_TEXT}
          <div className="mt-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#d4a85350]" />
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Página ─────────────────────────────────────────────────────────────── */
export default function OpcoesBio() {
  return (
    <div className="bg-[#0d0d0d]">

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex flex-wrap justify-center gap-x-3 gap-y-1 py-2 px-4 bg-black/95 backdrop-blur text-[10px] tracking-widest uppercase">
        <span className="text-[#d4a853]">B:</span>
        {FOTOS.map((f, i) => (
          <a key={`nb${f.n}`} href={`#b-${f.n}`} className="text-[#555] hover:text-white transition-colors">B{i + 1}</a>
        ))}
        <span className="text-[#d4a853] ml-2">D:</span>
        {FOTOS.map((f, i) => (
          <a key={`nd${f.n}`} href={`#d-${f.n}`} className="text-[#555] hover:text-white transition-colors">D{i + 1}</a>
        ))}
        <span className="text-[#d4a853] ml-2">E:</span>
        {FOTOS.map((f, i) => (
          <a key={`ne${f.n}`} href={`#e-${f.n}`} className="text-[#555] hover:text-white transition-colors">E{i + 1}</a>
        ))}
        <span className="text-[#d4a853] ml-2">F:</span>
        {FOTOS.map((f, i) => (
          <a key={`nf${f.n}`} href={`#f-${f.n}`} className="text-[#555] hover:text-white transition-colors">F{i + 1}</a>
        ))}
        <span className="text-[#d4a853] ml-2">G:</span>
        {FOTOS.map((f, i) => (
          <a key={`ng${f.n}`} href={`#g-${f.n}`} className="text-[#555] hover:text-white transition-colors">G{i + 1}</a>
        ))}
        <span className="text-[#f0a000] ml-3 font-bold">▶ G5:</span>
        {[1,2,3,4,5].map(v => (
          <a key={`v${v}`} href={`#g5-v${v}`} className="text-[#f0a000] hover:text-white transition-colors font-semibold">V{v}</a>
        ))}
        {["A","B","C"].map(v => (
          <a key={`va${v}`} href={`#g5-v${v}`} className="text-[#f0a000] hover:text-white transition-colors font-semibold">V{v}</a>
        ))}
        <a href="#g5-vX" className="text-[#00e5ff] hover:text-white transition-colors font-bold ml-1">VX</a>
        <a href="#g5-vY" className="text-[#00e5ff] hover:text-white transition-colors font-bold">VY</a>
        <span className="text-white ml-3">🖤</span>
        {[1,2,3].map(v => (
          <a key={`cp${v}`} href={`#g5-cp${v}`} className="text-white hover:text-[#d4a853] transition-colors font-semibold">CP{v}</a>
        ))}
      </nav>

      <div className="pt-12 pb-4 text-center">
        <p className="text-[#444] text-[10px] tracking-widest uppercase">seção bio · 12 combinações · escolha e me avisa</p>
      </div>

      {/* ── B ── */}
      <div className="px-6 pt-2 mb-1">
        <p className="text-[#d4a853] text-[10px] tracking-widest uppercase border-b border-[#d4a85330] pb-2">
          Layout B — Cinematográfica · foto direita 50%, texto esquerda
        </p>
      </div>
      {FOTOS.map((f, i) => (
        <div key={`b${f.n}`} id={`b-${f.n}`}>
          <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">B{i + 1} · {f.label}</div>
          <BioB n={f.n} />
        </div>
      ))}

      {/* ── D ── */}
      <div className="px-6 pt-6 mb-1">
        <p className="text-[#d4a853] text-[10px] tracking-widest uppercase border-b border-[#d4a85330] pb-2">
          Layout D — Editorial íntimo · moldura portrait à esquerda, texto à direita
        </p>
      </div>
      {FOTOS.map((f, i) => (
        <div key={`d${f.n}`} id={`d-${f.n}`}>
          <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">D{i + 1} · {f.label}</div>
          <BioD n={f.n} />
        </div>
      ))}

      {/* ── E ── */}
      <div className="px-6 pt-6 mb-1">
        <p className="text-[#d4a853] text-[10px] tracking-widest uppercase border-b border-[#d4a85330] pb-2">
          Layout E — Reverso · foto esquerda, texto direita (sem moldura)
        </p>
      </div>
      {FOTOS.map((f, i) => (
        <div key={`e${f.n}`} id={`e-${f.n}`}>
          <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">E{i + 1} · {f.label}</div>
          <BioE n={f.n} />
        </div>
      ))}

      {/* ── F ── */}
      <div className="px-6 pt-6 mb-1">
        <p className="text-[#d4a853] text-[10px] tracking-widest uppercase border-b border-[#d4a85330] pb-2">
          Layout F — Faixa · foto panorâmica no topo, nome sobreposto, texto abaixo
        </p>
      </div>
      {FOTOS.map((f, i) => (
        <div key={`f${f.n}`} id={`f-${f.n}`}>
          <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">F{i + 1} · {f.label}</div>
          <BioF n={f.n} />
        </div>
      ))}

      {/* ── G ── */}
      <div className="px-6 pt-6 mb-1">
        <p className="text-[#d4a853] text-[10px] tracking-widest uppercase border-b border-[#d4a85330] pb-2">
          Layout G — Grande · foto full-width, rosto visível, texto no canto inferior esquerdo
        </p>
      </div>
      {FOTOS.map((f, i) => (
        <div key={`g${f.n}`} id={`g-${f.n}`}>
          <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">G{i + 1} · {f.label}</div>
          <BioG n={f.n} />
        </div>
      ))}

      {/* ── G5 Variações (foto-7) ── */}
      <div className="px-6 pt-8 mb-1">
        <p className="text-[#d4a853] text-[10px] tracking-widest uppercase border-b border-[#d4a85330] pb-2">
          G5 Variações · foto-7 · 5 opções de posição do texto + escuridão do fundo
        </p>
      </div>

      {/* V1 refinado: texto no pescoço, gradiente escuro-para-claro de baixo para cima */}
      <div id="g5-v1">
        <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">V1 refinado · Texto começa no pescoço · escuro embaixo, claro na direção do rosto</div>
        <section className="relative overflow-hidden bg-[#080808]" style={{ height: "115vh" }}>
          {/* Foto — rosto no topo */}
          <Image src="/images/ze-foto-7.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />

          {/* Vinheta sutil nas bordas laterais e topo */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(0,0,0,0.45) 100%)` }} />

          {/* Gradiente principal: escuro embaixo, claro subindo em direção ao rosto
              — centro do radial na parte inferior-esquerda, fade natural para cima */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: `radial-gradient(ellipse 90% 65% at 28% 110%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.80) 28%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.10) 70%, transparent 100%)`
          }} />

          {/* Fundo sólido só na borda inferior (transição para próxima seção) */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#080808] to-transparent" />

          {/* Warm glow no rosto */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 40% 45% at 60% 30%, rgba(212,168,83,0.14) 0%, transparent 65%)` }} />

          {/* Texto — começa na metade do pescoço (~36% do topo) */}
          <div className="absolute left-0 z-10 px-8 md:px-16 max-w-xl" style={{ top: "36%" }}>
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-[1.0]">José<br />Miranda</h2>
            {BIO_TEXT}
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#d4a85350]" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
            </div>
          </div>
        </section>
      </div>

      {/* V2: texto mais acima, fundo muito escuro */}
      <div id="g5-v2">
        <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">V2 · Texto +5cm acima · fundo muito escuro</div>
        <section className="relative min-h-screen overflow-hidden bg-[#080808]">
          <Image src="/images/ze-foto-7.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 45%, rgba(0,0,0,0.55) 100%)` }} />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 75% 70% at 8% 92%, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.80) 40%, rgba(0,0,0,0.30) 70%, transparent 100%)` }} />
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#080808] to-transparent" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 45% 50% at 62% 38%, rgba(212,168,83,0.13) 0%, transparent 65%)` }} />
          <div className="absolute bottom-28 left-0 z-10 p-8 md:p-16 max-w-xl">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-[1.0]">José<br />Miranda</h2>
            {BIO_TEXT}
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#d4a85350]" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
            </div>
          </div>
        </section>
      </div>

      {/* V3: texto centralizado verticalmente, fundo escuro amplo */}
      <div id="g5-v3">
        <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">V3 · Texto no meio da tela · fundo escuro amplo atrás</div>
        <section className="relative min-h-screen overflow-hidden bg-[#080808] flex items-end md:items-center">
          <Image src="/images/ze-foto-7.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 45%, rgba(0,0,0,0.55) 100%)` }} />
          {/* Faixa escura vertical esquerda mais ampla */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: `linear-gradient(to right, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.80) 30%, rgba(0,0,0,0.30) 55%, transparent 100%)` }} />
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#080808] to-transparent" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 45% 50% at 62% 38%, rgba(212,168,83,0.13) 0%, transparent 65%)` }} />
          <div className="relative z-10 p-8 md:p-16 max-w-xl mb-16 md:mb-0">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-[1.0]">José<br />Miranda</h2>
            {BIO_TEXT}
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#d4a85350]" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
            </div>
          </div>
        </section>
      </div>

      {/* V4: texto acima, fundo com card semitransparente */}
      <div id="g5-v4">
        <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">V4 · Texto +3cm acima · card escuro atrás das letras</div>
        <section className="relative min-h-screen overflow-hidden bg-[#080808]">
          <Image src="/images/ze-foto-7.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 45%, rgba(0,0,0,0.55) 100%)` }} />
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#080808] to-transparent" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 45% 50% at 62% 38%, rgba(212,168,83,0.13) 0%, transparent 65%)` }} />
          <div className="absolute bottom-16 left-0 z-10 p-8 md:p-16 max-w-xl">
            {/* Card semitransparente atrás do texto */}
            <div className="absolute inset-0 rounded-2xl" style={{ background: `rgba(0,0,0,0.65)`, backdropFilter: `blur(2px)`, margin: `-16px` }} />
            <div className="relative z-10">
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-[1.0]">José<br />Miranda</h2>
              {BIO_TEXT}
              <div className="mt-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#d4a85350]" />
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* V5: texto acima, faixa escura diagonal */}
      <div id="g5-v5">
        <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">V5 · Texto +4cm acima · fundo radial escuro concentrado</div>
        <section className="relative min-h-screen overflow-hidden bg-[#080808]">
          <Image src="/images/ze-foto-7.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 45%, rgba(0,0,0,0.55) 100%)` }} />
          {/* Escuridão concentrada apenas embaixo à esquerda */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 60% 55% at 5% 88%, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.85) 30%, rgba(0,0,0,0.50) 55%, transparent 100%)` }} />
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#080808] to-transparent" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 45% 50% at 62% 38%, rgba(212,168,83,0.15) 0%, transparent 65%)` }} />
          <div className="absolute bottom-20 left-0 z-10 p-8 md:p-16 max-w-xl">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-[1.0]">José<br />Miranda</h2>
            {BIO_TEXT}
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#d4a85350]" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
            </div>
          </div>
        </section>
      </div>

      {/* ── VX — Híbrido: radial VA (rosto/fundo) + linear VB (texto) ── */}
      <div className="px-6 pt-8 mb-1">
        <p className="text-[#00e5ff] text-[10px] tracking-widest uppercase border-b border-[#00e5ff30] pb-2">
          VX · Híbrido: fundo/rosto do VA + sombreamento do texto do VB
        </p>
      </div>
      {/* VX — Híbrido limpo: radial VA (fundo) + linear VB (texto) */}
      <div id="g5-vX">
        <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">VX · Radial VA + Linear VB (sem bola)</div>
        <section className="relative overflow-hidden bg-[#080808]" style={{ height: "115vh" }}>
          <Image src="/images/ze-foto-7.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />
          {/* Vinheta borda */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(0,0,0,0.45) 100%)` }} />
          {/* Radial VA do canto */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 115% 95% at -5% 115%, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.88) 18%, rgba(0,0,0,0.70) 35%, rgba(0,0,0,0.40) 52%, rgba(0,0,0,0.12) 68%, transparent 85%)` }} />
          {/* Linear VB */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: `linear-gradient(to top right, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.85) 15%, rgba(0,0,0,0.65) 30%, rgba(0,0,0,0.35) 48%, rgba(0,0,0,0.08) 62%, transparent 75%)` }} />
          {/* Clareador cirúrgico do rosto — coordenadas detectadas por análise de pixels */}
          {/* Face detectada em 35.6% x 19.6% da imagem original (1471x1019) */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: `radial-gradient(ellipse 9% 12% at 35% 20%, rgba(255,235,195,0.30) 0%, rgba(255,235,195,0.10) 55%, transparent 100%)`
          }} />
          {/* Backlight sutil atrás de José */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 45% 50% at 62% 36%, rgba(212,168,83,0.10) 0%, transparent 70%)` }} />

          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#080808] to-transparent" />

          {/* Texto na posição do VB */}
          <div className="absolute bottom-16 left-0 z-10 p-8 md:p-16 max-w-xl">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-[1.0]">José<br />Miranda</h2>
            {BIO_TEXT}
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#d4a85350]" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
            </div>
          </div>
        </section>
      </div>

      {/* ── VY — V5 sombreamento + backlight quente atrás de José ── */}
      <div id="g5-vY">
        <div className="px-6 py-2 bg-[#111] text-[11px] text-[#00e5ff] tracking-wide">VY · Sombreamento V5 + backlight quente atrás</div>
        <section className="relative overflow-hidden bg-[#080808]" style={{ height: "115vh" }}>
          <Image src="/images/ze-foto-7.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />
          {/* Vinheta borda */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 45%, rgba(0,0,0,0.55) 100%)` }} />
          {/* V5: escuridão concentrada embaixo à esquerda (texto) */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 60% 55% at 5% 88%, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.85) 30%, rgba(0,0,0,0.50) 55%, transparent 100%)` }} />
          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#080808] to-transparent" />
          {/* Backlight quente ATRÁS de José — luz de palco no ombro/fundo */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 50% 55% at 62% 36%, rgba(212,168,83,0.30) 0%, rgba(212,168,83,0.12) 50%, transparent 80%)` }} />
          {/* Texto na posição VB */}
          <div className="absolute bottom-16 left-0 z-10 p-8 md:p-16 max-w-xl">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-[1.0]">José<br />Miranda</h2>
            {BIO_TEXT}
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#d4a85350]" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
            </div>
          </div>
        </section>
      </div>

      {/* ── Camisa preta — 3 versões com pouca sombra ── */}
      <div className="px-6 pt-8 mb-1">
        <p className="text-[#aaa] text-[10px] tracking-widest uppercase border-b border-[#44444430] pb-2">
          CAMISA PRETA · 3 versões com pouca sombra
        </p>
      </div>

      {/* CP1: pouca sombra, radial suave */}
      <div id="g5-cp1">
        <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">CP1 · Camisa preta · sombra suave inferior</div>
        <section className="relative overflow-hidden bg-[#080808]" style={{ height: "115vh" }}>
          <Image src="/images/ze-foto-7-camisa-preta.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 55%, rgba(0,0,0,0.40) 100%)` }} />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 90% 70% at -5% 115%, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.65) 25%, rgba(0,0,0,0.30) 48%, transparent 70%)` }} />
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#080808] to-transparent" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 40% 45% at 60% 30%, rgba(212,168,83,0.14) 0%, transparent 65%)` }} />
          <div className="absolute bottom-16 left-0 z-10 p-8 md:p-16 max-w-xl">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-[1.0]">José<br />Miranda</h2>
            {BIO_TEXT}
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#d4a85350]" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
            </div>
          </div>
        </section>
      </div>

      {/* CP2: sombra linear baixo→cima */}
      <div id="g5-cp2">
        <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">CP2 · Camisa preta · gradiente linear baixo→cima</div>
        <section className="relative overflow-hidden bg-[#080808]" style={{ height: "115vh" }}>
          <Image src="/images/ze-foto-7-camisa-preta.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 55%, rgba(0,0,0,0.40) 100%)` }} />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `linear-gradient(to top right, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.70) 20%, rgba(0,0,0,0.40) 40%, rgba(0,0,0,0.10) 60%, transparent 75%)` }} />
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#080808] to-transparent" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 40% 45% at 60% 30%, rgba(212,168,83,0.14) 0%, transparent 65%)` }} />
          <div className="absolute bottom-16 left-0 z-10 p-8 md:p-16 max-w-xl">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-[1.0]">José<br />Miranda</h2>
            {BIO_TEXT}
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#d4a85350]" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
            </div>
          </div>
        </section>
      </div>

      {/* CP3: mínima sombra — só vinheta nas bordas */}
      <div id="g5-cp3">
        <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">CP3 · Camisa preta · mínima sombra, só vinheta nas bordas</div>
        <section className="relative overflow-hidden bg-[#080808]" style={{ height: "115vh" }}>
          <Image src="/images/ze-foto-7-camisa-preta.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 55%, rgba(0,0,0,0.50) 100%)` }} />
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#080808] to-transparent" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 40% 45% at 60% 30%, rgba(212,168,83,0.14) 0%, transparent 65%)` }} />
          <div className="absolute bottom-16 left-0 z-10 p-8 md:p-16 max-w-xl">
            <div style={{ textShadow: `0 2px 20px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.8)` }}>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-[1.0]">José<br />Miranda</h2>
            </div>
            <div style={{ textShadow: `0 1px 12px rgba(0,0,0,0.85)` }}>
              {BIO_TEXT}
              <div className="mt-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#d4a85350]" />
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ── VA VB VC — baseadas no V4, sem borda, gradiente baixo-para-cima ── */}
      <div className="px-6 pt-8 mb-1">
        <p className="text-[#f0a000] text-[10px] tracking-widest uppercase border-b border-[#f0a00030] pb-2">
          G5 baseadas no V4 · legível sem borda · gradiente baixo → cima
        </p>
      </div>

      {/* VA: radial do canto inferior-esquerdo — claro sobe em direção ao rosto */}
      <div id="g5-vA">
        <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">VA · Radial do canto inferior-esq · fade natural para cima</div>
        <section className="relative overflow-hidden bg-[#080808]" style={{ height: "115vh" }}>
          <Image src="/images/ze-foto-7.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(0,0,0,0.45) 100%)` }} />
          {/* Escuro sobe do canto inferior-esq em direção ao rosto */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: `radial-gradient(ellipse 115% 95% at -5% 115%, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.88) 18%, rgba(0,0,0,0.70) 35%, rgba(0,0,0,0.40) 52%, rgba(0,0,0,0.12) 68%, transparent 85%)`
          }} />
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#080808] to-transparent" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 40% 45% at 60% 30%, rgba(212,168,83,0.14) 0%, transparent 65%)` }} />
          <div className="absolute bottom-16 left-0 z-10 p-8 md:p-16 max-w-xl">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-[1.0]">José<br />Miranda</h2>
            {BIO_TEXT}
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#d4a85350]" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
            </div>
          </div>
        </section>
      </div>

      {/* VB: painel esquerdo com gradiente linear baixo-para-cima, borda direita suave */}
      <div id="g5-vB">
        <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">VB · Gradiente linear baixo→cima · só no lado esquerdo</div>
        <section className="relative overflow-hidden bg-[#080808]" style={{ height: "115vh" }}>
          <Image src="/images/ze-foto-7.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(0,0,0,0.45) 100%)` }} />
          {/* Painel esquerdo: escuro embaixo, claro em cima, fade para direita */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: `linear-gradient(to top right, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.85) 15%, rgba(0,0,0,0.65) 30%, rgba(0,0,0,0.35) 48%, rgba(0,0,0,0.08) 62%, transparent 75%)`
          }} />
          {/* Clareador SÓ no rosto — radial pequeno, sem blend mode (não vaza para o fundo escuro) */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: `radial-gradient(ellipse 11% 14% at 55% 21%, rgba(255,230,185,0.18) 0%, rgba(255,230,185,0.06) 65%, transparent 100%)`
          }} />
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#080808] to-transparent" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 40% 45% at 60% 30%, rgba(212,168,83,0.14) 0%, transparent 65%)` }} />
          <div className="absolute bottom-16 left-0 z-10 p-8 md:p-16 max-w-xl">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-[1.0]">José<br />Miranda</h2>
            {BIO_TEXT}
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#d4a85350]" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
            </div>
          </div>
        </section>
      </div>

      {/* VC: como V4 mas o card usa gradiente baixo-para-cima (sem borda dura) */}
      <div id="g5-vC">
        <div className="px-6 py-2 bg-[#111] text-[11px] text-[#444] tracking-wide">VC · Card como V4 mas preenchido com gradiente (sem borda visível)</div>
        <section className="relative overflow-hidden bg-[#080808]" style={{ height: "115vh" }}>
          <Image src="/images/ze-foto-7.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(0,0,0,0.45) 100%)` }} />
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#080808] to-transparent" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 40% 45% at 60% 30%, rgba(212,168,83,0.14) 0%, transparent 65%)` }} />
          <div className="absolute bottom-16 left-0 z-10 p-8 md:p-16 max-w-xl">
            {/* Gradiente baixo→cima cobrindo o texto — sem borda dura */}
            <div className="absolute inset-0 pointer-events-none" style={{
              margin: "-32px -32px -32px -32px",
              background: `linear-gradient(to top, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.80) 30%, rgba(0,0,0,0.55) 60%, transparent 100%)`,
              maskImage: `radial-gradient(ellipse 100% 100% at 50% 100%, black 40%, transparent 100%)`,
              WebkitMaskImage: `radial-gradient(ellipse 100% 100% at 50% 100%, black 40%, transparent 100%)`,
            }} />
            <div className="relative z-10">
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-[1.0]">José<br />Miranda</h2>
              {BIO_TEXT}
              <div className="mt-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#d4a85350]" />
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
              </div>
            </div>
          </div>
        </section>
      </div>

    </div>
  );
}
