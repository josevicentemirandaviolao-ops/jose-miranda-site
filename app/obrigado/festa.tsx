"use client";

// Comemoração da página de parabéns: chuva de folha de ouro, título que brilha e passos que acendem.
// Um toque no "Parabéns!" solta a festa de novo.

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const OUROS = [
  ["#ffeeb8", "#a8741f"],
  ["#f0cd7a", "#86590f"],
  ["#d4a853", "#6d480b"],
  ["#fff8e6", "#c9a96a"],
  ["#f2a94e", "#96540f"],
];

type Papel = {
  x: number; y: number; vx: number; vy: number;
  l: number; a: number; giro: number; vGiro: number; vira: number; vVira: number;
  cor: string[]; fita: boolean; atraso: number;
};

const sorte = (de: number, ate: number) => de + Math.random() * (ate - de);

function criar(larg: number, alt: number): Papel[] {
  const total = larg < 700 ? 170 : 280;
  return Array.from({ length: total }, (_, i) => {
    // dois canhões nos cantos de baixo, e uma parte que cai do alto logo depois
    const doAlto = i % 4 === 0;
    const lado = i % 2 === 0 ? 1 : -1;
    const fita = i % 11 === 0;
    const perto = sorte(0.65, 1.35);
    return {
      x: doAlto ? sorte(0, larg) : lado === 1 ? -10 : larg + 10,
      y: doAlto ? sorte(-alt * 0.35, -20) : alt * sorte(0.86, 0.98),
      vx: doAlto ? sorte(-60, 60) : lado * larg * sorte(0.4, 2.7),
      vy: doAlto ? sorte(0, 120) : -alt * sorte(1.7, 3.5),
      l: (fita ? 3.5 : sorte(7, 11)) * perto,
      a: (fita ? sorte(26, 40) : sorte(10, 17)) * perto,
      giro: sorte(0, Math.PI * 2),
      vGiro: sorte(-4, 4),
      vira: sorte(0, Math.PI * 2),
      vVira: sorte(5, 12),
      cor: OUROS[i % OUROS.length],
      fita,
      atraso: doAlto ? sorte(0.5, 1.1) : sorte(0, 0.18),
    };
  });
}

function Chuva({ rodada }: { rodada: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const calmo = useReducedMotion();
  useEffect(() => {
    const tela = ref.current;
    const c = tela?.getContext("2d");
    if (!tela || !c || calmo) return;
    const larg = window.innerWidth;
    const alt = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    tela.width = larg * dpr;
    tela.height = alt * dpr;
    const papeis = criar(larg, alt);
    let quadro = 0;
    let antes = 0;
    let tempo = 0;
    const passo = (agora: number) => {
      const dt = antes ? Math.min((agora - antes) / 1000, 0.033) : 0.016;
      antes = agora;
      tempo += dt;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, larg, alt);
      let vivos = 0;
      for (const p of papeis) {
        if (tempo < p.atraso) { vivos++; continue; }
        p.vx -= p.vx * 3 * dt;
        p.vy += (alt * 1.05 - p.vy * 3) * dt;
        p.vira += p.vVira * dt;
        p.giro += p.vGiro * dt;
        p.x += (p.vx + Math.sin(p.vira * 0.5) * 45) * dt;
        p.y += p.vy * dt;
        if (p.y > alt + 40) continue;
        vivos++;
        const face = Math.cos(p.vira);
        c.save();
        c.translate(p.x, p.y);
        c.rotate(p.giro);
        // o papel vira no ar: a largura encolhe e a cor muda quando mostra o avesso
        const brilho = c.createLinearGradient(-p.l, -p.a / 2, p.l, p.a / 2);
        const frente = face > 0;
        brilho.addColorStop(0, frente ? p.cor[0] : p.cor[1]);
        brilho.addColorStop(1, p.cor[1]);
        if (p.fita) {
          const onda = Math.sin(p.vira) * p.l * 2.4;
          c.strokeStyle = brilho;
          c.lineWidth = p.l;
          c.lineCap = "round";
          c.beginPath();
          c.moveTo(0, -p.a / 2);
          c.bezierCurveTo(onda, -p.a / 6, -onda, p.a / 6, 0, p.a / 2);
          c.stroke();
        } else {
          c.scale(Math.max(Math.abs(face), 0.08), 1);
          c.fillStyle = brilho;
          c.fillRect(-p.l / 2, -p.a / 2, p.l, p.a);
        }
        c.restore();
      }
      if (vivos) quadro = requestAnimationFrame(passo);
      else c.clearRect(0, 0, larg, alt);
    };
    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [rodada, calmo]);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 h-full w-full" />;
}

const ESTILO = `
.parabens-ouro { background: linear-gradient(105deg,#b98a2e 0%,#f6dd9a 30%,#fffaf0 45%,#f0cd7a 58%,#b98a2e 100%); background-size: 250% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: reluz 3.6s ease-in-out infinite; }
@keyframes reluz { 0% { background-position: 100% 0 } 60%, 100% { background-position: 0% 0 } }
@media (prefers-reduced-motion: reduce) { .parabens-ouro { animation: none; background-position: 40% 0 } }
`;

export function Parabens() {
  const [rodada, setRodada] = useState(0);
  const calmo = useReducedMotion();
  return (
    <>
      <style>{ESTILO}</style>
      <Chuva rodada={rodada} />
      <h1 className="text-6xl md:text-7xl font-bold mb-4">
        <motion.button
          key={rodada}
          type="button"
          onClick={() => setRodada((r) => r + 1)}
          onMouseDown={(e) => e.preventDefault()}
          aria-label="Parabéns! Toque para comemorar de novo."
          className="parabens-ouro cursor-pointer select-none px-2 pb-2 leading-tight outline-none focus-visible:outline-2 focus-visible:outline-[#d4a853]"
          style={{ WebkitTapHighlightColor: "transparent" }}
          initial={calmo ? false : { scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 13, delay: 0.1 }}
        >
          Parabéns!
        </motion.button>
      </h1>
    </>
  );
}

// Um passo da linha do tempo: o número acende e a linha desce até o próximo.
function Passo({ numero, titulo, texto, ultimo }: { numero: number; titulo: string; texto: string; ultimo: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const visivel = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const calmo = useReducedMotion();
  const vez = calmo ? 0 : (numero - 1) * 0.55;
  const aceso = visivel || !!calmo;
  return (
    <li ref={ref} className="relative flex gap-5 pb-9 last:pb-0">
      {!ultimo && (
        <motion.span
          className="absolute left-6 top-12 bottom-0 w-px origin-top bg-gradient-to-b from-[#d4a853] to-[#d4a85333]"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: aceso ? 1 : 0 }}
          transition={{ delay: vez + 0.25, duration: calmo ? 0 : 0.5, ease: "easeInOut" }}
        />
      )}
      <motion.span
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#d4a853] text-xl font-black"
        initial={{ backgroundColor: "#0d0d0d", color: "#d4a853", scale: 0.8, boxShadow: "0 0 0px rgba(212,168,83,0)" }}
        animate={aceso ? {
          backgroundColor: "#d4a853", color: "#0d0d0d", scale: 1,
          boxShadow: ["0 0 0px rgba(212,168,83,0)", "0 0 44px rgba(246,221,154,0.9)", "0 0 24px rgba(212,168,83,0.45)"],
        } : undefined}
        transition={{ delay: vez, duration: calmo ? 0 : 0.6 }}
      >
        {numero}
      </motion.span>
      <motion.div
        className="pt-1"
        initial={{ opacity: 0, x: 24 }}
        animate={aceso ? { opacity: 1, x: 0 } : undefined}
        transition={{ delay: vez + 0.1, duration: calmo ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-lg font-bold text-white mb-1">{titulo}</p>
        <p className="text-[#c0b8a8] leading-relaxed">{texto}</p>
      </motion.div>
    </li>
  );
}

export function Passos({ passos }: { passos: { titulo: string; texto: string }[] }) {
  return (
    <ol className="text-left mb-12 overflow-x-clip">
      {passos.map((p, i) => (
        <Passo key={p.titulo} numero={i + 1} ultimo={i === passos.length - 1} {...p} />
      ))}
    </ol>
  );
}
