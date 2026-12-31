"use client";

// A caixa abre uma vez: a tampa treme, sobe, a luz escapa em raios e depois fica pulsando.
// Três camadas da mesma foto (caixa apagada, caixa acesa e a tampa recortada), todas quadradas.
import { useEffect, useRef, useState } from "react";

// raios só para cima e para os lados, desiguais para parecer luz e não desenho
const RAIOS = [[-108, 7, 0.55], [-82, 4, 0.8], [-61, 9, 0.6], [-37, 3, 0.95], [-19, 8, 0.75], [2, 4, 1], [21, 10, 0.6], [44, 4, 0.9], [66, 8, 0.65], [88, 3, 0.8], [107, 6, 0.5]];
const LEQUE = `conic-gradient(from -120deg, transparent 0deg, ${RAIOS.map(([a, l, f]) =>
  `transparent ${a + 120 - l}deg, rgba(255,226,158,${f}) ${a + 120}deg, transparent ${a + 120 + l}deg`).join(", ")}, transparent 360deg)`;

// faíscas: para onde voam (em % da caixa), tamanho e atraso
const FAISCAS = [[-30, -34, 5, 0], [-19, -46, 3, 0.18], [-8, -52, 4, 0.05], [3, -44, 3, 0.3], [12, -55, 5, 0.12], [22, -40, 3, 0.02], [33, -33, 4, 0.22], [-38, -18, 3, 0.1], [40, -16, 3, 0.35], [-13, -30, 3, 0.42], [18, -26, 4, 0.48]];

export function Presente({ className = "" }: { className?: string }) {
  const caixa = useRef<HTMLDivElement>(null);
  const [abrindo, setAbrindo] = useState(false);

  // só começa com as três fotos prontas, para a tampa não abrir no vazio
  useEffect(() => {
    let vivo = true;
    const fotos = [...(caixa.current?.querySelectorAll("img") ?? [])];
    Promise.all(fotos.map((f) => f.decode().catch(() => {}))).then(() => vivo && setAbrindo(true));
    return () => { vivo = false; };
  }, []);

  return (
    <div
      ref={caixa}
      role="img"
      aria-label="Caixa de presente com laço dourado, se abrindo"
      className={`presente relative aspect-[6/5] ${abrindo ? "abrindo" : ""} ${className}`}
    >
      {/* as bordas da foto somem no fundo da página */}
      <div className="absolute inset-0 overflow-hidden [mask-image:radial-gradient(closest-side,#000_84%,transparent_100%)]">
        <div className="absolute left-0 top-[-14%] w-full aspect-square">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/presente-fechado.webp" alt="" fetchPriority="high" className="absolute inset-0 w-full h-full" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/presente-aberto.webp" alt="" fetchPriority="high" className="acesa absolute inset-0 w-full h-full" />
          {/* raios que saem de dentro, por trás da tampa */}
          <span className="raios" style={{ background: LEQUE }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/presente-tampa.webp" alt="" fetchPriority="high" className="tampa absolute inset-0 w-full h-full" />
        </div>
      </div>
      {/* clarão e faíscas por cima de tudo, podendo passar das bordas */}
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-[-14%] w-full aspect-square">
        <span className="raios raios-fora" style={{ background: LEQUE }} />
        <span className="clarao" />
        {FAISCAS.map(([x, y, t, atraso], i) => (
          <span key={i} className="faisca" style={{ width: t, height: t, "--x": `${x}cqw`, "--y": `${y}cqw`, animationDelay: `${1.15 + atraso}s` } as React.CSSProperties} />
        ))}
      </div>
    </div>
  );
}
