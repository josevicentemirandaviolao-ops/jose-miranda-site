"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import { animate, motion, MotionValue, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { CONTORNO } from "@/components/contorno";

// Filete dourado que se abre do meio para os lados ao aparecer.
export function FileteDourado() {
  const calmo = useReducedMotion();
  return (
    <motion.div
      className="gold-line"
      initial={{ scaleX: calmo ? 1 : 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

// Perguntas e comentários (<details>) abrem e fecham deslizando. Sem script, funcionam normalmente.
export function AbrirDeslizando() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fechando = new WeakSet<HTMLDetailsElement>();
    function deslizar(d: HTMLDetailsElement, de: number, ate: number, fim?: () => void) {
      d.getAnimations().forEach((a) => a.cancel());
      d.style.overflow = "hidden";
      // quanto mais coisa abre, mais devagar, para não parecer um salto
      const duracao = ate > de ? Math.min(900, Math.max(450, (ate - de) * 0.6)) : 450;
      const a = d.animate({ height: [`${de}px`, `${ate}px`] }, { duration: duracao, easing: "ease" });
      a.onfinish = () => { d.style.overflow = ""; fim?.(); };
    }
    function aoClicar(ev: MouseEvent) {
      const resumo = (ev.target as Element).closest("summary");
      const d = resumo?.parentElement as HTMLDetailsElement | null;
      if (!resumo || !d || !d.animate) return;
      ev.preventDefault();
      const de = d.offsetHeight;
      if (d.open && !fechando.has(d)) {
        // altura fechada: o título mais a borda da caixa
        const ate = (resumo as HTMLElement).offsetHeight + d.offsetHeight - d.clientHeight;
        fechando.add(d);
        deslizar(d, de, ate, () => { d.open = false; fechando.delete(d); });
        return;
      }
      fechando.delete(d);
      d.getAnimations().forEach((a) => a.cancel());
      d.style.height = `${de}px`;
      d.open = true;
      // espera o conteúdo entrar na tela antes de medir
      requestAnimationFrame(() => requestAnimationFrame(() => {
        d.style.height = "";
        deslizar(d, de, d.offsetHeight);
      }));
    }
    document.addEventListener("click", aoClicar);
    return () => document.removeEventListener("click", aoClicar);
  }, []);
  return null;
}

// Filete de luz no contorno do José. Faz a mesma conta do "cover" alinhada pelo topo,
// para ficar exatamente em cima da foto. Sem script, não aparece.
export function FileteCorpo() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    const caixa = svg?.parentElement;
    if (!svg || !caixa) return;
    const medir = () => {
      const escala = Math.max(caixa.clientWidth / 1329, caixa.clientHeight / 1042);
      const largura = 1329 * escala;
      const altura = 1042 * escala;
      Object.assign(svg.style, {
        display: "block",
        width: `${largura}px`,
        height: `${altura}px`,
        left: `${(caixa.clientWidth - largura) * 0.5}px`,
        top: "0px",
      });
    };
    const tamanho = new ResizeObserver(medir);
    tamanho.observe(caixa);

    // Passa uma vez só, e só quando a pessoa pode ver: foto carregada,
    // topo na tela e aba visível.
    let vivo = true;
    let espera = 0;
    let naTela = false;
    let carregada = false;
    const tentar = () => {
      window.clearTimeout(espera);
      if (!vivo || !carregada || !naTela || document.visibilityState !== "visible") return;
      espera = window.setTimeout(() => {
        svg.classList.add("vai");
        tela.disconnect();
        document.removeEventListener("visibilitychange", tentar);
      }, 900);
    };
    const tela = new IntersectionObserver(([e]) => { naTela = e.intersectionRatio >= 0.6; tentar(); }, { threshold: [0, 0.6] });
    tela.observe(caixa);
    document.addEventListener("visibilitychange", tentar);
    const foto = caixa.closest("section")?.querySelector("img");
    const pronta = () => { carregada = true; tentar(); };
    if (foto) foto.decode().then(pronta, () => {});

    return () => {
      vivo = false;
      window.clearTimeout(espera);
      tamanho.disconnect();
      tela.disconnect();
      document.removeEventListener("visibilitychange", tentar);
    };
  }, []);
  return (
    <svg ref={ref} className="filete-corpo hidden absolute max-w-none overflow-visible pointer-events-none" viewBox="0 0 1329 1042" fill="none" aria-hidden="true">
      <path d={CONTORNO} pathLength={1000} stroke="#d4a853" strokeWidth={46} strokeOpacity={0.12} />
      <path d={CONTORNO} pathLength={1000} stroke="#e8b85a" strokeWidth={20} strokeOpacity={0.3} />
      <path d={CONTORNO} pathLength={1000} stroke="#fff3d0" strokeWidth={5} />
    </svg>
  );
}

// Progresso da rolagem com uma mola, para o movimento deslizar em vez de pular.
function useRolagem(opcoes: Parameters<typeof useScroll>[0]) {
  const { scrollYProgress } = useScroll(opcoes);
  return useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });
}

// A frase quase some no escuro e vai aparecendo palavra por palavra: a lógica fica visível.
export function Revela({ texto, className = "" }: { texto: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const calmo = useReducedMotion();
  const scrollYProgress = useRolagem({ target: ref, offset: ["start 0.9", "start 0.45"] });
  const palavras = texto.split(" ");
  return (
    <span ref={ref} className={`block ${className}`}>
      {palavras.map((p, i) => (
        <Palavra key={i} progresso={scrollYProgress} de={i / palavras.length} ate={(i + 1) / palavras.length} calmo={!!calmo}>
          {p}
        </Palavra>
      ))}
    </span>
  );
}

function Palavra({ children, progresso, de, ate, calmo }: {
  children: string; progresso: MotionValue<number>; de: number; ate: number; calmo: boolean;
}) {
  const opacity = useTransform(progresso, [de, ate], [0.1, 1]);
  return <><motion.span style={calmo ? undefined : { opacity }}>{children}</motion.span>{" "}</>;
}

// Dó maior com sétima, da 2ª à 5ª casa. Corda 0 é a mais aguda (em cima).
// [corda, casa, grau, desvio x e y enquanto está perdida]
const NOTAS = [
  [4, 3, "1", 150, -80], [3, 2, "3", 190, 40], [3, 5, "5", -170, -55], [2, 4, "7", 60, 70],
  [2, 5, "1", -215, 55], [1, 5, "3", -90, 100], [0, 3, "5", 120, 110],
] as const;
const casaX = (casa: number) => 55 + (casa - 2) * 70;
const cordaY = (corda: number) => 20 + corda * 24;

// As notas começam soltas pelo braço e se organizam em arpejo, uma a uma.
export function Arpejo() {
  const ref = useRef<SVGSVGElement>(null);
  const visivel = useInView(ref, { once: true, margin: "-110px" });
  const calmo = useReducedMotion();
  const junto = visivel || !!calmo;
  // cada toque no braço conta uma rodada nova, e as notas voltam a se juntar
  const [rodada, setRodada] = useState(0);
  const repetir = () => setRodada((r) => r + 1);
  return (
    <svg ref={ref} viewBox="0 0 320 168" className="w-full max-w-sm mx-auto mt-7 overflow-visible cursor-pointer select-none outline-none focus-visible:outline-2 focus-visible:outline-[#d4a853]"
      role="button" tabIndex={0} aria-label="Um arpejo se formando no braço do violão. Toque para ver de novo."
      onClick={repetir}
      onMouseDown={(e) => e.preventDefault()}
      style={{ WebkitTapHighlightColor: "transparent" }}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); repetir(); } }}
    >
      {/* área de toque: o braço inteiro, e não só as linhas */}
      <rect x="0" y="0" width="320" height="168" fill="transparent" />
      {[0, 1, 2, 3, 4, 5].map((s) => (
        <line key={s} x1="20" x2="300" y1={cordaY(s)} y2={cordaY(s)} stroke="#d4a853" strokeOpacity="0.4" strokeWidth={0.8 + s * 0.25} />
      ))}
      {[20, 90, 160, 230, 300].map((x) => (
        <line key={x} x1={x} x2={x} y1="20" y2="140" stroke="#e8e0d0" strokeOpacity="0.3" />
      ))}
      {[2, 3, 4, 5].map((n) => (
        <text key={n} x={casaX(n)} y="164" textAnchor="middle" fontSize="10" fill="#888880">{n}ª</text>
      ))}
      <motion.polyline
        key={`linha-${rodada}`}
        points={NOTAS.map(([s, f]) => `${casaX(f)},${cordaY(s)}`).join(" ")}
        fill="none" stroke="#fff3d0" strokeWidth="1.5"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={junto ? { pathLength: 1, opacity: 0.55 } : undefined}
        transition={calmo ? { duration: 0 } : { delay: 3.2, duration: 1.4 }}
      />
      {NOTAS.map(([s, f, grau, dx, dy], i) => (
        <motion.g
          key={`${rodada}-${i}`}
          initial={{ x: dx, y: dy, opacity: 0.35 }}
          animate={junto ? { x: 0, y: 0, opacity: 1 } : undefined}
          transition={calmo ? { duration: 0 } : { delay: 0.7 + i * 0.32, type: "spring", stiffness: 90, damping: 14 }}
        >
          <circle cx={casaX(f)} cy={cordaY(s)} r="10.5" fill={grau === "1" ? "#e8892e" : "#d4a853"} />
          <text x={casaX(f)} y={cordaY(s) + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#141000">{grau}</text>
        </motion.g>
      ))}
    </svg>
  );
}

// O número conta de zero até o valor quando aparece.
export function Contar({ ate }: { ate: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visivel = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const calmo = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !visivel || calmo) return;
    const conta = animate(0, ate, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => { el.textContent = String(Math.round(v)); },
    });
    return () => conta.stop();
  }, [visivel, calmo, ate]);
  return <span ref={ref}>{ate}</span>;
}

// A foto do currículo sai do preto e branco e da sombra, como um palco que acende.
export function Retrato({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const calmo = useReducedMotion();
  const scrollYProgress = useRolagem({ target: ref, offset: ["start 0.85", "start 0.15"] });
  const filter = useTransform(scrollYProgress, [0, 1], ["grayscale(1) brightness(0.35)", "grayscale(0) brightness(1)"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div className="absolute inset-0" style={calmo ? undefined : { filter, scale, transformOrigin: "60% 30%" }}>
        {children}
      </motion.div>
    </div>
  );
}

// Peça que chega inclinada e se endireita conforme a pessoa desce.
export function Assenta({ children, className, deitar = 0, virar = 0, girar = 0, lado = 0 }: {
  children: ReactNode; className?: string; deitar?: number; virar?: number; girar?: number; lado?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const calmo = useReducedMotion();
  const scrollYProgress = useRolagem({ target: ref, offset: ["start end", "start 0.35"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [deitar, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [virar, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [girar, 0]);
  const x = useTransform(scrollYProgress, [0, 1], [lado, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.78, 1]);
  return (
    <div ref={ref} className={className} style={{ perspective: 900 }}>
      <motion.div style={calmo ? undefined : { rotateX, rotateY, rotate, x, scale }}>{children}</motion.div>
    </div>
  );
}

// Selo da garantia: os 15 dias passam um a um enquanto o anel se fecha.
export function DiasGarantia({ dias }: { dias: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const visivel = useInView(ref, { once: true, margin: "-120px" });
  const calmo = useReducedMotion();
  const [dia, setDia] = useState(dias);
  useEffect(() => {
    if (calmo) return;
    if (!visivel) { setDia(0); return; }
    const conta = animate(0, dias, { duration: 3, ease: "linear", onUpdate: (v) => setDia(Math.floor(v)) });
    return () => conta.stop();
  }, [visivel, calmo, dias]);
  return (
    <div ref={ref} className="relative w-28 h-28 mx-auto mb-6">
      <svg viewBox="0 0 112 112" className="absolute inset-0 -rotate-90" aria-hidden="true">
        {Array.from({ length: dias }, (_, i) => (
          <circle key={i} cx="56" cy="56" r="52" fill="none" strokeWidth="5" pathLength={dias * 10}
            strokeDasharray={`7 ${dias * 10 - 7}`} strokeDashoffset={-i * 10}
            stroke={i < dia ? "#7ed348" : "#1e3a12"} style={{ transition: "stroke 0.2s" }} />
        ))}
      </svg>
      <div className="absolute inset-2.5 rounded-full bg-[#0d2008] flex flex-col items-center justify-center leading-none">
        <span className="text-[#5aaa30] text-[34px] font-black leading-none tabular-nums tracking-tight">{dia}</span>
        <span className="text-[#3a7a18] text-[9px] uppercase tracking-[0.18em] font-bold mt-1">{dia === 1 ? "dia" : "dias"}</span>
      </div>
    </div>
  );
}

// Traço dourado que desce pela borda do quadro.
export function Traco({ atraso = 0 }: { atraso?: number }) {
  // observa a caixa inteira: o traço começa com altura zero e sozinho nunca seria visto
  const ref = useRef<HTMLSpanElement>(null);
  const visivel = useInView(ref, { once: true, margin: "0px 0px -90px 0px" });
  const calmo = useReducedMotion();
  return (
    <span ref={ref} aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-[3px]">
      <motion.span
        className="block w-full h-full bg-[#d4a853] origin-top"
        initial={{ scaleY: 0 }}
        animate={visivel || calmo ? { scaleY: 1 } : undefined}
        transition={calmo ? { duration: 0 } : { delay: 0.35 + atraso, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </span>
  );
}

// Quadros numerados que chegam um depois do outro: 1, 2, 3.
export function Chega({ ordem, children }: { ordem: number; children: ReactNode }) {
  const calmo = useReducedMotion();
  return (
    <motion.div
      className="h-full"
      initial={calmo ? false : { opacity: 0, y: 70, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -90px 0px" }}
      transition={{ delay: ordem * 0.45, type: "spring", stiffness: 90, damping: 16 }}
    >
      {children}
    </motion.div>
  );
}

// O número acende logo depois que o quadro pousa.
export function Numero({ ordem, children }: { ordem: number; children: ReactNode }) {
  const calmo = useReducedMotion();
  return (
    <motion.div
      className="text-[#d4a853] text-xs font-bold tracking-widest mb-4 origin-left"
      initial={calmo ? false : { opacity: 0, scale: 2.4 }}
      whileInView={{ opacity: 0.8, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -90px 0px" }}
      transition={{ delay: 0.35 + ordem * 0.45, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
