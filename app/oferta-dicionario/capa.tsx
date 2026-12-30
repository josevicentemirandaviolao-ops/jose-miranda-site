// Bloco com o nome do curso: foto, nome, diagramas e cifras.
import Image from "next/image";
import { Montserrat } from "next/font/google";
import { Acordes } from "./acordes";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "800"] });

export function Capa() {
  return (
    <div>
      <Image
        src="/images/ze-foto-8.webp"
        alt="José Miranda tocando violão"
        width={1242}
        height={1055}
        className="w-full h-auto [mask-image:linear-gradient(to_bottom,#000_60%,transparent_96%)]"
      />
      <h3 className="relative uppercase leading-none -mt-3 md:-mt-8 mb-8" style={{ fontFamily: montserrat.style.fontFamily }}>
        <span className="block text-2xl md:text-3xl font-semibold tracking-[0.3em] text-[var(--texto)] mb-2">Dominando os</span>
        <span className="block text-6xl md:text-8xl font-extrabold tracking-tight text-[var(--destaque)]">Acordes</span>
      </h3>
      <Acordes />
      <p className="text-xs tracking-[0.3em] uppercase text-[var(--suave)] mt-4">acordes e inversões</p>
    </div>
  );
}
