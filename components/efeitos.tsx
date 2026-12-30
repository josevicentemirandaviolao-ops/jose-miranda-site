"use client";

import { ReactNode, useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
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

// Perguntas e comentários (<details>) abrem deslizando. Sem script, abrem normalmente.
export function AbrirDeslizando() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    function aoClicar(ev: MouseEvent) {
      const resumo = (ev.target as Element).closest("summary");
      const d = resumo?.parentElement as HTMLDetailsElement | null;
      if (!resumo || !d || d.open || !d.animate) return;
      ev.preventDefault();
      const de = d.offsetHeight;
      d.style.height = `${de}px`;
      d.open = true;
      // espera o conteúdo entrar na tela antes de medir
      requestAnimationFrame(() => requestAnimationFrame(() => {
        d.style.height = "";
        d.animate({ height: [`${de}px`, `${d.offsetHeight}px`] }, { duration: 450, easing: "ease" });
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

// A frase começa embaçada e ganha foco conforme a pessoa desce.
export function GanhaFoco({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const calmo = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.55"] });
  const filter = useTransform(scrollYProgress, [0, 1], ["blur(9px)", "blur(0px)"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  return (
    <motion.span ref={ref} className={`block ${className}`} style={calmo ? undefined : { filter, opacity }}>
      {children}
    </motion.span>
  );
}

// A imagem cresce junto com a rolagem.
export function Cresce({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const calmo = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={calmo ? undefined : { scale }}>{children}</motion.div>
    </div>
  );
}

// O número conta de zero até o valor quando aparece.
export function Contar({ ate }: { ate: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visivel = useInView(ref, { once: true, margin: "-80px" });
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
