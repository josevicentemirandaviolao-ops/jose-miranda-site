import type { Metadata } from "next";
import Image from "next/image";
import { Montserrat } from "next/font/google";
import { CaixaHotmart } from "./caixa";
import { VideoOferta } from "./video";

// Oferta que aparece depois da compra do Arpejos (primeira etapa do funil da Hotmart).
export const metadata: Metadata = {
  title: "Oferta: Frases dos Mestres | José Miranda",
  description: "Oferta especial do Frases dos Mestres para quem acabou de comprar.",
  robots: { index: false, follow: false },
};

const VIDEO = "xvKHgT8QsWQ";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "800"] });

const ITENS = [
  "70 vídeos de baixarias, com análise harmônica e melódica",
  "Análise passo a passo de cada frase em cima da harmonia",
  "Playbacks lentos e rápidos para praticar",
  "Tablaturas e partituras",
  "Aulas de Primeiros Passos: leitura de tablatura, postura, mão direita, polegar, dedeira, mão esquerda e como ganhar velocidade",
  "Aulas de técnica: polegar arpejado, ligados e mordente",
  "Dicas de estudo e as músicas de onde vêm as frases",
  "Bônus: Dicionário de Acordes para violão 6 e 7 cordas",
  "Acesso vitalício",
];

// Efeito só desta página: aviso que pulsa devagar.
const EFEITOS = `
@keyframes pulsa-aviso { 0%,100% { box-shadow: 0 0 0 0 rgba(255,60,60,0); background-color: #b80d0d } 50% { box-shadow: 0 0 40px 6px rgba(255,60,60,.55); background-color: #e31616 } }
@keyframes balanca { 0%,100% { transform: scale(1) } 50% { transform: scale(1.035) } }
.aviso-pulsa { animation: pulsa-aviso 1.6s ease-in-out infinite }
.aviso-pulsa p:first-child { animation: balanca 1.6s ease-in-out infinite }
@media (prefers-reduced-motion: reduce) { .aviso-pulsa, .aviso-pulsa p:first-child { animation: none } }
`;

// Sete cordas que vibram uma depois da outra, como num dedilhado.
function SeteCordas() {
  return (
    <svg viewBox="0 0 300 78" className="w-full max-w-sm mx-auto" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const y = 9 + i * 10;
        const corda = (desvio: number) => `M4 ${y} Q150 ${y + desvio} 296 ${y}`;
        return (
          <path key={i} d={corda(0)} fill="none" stroke="#d4a853" strokeWidth={0.6 + i * 0.2} strokeLinecap="round" opacity={0.85}>
            <animate
              attributeName="d"
              dur="3s"
              begin={`${i * 0.16}s`}
              repeatCount="indefinite"
              keyTimes="0;0.04;0.08;0.12;0.16;0.2;0.25;0.3;1"
              values={[0, -13, 11, -9, 7, -4, 2, 0, 0].map(corda).join(";")}
            />
          </path>
        );
      })}
    </svg>
  );
}

function Filete() {
  return <span className="block h-px w-full max-w-xs mx-auto bg-gradient-to-r from-transparent via-[#d4a853] to-transparent" />;
}

export default function OfertaFrases() {
  return (
    <main className="bg-[#0d0d0d] text-[#e8e0d0] min-h-screen overflow-x-clip">
      <style>{EFEITOS}</style>
      {/* Primeira tela: cabe inteira no celular, e o vídeo fica com a altura que sobrar */}
      <div className="flex flex-col h-[100svh] min-h-[540px] max-h-[960px]">
      <div className="aviso-pulsa relative z-10 bg-[#c80f0f] px-4 py-3 md:py-5 text-center">
        <p className="text-white font-black uppercase leading-[1.05] text-[clamp(24px,4.2svh,34px)] md:text-5xl tracking-tight">
          Não feche esta página agora!
        </p>
        <p className="text-white text-[13px] md:text-lg leading-snug font-semibold mt-1.5 md:mt-2">
          Essa oferta só aparece uma vez. Se fechar a página, você perde o desconto.
        </p>
      </div>

      <section className="px-4 pt-3 pb-3 md:pt-5 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-[#d4a853] mb-1.5 md:mb-3">
            Parabéns por esse investimento
          </p>
          <h1 className="text-[clamp(20px,3.5svh,28px)] md:text-4xl font-bold leading-[1.12] text-white mb-1.5 md:mb-3">
            Você acabou de pegar o mapa. Agora aprenda a{" "}
            <span className="text-[#d4a853]">fazer baixarias com ele.</span>
          </h1>
          <p className="text-[#e8e0d0] text-sm md:text-lg font-semibold">
            Veja o vídeo até o fim antes de decidir.
          </p>
        </div>
      </section>

      <section className="relative flex-1 min-h-0 mb-3">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full max-h-[560px] aspect-[9/16] rounded-2xl overflow-hidden bg-black ring-1 ring-[#d4a85340]"
          style={{ boxShadow: "0 0 60px rgba(212,168,83,0.12), 0 20px 60px rgba(0,0,0,0.6)" }}
        >
          <VideoOferta id={VIDEO} titulo="Oferta: Frases dos Mestres" />
        </div>
      </section>
      </div>

      {/* Caixa de compra da Hotmart: os botões de aceitar e recusar ficam dentro dela */}
      <section id="comprar" className="px-4 pt-6 pb-12 scroll-mt-4">
        <div className="max-w-xl mx-auto">
          <p className="mb-4 text-center text-base text-[#c0b8a8] tabular-nums">
            De <span className="line-through">R$ 997</span> por{" "}
            <strong className="text-2xl font-black text-[#d4a853]">R$ 697</strong>, só agora
          </p>
          <CaixaHotmart />
        </div>
      </section>

      <Filete />

      <section className="px-4 py-12">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            O mapa você já tem. Agora veja o Dino 7 Cordas usando.
          </h2>
          <p className="text-[#c0b8a8] leading-relaxed mb-4">
            No curso de Arpejos e Escalas você ganha o mapeamento: arpejos, escalas, cromatismos e bordaduras. No Frases
            dos Mestres, você ouve como o Dino 7 Cordas usava tudo isso.
          </p>
          <p className="text-[#c0b8a8] leading-relaxed mb-10">
            Primeiro você toca a baixaria junto. Depois vem a análise, e é nela que entram todas as ferramentas do curso
            de Arpejos e Escalas. Um curso completa o outro.
          </p>
          {/* Capa de disco: o nome do curso por cima da foto do Dino */}
          <div className="relative -mx-4">
            <Image
              src="/images/dino-7-cordas.webp"
              alt="Dino 7 Cordas tocando violão"
              width={1100}
              height={793}
              className="w-[120%] max-w-none -ml-[14%] h-auto [mask-image:linear-gradient(to_bottom,#000_55%,transparent_95%)]"
            />
            <h3 className="relative uppercase leading-none -mt-6 md:-mt-12 mb-3" style={{ fontFamily: montserrat.style.fontFamily }}>
              <span className="block text-2xl md:text-3xl font-semibold tracking-[0.3em] text-white mb-2">Frases dos</span>
              <span className="block text-6xl md:text-8xl font-extrabold tracking-tight text-[#d4a853]">Mestres</span>
            </h3>
          </div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#888880] mb-2">As baixarias de Dino 7 Cordas</p>
          <div className="mb-6">
            <SeteCordas />
          </div>
          <p className="text-[#888880] leading-relaxed mb-8">Para violão de 6 e 7 cordas.</p>
          <ul className="space-y-3 text-left">
            {ITENS.map((item) => (
              <li key={item} className="flex gap-3 items-start bg-[#141414] border border-[#252525] rounded-xl p-4">
                <span className="text-[#d4a853] mt-0.5 shrink-0">✓</span>
                <span className="text-[#c0b8a8] text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="max-w-xl mx-auto bg-[#161616] border border-[#d4a85330] rounded-3xl p-8 text-center"
          style={{ boxShadow: "0 0 80px rgba(212,168,83,0.08), 0 20px 60px rgba(0,0,0,0.5)" }}
        >
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#d4a853] mb-6">30% de desconto, só agora</p>
          <p className="text-[#555550] text-sm mb-2 line-through tabular-nums">de R$ 997</p>
          <p className="text-6xl font-black text-[#d4a853] tracking-tight tabular-nums">R$ 697</p>
          <p className="text-[#888880] text-sm mt-1 mb-8 tabular-nums">à vista ou 12x de R$ 69,56</p>
          <a href="#comprar" className="btn-cta block w-full max-w-md mx-auto px-6 py-5 text-lg">
            SIM, QUERO ESSA OFERTA AGORA
          </a>
          <p className="text-[#ff5a5a] text-sm font-bold mt-4">Se fechar esta página, você não verá esse preço de novo.</p>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="max-w-xl mx-auto bg-[#0a1806] border-2 border-[#1e3a12] rounded-3xl p-8 text-center">
          <p className="text-[#5aaa30] font-black text-xl uppercase tracking-wide mb-3">Garantia de 7 dias</p>
          <p className="text-[#888880] leading-relaxed">
            Se não for para você, é só pedir o reembolso. Sem perguntas, o dinheiro volta inteiro.
          </p>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="max-w-xl mx-auto border-2 border-[#c80f0f] rounded-3xl p-8 text-center">
          <p className="text-[#ff5a5a] font-black uppercase text-2xl mb-3">Atenção: é só agora</p>
          <p className="text-[#e8e0d0] leading-relaxed mb-6">
            O único arrependimento que você pode ter é fechar esta página e não levar o Frases dos Mestres por esse preço.
            É a sua chance de juntar os dois estudos e mudar o seu jeito de tocar.
          </p>
          <a href="#comprar" className="btn-cta block w-full max-w-md mx-auto px-6 py-5 text-lg">
            QUERO JUNTAR OS DOIS
          </a>
        </div>
      </section>

      <Filete />

      <section className="px-4 py-12">
        <div className="max-w-xl mx-auto text-center">
          <Image
            src="/images/ze-foto-7.webp"
            alt="José Miranda"
            width={1471}
            height={1019}
            className="w-full h-auto rounded-2xl mb-6"
          />
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem ensina</p>
          <h2 className="text-3xl font-bold text-white mb-4">José Miranda</h2>
          <p className="text-[#b0a890] leading-relaxed">
            Violonista, compositor e professor diplomado pelo Conservatório de Tatuí, com mais de 30 anos de experiência.
          </p>
        </div>
      </section>
    </main>
  );
}
