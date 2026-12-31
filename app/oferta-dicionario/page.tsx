import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { CaixaHotmart } from "../oferta-frases/caixa";
import { Capa } from "./capa";
import { Presente } from "./presente";
import { VideoOferta } from "../oferta-frases/video";

// Oferta do funil da Hotmart: segunda oferta de quem comprou Arpejos e primeira de quem comprou Técnica.
// Cara de presente, diferente da oferta da Frases, e texto que não supõe o que a pessoa fez antes.
export const metadata: Metadata = {
  title: "Um presente: Dominando os Acordes | José Miranda",
  description: "Um presente para o seu estudo de violão.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Um presente: Dominando os Acordes | José Miranda",
    description: "Um presente para o seu estudo de violão.",
    type: "website",
    images: [{ url: "/images/og-arpejos.jpg", width: 1200, height: 630, alt: "José Miranda" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Um presente: Dominando os Acordes | José Miranda",
    description: "Um presente para o seu estudo de violão.",
    images: ["/images/og-arpejos.jpg"],
  },
};

const VIDEO = "trw1594KDrs";

const ITENS = [
  "Dicionário de acordes em PDF clicável",
  "Mais de 2 horas de videoaulas",
  "Qualquer acorde e suas inversões, em qualquer região do braço",
  "Encadeamentos da linguagem do 7 cordas",
  "Exercícios de progressões com inversões",
  "Acesso vitalício",
];

export default function OfertaDicionario() {
  return (
    <main
      className="bg-[var(--fundo)] text-[var(--texto)] min-h-screen overflow-x-clip"
      // o mesmo vinho do fundo da foto do presente, com dourado
      style={{ "--fundo": "#1c0a0d", "--cartao": "#2e1216", "--texto": "#f6ead9", "--suave": "#c9a9a6", "--destaque": "#e6c17a", "--tinta": "#1c0a0d" } as CSSProperties}
    >
      {/* Primeira tela: cabe inteira no celular, e o vídeo fica com a altura que sobrar */}
      <div className="flex flex-col h-[100svh] min-h-[540px] max-h-[960px]">
      <header className="overflow-x-clip px-5 pt-2 pb-3 text-center" style={{ background: "radial-gradient(90% 55% at 50% 30%, #33151a 0%, #1c0a0d 100%)" }}>
        <Presente className="mx-auto mb-1 h-[clamp(130px,25svh,300px)]" />
        <h1 className="mx-auto max-w-xl text-[clamp(22px,3.8svh,32px)] md:text-4xl font-bold leading-[1.15]">
          Antes de ir, quero te entregar <span className="text-[var(--destaque)]">um presente.</span>
        </h1>
        <p className="mx-auto mt-2 max-w-sm text-sm md:text-lg leading-snug font-semibold">
          30% de desconto no Dominando os Acordes. Veja no vídeo.
        </p>
      </header>

      <section className="relative flex-1 min-h-0 mb-3">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full max-h-[560px] aspect-[9/16] rounded-2xl overflow-hidden bg-black ring-1 ring-[var(--destaque)]">
          <VideoOferta id={VIDEO} titulo="Um presente: Dominando os Acordes" />
        </div>
      </section>
      </div>

      <section id="presente" className="px-4 pt-6 pb-12 scroll-mt-4">
        <div className="max-w-xl mx-auto rounded-3xl border border-[var(--destaque)] bg-[var(--cartao)] p-6 text-center">
          <p className="text-lg font-bold text-[var(--texto)]">
            Seu presente: 30% de desconto
          </p>
          <p className="mt-5 text-[var(--suave)] line-through tabular-nums">de R$ 397</p>
          <p className="text-5xl md:text-6xl font-black text-[var(--destaque)] tabular-nums">R$ 277,90</p>
          <p className="mt-1 text-sm text-[var(--suave)] tabular-nums">à vista ou 12x de R$ 27,74</p>
          <p className="mt-4 text-sm font-semibold">Esse preço é só aqui e agora.</p>
        </div>
        {/* Caixa de compra da Hotmart: os botões de aceitar e recusar ficam dentro dela */}
        <div className="max-w-xl mx-auto mt-4">
          <CaixaHotmart />
        </div>
      </section>

      <section className="px-4 pb-10">
        <div className="max-w-xl mx-auto text-center">
          <Capa />
          <ul className="mt-8 space-y-3 text-left">
            {ITENS.map((item) => (
              <li key={item} className="flex gap-3 items-start bg-[var(--cartao)] rounded-xl p-4">
                <span className="text-[var(--destaque)] shrink-0">✓</span>
                <span className="text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-4 pb-14 text-center">
        <div className="max-w-xl mx-auto">
          <p className="text-[var(--destaque)] font-black uppercase text-lg mb-2">Garantia de 7 dias</p>
          <p className="text-[var(--suave)] leading-relaxed mb-8">
            Se não gostar, é só pedir o reembolso e o dinheiro volta inteiro.
          </p>
          <a href="#presente" className="inline-block rounded-full bg-[var(--destaque)] px-8 py-4 text-lg font-black text-[var(--tinta)]">
            QUERO MEU PRESENTE
          </a>
        </div>
      </section>
    </main>
  );
}
