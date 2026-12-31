"use client";

// Diagramas do Dó maior e das duas inversões, no 7 cordas (a sétima fica sem tocar).
// Cordas da mais grave para a mais aguda: -1 não toca, 0 solta, número é a casa.
// As notas chegam do nada e se encaixam no braço; o baixo, que é o que muda, chega por último.
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";

const ACORDES = [
  { nome: "C", casas: [-1, -1, 3, 2, 0, 1, 0] },
  { nome: "C/E", casas: [-1, 0, 3, 2, 0, 1, 0] },
  { nome: "C/G", casas: [-1, 3, 3, 2, 0, 1, 0] },
];

function Diagrama({ nome, casas, ordem, junto, calmo }: { nome: string; casas: number[]; ordem: number; junto: boolean; calmo: boolean }) {
  const x = (corda: number) => 8 + corda * 12;
  const baixo = casas.findIndex((casa) => casa >= 0);
  const vez = (corda: number) => (calmo ? 0 : ordem * 0.45 + (corda === baixo ? 0.75 : corda * 0.08));
  return (
    <svg viewBox="0 0 88 136" className="w-full overflow-visible" aria-label={`Acorde ${nome}`} role="img">
      <text x="44" y="132" textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--destaque)">{nome}</text>
      <rect x="8" y="34" width="72" height="3" fill="var(--texto)" />
      {[1, 2, 3, 4].map((t) => (
        <line key={t} x1="8" x2="80" y1={35 + t * 19} y2={35 + t * 19} stroke="var(--suave)" strokeWidth="1" />
      ))}
      {casas.map((_, corda) => (
        <line key={corda} x1={x(corda)} x2={x(corda)} y1="35" y2="111" stroke="var(--suave)" strokeWidth="1" />
      ))}
      {casas.map((casa, corda) => {
        // cada nota parte de um lado diferente, sempre o mesmo para não piscar na montagem
        const angulo = (ordem * 7 + corda) * 2.4;
        const fora = { opacity: 0, scale: 2.6, x: Math.cos(angulo) * 70, y: Math.sin(angulo) * 70 };
        const no = { opacity: 1, scale: 1, x: 0, y: 0 };
        const chegada = calmo
          ? { duration: 0 }
          : { delay: vez(corda), type: "spring" as const, stiffness: 120, damping: 13, opacity: { delay: vez(corda), duration: 0.3 } };
        const cy = casa > 0 ? 35 + casa * 19 - 9.5 : 26;
        return (
          <g key={corda}>
            {corda === baixo && !calmo && (
              <motion.circle
                cx={x(corda)} cy={cy} r="5" fill="none" stroke="var(--destaque)" strokeWidth="1.5"
                initial={{ opacity: 0, scale: 1 }}
                animate={junto ? { opacity: [0, 0.9, 0], scale: [1, 1, 3] } : undefined}
                transition={{ delay: vez(corda) + 0.35, duration: 0.8 }}
              />
            )}
            <motion.g initial={calmo ? false : fora} animate={junto ? no : fora} transition={chegada}>
              {casa > 0 ? (
                <circle cx={x(corda)} cy={cy} r="5" fill="var(--destaque)" />
              ) : (
                <text x={x(corda)} y="29" textAnchor="middle" fontSize="9" fill={casa === 0 ? "var(--texto)" : "var(--suave)"}>
                  {casa === 0 ? "○" : "×"}
                </text>
              )}
            </motion.g>
          </g>
        );
      })}
    </svg>
  );
}

export function Acordes() {
  const ref = useRef<HTMLDivElement>(null);
  const visivel = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });
  const calmo = !!useReducedMotion();
  // cada toque conta uma rodada nova, e as notas chegam de novo
  const [rodada, setRodada] = useState(0);
  const repetir = () => setRodada((r) => r + 1);
  return (
    <div
      ref={ref}
      className="grid grid-cols-3 gap-4 max-w-sm mx-auto cursor-pointer select-none outline-none focus-visible:outline-2 focus-visible:outline-[var(--destaque)]"
      role="button"
      tabIndex={0}
      aria-label="Acordes de Dó e inversões. Toque para ver as notas chegando de novo."
      onClick={repetir}
      onMouseDown={(e) => e.preventDefault()}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); repetir(); } }}
      style={{ WebkitTapHighlightColor: "transparent" }}
    >
      {ACORDES.map((a, i) => (
        <Diagrama key={`${rodada}-${a.nome}`} ordem={i} junto={visivel || calmo} calmo={calmo} {...a} />
      ))}
    </div>
  );
}
