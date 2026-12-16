"use client";
import Image from "next/image";
import { useState, useRef, useCallback } from "react";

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

export default function OpcoesBio() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  // Posição do brilho do rosto (% da seção)
  const [face, setFace] = useState({ x: 29, y: 20, w: 8, h: 11, op: 0.18 });
  const [copied, setCopied] = useState(false);

  const getPos = useCallback((e: React.MouseEvent | MouseEvent) => {
    const el = sectionRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    return { x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) };
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    dragging.current = true;
    const pos = getPos(e);
    if (pos) setFace(f => ({ ...f, x: pos.x, y: pos.y }));

    const onMove = (ev: MouseEvent) => {
      if (!dragging.current) return;
      const p = getPos(ev);
      if (p) setFace(f => ({ ...f, x: +p.x.toFixed(1), y: +p.y.toFixed(1) }));
    };
    const onUp = () => { dragging.current = false; window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }, [getPos]);

  const css = `radial-gradient(ellipse ${face.w}% ${face.h}% at ${face.x}% ${face.y}%, rgba(255,230,190,${face.op}) 0%, rgba(255,230,190,${+(face.op*0.28).toFixed(2)}) 60%, transparent 100%)`;

  const copyCSS = () => {
    navigator.clipboard.writeText(css);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#0d0d0d] min-h-screen">

      {/* Painel de controle */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur border-b border-[#333] px-4 py-2 flex flex-wrap items-center gap-3 text-[11px]">
        <span className="text-[#d4a853] font-bold tracking-widest">EDITOR BIO</span>
        <span className="text-[#555]">|</span>
        <span className="text-[#888]">Arraste na foto para posicionar o brilho do rosto</span>
        <span className="text-[#555]">|</span>

        <label className="flex items-center gap-1 text-[#aaa]">
          W <input type="range" min="3" max="25" value={face.w} onChange={e => setFace(f=>({...f,w:+e.target.value}))} className="w-16 accent-amber-400" />
          <span className="text-white w-5">{face.w}%</span>
        </label>
        <label className="flex items-center gap-1 text-[#aaa]">
          H <input type="range" min="3" max="30" value={face.h} onChange={e => setFace(f=>({...f,h:+e.target.value}))} className="w-16 accent-amber-400" />
          <span className="text-white w-5">{face.h}%</span>
        </label>
        <label className="flex items-center gap-1 text-[#aaa]">
          Op <input type="range" min="1" max="40" value={Math.round(face.op*100)} onChange={e => setFace(f=>({...f,op:+e.target.value/100}))} className="w-16 accent-amber-400" />
          <span className="text-white w-6">{Math.round(face.op*100)}%</span>
        </label>

        <span className="text-[#555]">|</span>
        <span className="text-[#00e5ff] font-mono">X:{face.x.toFixed(1)}% Y:{face.y.toFixed(1)}%</span>

        <button
          onClick={copyCSS}
          className="ml-auto px-3 py-1 bg-[#d4a853] text-black text-[10px] font-bold tracking-widest rounded hover:bg-amber-400 transition-colors"
        >
          {copied ? "✓ COPIADO" : "COPIAR CSS"}
        </button>
      </div>

      {/* Seção VX com editor */}
      <div className="pt-10">
        <section
          ref={sectionRef}
          className="relative overflow-hidden bg-[#080808] cursor-crosshair select-none"
          style={{ height: "115vh" }}
          onMouseDown={handleMouseDown}
        >
          <Image src="/images/ze-foto-7.webp" alt="José Miranda" fill className="object-cover object-[62%_top]" />

          {/* Gradientes fixos do VX */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(0,0,0,0.45) 100%)` }} />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 115% 95% at -5% 115%, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.88) 18%, rgba(0,0,0,0.70) 35%, rgba(0,0,0,0.40) 52%, rgba(0,0,0,0.12) 68%, transparent 85%)` }} />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `linear-gradient(to top right, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.85) 15%, rgba(0,0,0,0.65) 30%, rgba(0,0,0,0.35) 48%, rgba(0,0,0,0.08) 62%, transparent 75%)` }} />
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 45% 50% at 62% 36%, rgba(212,168,83,0.10) 0%, transparent 70%)` }} />

          {/* Brilho do rosto — controlado pelo editor */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: css }} />

          {/* Marcador visual do centro */}
          <div
            className="absolute pointer-events-none"
            style={{
              left: `${face.x}%`,
              top: `${face.y}%`,
              transform: "translate(-50%, -50%)",
              width: `${face.w * 2}%`,
              paddingTop: `${face.h * 2}%`,
              border: "1px dashed rgba(255,220,100,0.6)",
              borderRadius: "50%",
            }}
          />
          <div
            className="absolute pointer-events-none"
            style={{
              left: `${face.x}%`,
              top: `${face.y}%`,
              transform: "translate(-50%, -50%)",
              width: 8,
              height: 8,
              background: "#ffdc64",
              borderRadius: "50%",
              boxShadow: "0 0 0 2px rgba(0,0,0,0.8)",
            }}
          />

          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#080808] to-transparent pointer-events-none" />

          {/* Texto */}
          <div className="absolute bottom-16 left-0 z-10 p-8 md:p-16 max-w-xl pointer-events-none">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-[1.0]">José<br />Miranda</h2>
            {BIO_TEXT}
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#d4a85350]" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro · Conservatório de Tatuí/SP</span>
            </div>
          </div>
        </section>

        {/* CSS output */}
        <div className="p-4 bg-[#0a0a0a] border-t border-[#222]">
          <p className="text-[10px] text-[#555] mb-1 tracking-widest uppercase">CSS gerado</p>
          <code className="text-[11px] text-[#00e5ff] break-all font-mono">{css}</code>
        </div>
      </div>
    </div>
  );
}
