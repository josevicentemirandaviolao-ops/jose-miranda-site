import type { Metadata } from "next";
import Image from "next/image";
import { Montserrat } from "next/font/google";
import { CaixaHotmart } from "../oferta-frases/caixa";
import { VideoOferta } from "../oferta-frases/video";
import { BlurFade } from "@/components/ui/blur-fade";
import { Arpejo, Assenta, DiasGarantia, FileteDourado } from "@/components/efeitos";

// Oferta que aparece depois da compra do Dicionário de Acordes (funil 133475 da Hotmart).
export const metadata: Metadata = {
  title: "Oferta: Arpejos e Escalas | José Miranda",
  description: "Oferta especial do Arpejos e Escalas para quem acabou de comprar.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Oferta: Arpejos e Escalas | José Miranda",
    description: "Oferta especial do Arpejos e Escalas para quem acabou de comprar.",
    type: "website",
    images: [{ url: "/images/og-arpejos.jpg", width: 1200, height: 630, alt: "José Miranda" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oferta: Arpejos e Escalas | José Miranda",
    description: "Oferta especial do Arpejos e Escalas para quem acabou de comprar.",
    images: ["/images/og-arpejos.jpg"],
  },
};

const VIDEO = "f0WfxrUbI6M";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "800"] });

const ITENS = [
  "Mais de 130 vídeos, com dicas de digitação e de como pensar cada arpejo e escala",
  "Apostila interativa e clicável, para usar no celular, tablet ou computador",
  "Arpejos, escalas, cromatismos e bordaduras para violão de 6 e 7 cordas",
  "Bônus: cromatismos, com aulas e cadernos de exercícios",
  "Bônus: bordaduras, o sotaque da música brasileira",
];

// Efeito só desta página: aviso que pulsa e título que balança, como na oferta da Frases.
const EFEITOS = `
@keyframes pulsa-aviso { 0%,100% { box-shadow: 0 0 0 0 rgba(255,60,60,0); background-color: #b80d0d } 50% { box-shadow: 0 0 40px 6px rgba(255,60,60,.55); background-color: #e31616 } }
@keyframes balanca { 0%,100% { transform: scale(1) } 50% { transform: scale(1.035) } }
.aviso-pulsa { animation: pulsa-aviso 1.6s ease-in-out infinite }
.aviso-pulsa p:first-child { animation: balanca 1.6s ease-in-out infinite }
@media (prefers-reduced-motion: reduce) { .aviso-pulsa, .aviso-pulsa p:first-child { animation: none } }
`;

export default function OfertaArpejos() {
  return (
    <main className="bg-[#0d0d0d] text-[#e8e0d0] min-h-screen overflow-x-clip">
      <style>{EFEITOS}</style>
      <div className="aviso-pulsa relative z-10 bg-[#c80f0f] px-4 py-3 md:py-5 text-center">
        <p className="text-white font-black uppercase leading-[1.05] text-[clamp(24px,7vw,34px)] md:text-5xl tracking-tight">
          Não feche esta página agora!
        </p>
        <p className="text-white text-[13px] md:text-lg leading-snug font-semibold mt-1.5 md:mt-2">
          Essa oferta só aparece uma vez. Se fechar a página, você perde o desconto.
        </p>
      </div>

      <section className="px-4 pt-5 pb-4 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-[#d4a853] mb-2">
            Parabéns por esse investimento
          </p>
          <h1 className="text-[clamp(23px,6.4vw,30px)] md:text-4xl font-bold leading-[1.15] text-white mb-2">
            Você já tem os acordes. Agora aprenda a{" "}
            <span className="text-[#d4a853]">caminhar entre eles.</span>
          </h1>
          <p className="text-sm md:text-lg font-semibold">Veja o vídeo até o fim antes de decidir.</p>
        </div>
      </section>

      <section className="px-3 pb-2">
        <div className="max-w-2xl mx-auto aspect-video rounded-2xl overflow-hidden bg-black ring-1 ring-[#d4a85340]"
          style={{ boxShadow: "0 0 60px rgba(212,168,83,0.12), 0 20px 60px rgba(0,0,0,0.6)" }}
        >
          <VideoOferta id={VIDEO} titulo="Oferta: Arpejos e Escalas" />
        </div>
      </section>

      {/* Caixa de compra da Hotmart: os botões de aceitar e recusar ficam dentro dela */}
      <section id="comprar" className="px-4 pt-4 pb-12 scroll-mt-4">
        <div className="max-w-xl mx-auto">
          <BlurFade inView>
            <p className="mb-4 text-center text-base text-[#c0b8a8] tabular-nums">
              De <span className="line-through">R$ 397</span> por{" "}
              <strong className="text-2xl font-black text-[#d4a853]">R$ 167</strong>, ou 12x de R$ 17,27, só agora
            </p>
          </BlurFade>
          <CaixaHotmart />
        </div>
      </section>

      <FileteDourado />

      <section className="px-4 py-12">
        <div className="max-w-xl mx-auto text-center">
          <BlurFade inView>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">O acorde é a casa. O arpejo é o caminho.</h2>
            <p className="text-[#c0b8a8] leading-relaxed">
              No Dicionário você aprende onde estão os acordes e suas inversões. Aqui você aprende os arpejos e as escalas
              que ligam um no outro, na linguagem do samba e do choro. Um curso completa o outro.
            </p>
          </BlurFade>
          <div className="mb-10">
            <Arpejo />
          </div>
          <Assenta deitar={45}>
            <Image
              src="/images/curso-aula.webp"
              alt="Aula do curso: José com o violão, o diagrama do braço e a mão em detalhe"
              width={1280}
              height={720}
              className="w-full h-auto rounded-2xl ring-1 ring-[#d4a85360]"
            />
          </Assenta>
          <h3 className="uppercase leading-none mt-8 mb-8" style={{ fontFamily: montserrat.style.fontFamily }}>
            <BlurFade xOffset={-70} yOffset={0} inView>
              <span className="block text-4xl md:text-6xl font-extrabold tracking-tight text-[#d4a853]">Arpejos</span>
            </BlurFade>
            <BlurFade delay={0.15} xOffset={70} yOffset={0} inView>
              <span className="block text-4xl md:text-6xl font-extrabold tracking-tight text-white">e Escalas</span>
            </BlurFade>
            <BlurFade delay={0.3} inView>
              <span className="block text-sm md:text-base font-semibold tracking-[0.3em] text-[#888880] mt-3">6 e 7 cordas</span>
            </BlurFade>
          </h3>
          <ul className="space-y-3 text-left">
            {ITENS.map((item, i) => (
              <li key={item}>
                <BlurFade delay={i * 0.07} xOffset={i % 2 ? 70 : -70} yOffset={0} inView>
                  <div className="flex gap-3 items-start bg-[#141414] border border-[#252525] rounded-xl p-4">
                    <span className="text-[#d4a853] mt-0.5 shrink-0">✓</span>
                    <span className="text-[#c0b8a8] text-sm leading-relaxed">{item}</span>
                  </div>
                </BlurFade>
              </li>
            ))}
          </ul>
          {/* mesma entrada da apostila na página principal */}
          <div className="w-4/5 mx-auto mt-10">
            <Assenta virar={-55} girar={-7}>
              <div className="reflexo-passa rounded-2xl" style={{ boxShadow: "0 30px 70px rgba(0,0,0,0.7), 0 0 70px rgba(212,168,83,0.30)" }}>
                <Image
                  src="/images/curso-apostila.webp"
                  alt="Página da apostila com partitura, tablatura e diagramas do braço"
                  width={900}
                  height={1490}
                  className="w-full h-auto rounded-2xl ring-1 ring-[#d4a85360]"
                />
              </div>
            </Assenta>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <BlurFade inView>
          <div className="max-w-xl mx-auto bg-[#161616] border border-[#d4a85330] rounded-3xl p-8 text-center"
            style={{ boxShadow: "0 0 80px rgba(212,168,83,0.08), 0 20px 60px rgba(0,0,0,0.5)" }}
          >
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#d4a853] mb-6">50% de desconto, só agora</p>
            <p className="text-[#555550] text-sm mb-2 line-through tabular-nums">de R$ 397</p>
            <p className="text-6xl font-black text-[#d4a853] tracking-tight tabular-nums mb-2">R$ 167</p>
            <p className="text-[#c0b8a8] text-base tabular-nums mb-8">ou 12x de R$ 17,27</p>
            <a href="#comprar" className="btn-cta block w-full max-w-md mx-auto px-6 py-5 text-lg">
              SIM, QUERO ESSA OFERTA AGORA
            </a>
            <p className="text-[#ff5a5a] text-sm font-bold mt-4">Se fechar esta página, você não verá esse preço de novo.</p>
          </div>
        </BlurFade>
      </section>

      <section className="px-4 pb-12">
        <BlurFade inView>
          <div className="max-w-xl mx-auto bg-[#0a1806] border-2 border-[#1e3a12] rounded-3xl p-8 text-center">
            <DiasGarantia dias={15} />
            <p className="text-[#5aaa30] font-black text-xl uppercase tracking-wide mb-3">Garantia de 15 dias</p>
            <p className="text-[#888880] leading-relaxed">
              Se não for para você, é só pedir o reembolso. Sem perguntas, o dinheiro volta inteiro.
            </p>
          </div>
        </BlurFade>
      </section>

      <FileteDourado />

      <section className="px-4 py-12">
        <div className="max-w-xl mx-auto text-center">
          <Assenta deitar={30}>
            <Image src="/images/ze-foto-7.webp" alt="José Miranda" width={1471} height={1019} className="w-full h-auto rounded-2xl mb-6" />
          </Assenta>
          <BlurFade inView>
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem ensina</p>
          <h2 className="text-3xl font-bold text-white mb-4">José Miranda</h2>
          <p className="text-[#b0a890] leading-relaxed">
            Violonista, compositor e professor diplomado pelo Conservatório de Tatuí, com mais de 30 anos de experiência.
          </p>
          </BlurFade>
        </div>
      </section>
    </main>
  );
}
