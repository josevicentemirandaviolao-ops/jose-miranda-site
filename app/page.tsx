"use client";

import { useEffect, useRef, useSyncExternalStore, ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Lenis from "lenis";
import { BlurFade } from "@/components/ui/blur-fade";
import { VideoYoutube } from "@/components/video-youtube";
import { enviar, linkHotmart, observarPagina, PosicaoCompra } from "@/lib/rastreamento";
import { BotaoPreferenciasCookies } from "@/components/cookies";
import { DepoimentosEscritos } from "@/components/depoimentos-escritos";
import { AbrirDeslizando, Arpejo, Assenta, Chega, Contar, DiasGarantia, FileteCorpo, FileteDourado, Retrato, Revela, Traco, Numero } from "@/components/efeitos";

const CHECKOUT = "https://pay.hotmart.com/U88185022F?checkoutMode=10&hotfeature=51";
const VSL_ID = "mgEPakRqe3k";
const WHATSAPP = "https://api.whatsapp.com/send/?phone=5514981450413&text=Ol%C3%A1%2C+tenho+d%C3%BAvidas+sobre+o+Curso+Arpejos+e+Escalas.&type=phone_number&app_absent=0";

/* ── Componentes base ──────────────────────────────────────── */

function GoldLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-3 mb-5">
      <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#d4a85350] max-w-[40px]" />
      <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#d4a853]">
        {children}
      </span>
      <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#d4a85350] max-w-[40px]" />
    </div>
  );
}

// Parâmetros da URL (vazio no HTML gerado no build).
const semAssinatura = () => () => {};
function useParametros() {
  return useSyncExternalStore(semAssinatura, () => window.location.search, () => "");
}

function CtaButton({ size = "lg", posicao }: { size?: "lg" | "md"; posicao: PosicaoCompra }) {
  const parametros = useParametros();
  const pad = size === "lg" ? "px-6 md:px-10 py-5 text-base" : "px-8 py-4 text-sm";
  return (
    <a
      href={linkHotmart(CHECKOUT, parametros, posicao)}
      onClick={() => enviar("clique_comprar", { posicao })}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-cta ${pad} block w-full max-w-md mx-auto`}
    >
      QUERO DOMINAR O VIOLÃO BRASILEIRO
      <div className="text-[11px] md:text-xs font-normal opacity-70 mt-1 tracking-wide tabular-nums whitespace-nowrap">
        R$397 à vista &nbsp;·&nbsp; ou parcelado em até 12x
      </div>
    </a>
  );
}

function TrustBadges() {
  const items = ["Acesso imediato", "Garantia 15 dias", "Acesso vitalício", "100% seguro"];
  return (
    <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-5">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-1.5 text-xs text-[#555550]">
          <span className="w-1 h-1 rounded-full bg-[#d4a85340]" />
          {t}
        </span>
      ))}
    </div>
  );
}

/* ── Página principal ──────────────────────────────────────── */

export default function LandingPage() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    function raf(time: number) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  useEffect(() => observarPagina(), []);

  return (
    <main className="bg-[#0d0d0d] text-[#e8e0d0] overflow-x-clip">
      <AbrirDeslizando />

      {/* ── HERO — layout C5 (retrato) ───────────────── */}
      <section id="hero" className="relative min-h-[100svh] md:min-h-screen overflow-hidden bg-[#0a0800] flex flex-col">
        <div className="relative w-full overflow-hidden flex-1 min-h-[30svh] md:flex-none md:h-[65vh]">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: `radial-gradient(ellipse 55% 55% at 50% 36%, rgba(255,200,110,0.30), rgba(212,168,83,0.10) 55%, transparent 100%)` }}
          />
          {/* Foto e filete na mesma caixa, para se mexerem juntos */}
          <div className="absolute inset-0 translate-y-7 scale-[1.08] origin-top md:translate-y-6 md:scale-100 max-md:[mask-image:linear-gradient(to_bottom,#000_65%,transparent_84%)]">
            <Image
              src="/images/ze-capa.webp"
              alt="José Miranda"
              fill
              className="object-cover object-top"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0800] via-transparent to-[#0a0800]" />
          <div className="absolute -bottom-px left-0 right-0 h-48 bg-gradient-to-t from-[#0a0800] from-[2px] to-transparent" />
          {/* Acima dos degradês, para o filete aparecer no corpo todo */}
          <div className="absolute inset-0 translate-y-7 scale-[1.08] origin-top md:translate-y-6 md:scale-100 pointer-events-none">
            <FileteCorpo />
          </div>
        </div>
        <div className="relative z-10 flex flex-col items-center text-center px-6 -mt-14 md:-mt-20 pb-5 md:pb-8 lg:pb-16">
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#d4a853] mb-3 md:mb-5">
              Conservatório de Tatuí · +30 anos de música
            </p>
            <h1 className="text-[28px] md:text-6xl font-bold leading-[1.1] md:leading-[1.05] text-white mb-3 md:mb-5">
              Mapeie os arpejos, escalas{" "}<br className="hidden md:block" />e cromatismos do{" "}
              <span className="text-[#d4a853] whitespace-nowrap">violão brasileiro</span>
            </h1>
            <p className="text-[#999] text-sm md:text-base leading-relaxed max-w-lg mx-auto order-2 mt-4 md:order-none md:mt-0 md:mb-10">
              Aprenda a linguagem do violão brasileiro de 6 e 7 cordas e entenda a lógica por trás de cada baixaria, em qualquer tom, sem depender de cifra.
            </p>
            <div className="order-1 md:order-none w-full">
              <CtaButton size="lg" posicao="topo" />
            </div>
            <div className="order-3 md:order-none">
              <TrustBadges />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── VSL ─────────────────────────────────────── */}
      <section id="vsl" className="py-10 lg:py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <BlurFade className="text-center mb-10" inView>
            <GoldLabel>Assista antes de decidir</GoldLabel>
            <h2 className="text-2xl md:text-3xl font-bold text-[#e8e0d0]">Veja como o método funciona</h2>
          </BlurFade>
          <BlurFade delay={0.1} inView>
            <div className="relative rounded-2xl overflow-hidden aspect-video shadow-2xl ring-1 ring-[#d4a85325]"
              style={{ boxShadow: "0 0 60px rgba(212, 168, 83, 0.08), 0 20px 60px rgba(0,0,0,0.6)" }}
            >
              <VideoYoutube id={VSL_ID} titulo="Vídeo de vendas" video="vendas" />
            </div>
          </BlurFade>
        </div>
      </section>

      <FileteDourado />

      {/* ── PAIN POINTS ───────────────────────────────── */}
      <section id="dor" className="py-12 lg:py-24 px-4 bg-[#111111]">
        <div className="max-w-3xl mx-auto">
          <BlurFade inView>
            <GoldLabel>O que trava a maioria</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Você aprende baixaria atrás de baixaria.
              <Revela className="text-[#d4a853]" texto="Mas a lógica por trás continua invisível." />
            </h2>
            <p className="text-[#888880] text-lg mb-10">
              Baixaria é a frase que o violão faz nos graves, no choro, no samba e também em outros estilos. Dá pra decorar dezenas delas e mesmo assim não saber por que funcionam. Sem esse entendimento, cada música nova começa do zero.
            </p>
          </BlurFade>
          <div className="grid md:grid-cols-2 gap-3">
            {[
              "Você toca a baixaria certa e não sabe explicar por que ela serve ali",
              "Quer montar a sua própria baixaria e não tem de onde partir",
              "Aprende a frase num tom e ela não serve em nenhum outro",
              "Sabe que o caminho passa pelos arpejos, mas ninguém te mostrou como estudar",
              "Olha uma tablatura nova e enxerga números, não enxerga o raciocínio",
              "Decora uma posição nova e esquece a anterior, porque nada se liga a nada",
            ].map((text, i) => (
              <BlurFade key={i} delay={i * 0.07} xOffset={i % 2 ? 70 : -70} yOffset={0} inView className="h-full">
                <div className="bg-[#141414] border border-[#252525] rounded-xl p-4 flex gap-3 items-start h-full">
                  <span className="text-[#d4a85340] mt-0.5 shrink-0 font-light">•</span>
                  <span className="text-[#c0b8a8] text-sm leading-relaxed">{text}</span>
                </div>
              </BlurFade>
            ))}
          </div>
          <BlurFade delay={0.3} inView className="mt-10">
            <div className="bg-[#1a1200] border border-[#d4a85325] rounded-2xl p-6 text-center">
              <p className="text-[#d4a853] font-semibold text-lg mb-2">A culpa não é sua.</p>
              <p className="text-[#888880] leading-relaxed">
                A culpa é do método que você aprendeu. Decorar desenho sem entender a lógica enche o braço de posições soltas, que não conversam entre si. Enquanto a música for a mesma, funciona. Na primeira mudança, não sobra do que se segurar.
              </p>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* ── SOLUTION ─────────────────────────────────── */}
      <section id="solucao" className="py-12 lg:py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <BlurFade inView>
            <GoldLabel>A diferença</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Aprenda a{" "}
              <span className="text-[#d4a853]">linguagem</span>
              {" "}do violão 6 e 7 cordas,<br className="hidden md:block" /> não só os desenhos.
            </h2>
            <p className="text-[#888880] text-lg leading-relaxed mb-12">
              Aqui você não recebe frases prontas pra copiar. Você recebe o raciocínio: como o arpejo se constrói, como a escala se move e onde o cromatismo entra. É esse entendimento que faz a baixaria parar de ser desenho decorado.
            </p>
          </BlurFade>
          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {[
              { title: "Pensar em graus, não em posições", desc: "1ª, 3ª, 5ª, 7ª. Quando você sabe qual grau está tocando, o braço deixa de ser um mapa decorado." },
              { title: "Entender a baixaria que você ouve", desc: "Você analisa a frase, vê por que ela funciona naquele acorde e consegue levá-la pra outro tom." },
              { title: "Fazer a baixaria copiada virar sua", desc: "Copiar os mestres continua sendo parte do caminho. A diferença é que a frase copiada vira vocabulário, em vez de mais um desenho solto." },
            ].map((card, i) => (
              <Chega key={i} ordem={i}>
                <div className="bg-[#161616] border border-[#d4a85318] rounded-2xl p-6 text-left h-full"
                  style={{ boxShadow: "inset 0 1px 0 rgba(212,168,83,0.08)" }}
                >
                  <Numero ordem={i}>0{i + 1}</Numero>
                  <h3 className="font-bold text-[#e8e0d0] mb-2">{card.title}</h3>
                  <p className="text-[#888880] text-sm leading-relaxed">{card.desc}</p>
                </div>
              </Chega>
            ))}
          </div>
          <BlurFade delay={0.2} inView>
            <CtaButton posicao="solucao" />
            <TrustBadges />
          </BlurFade>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────── */}
      <section id="depoimentos" className="py-12 lg:py-24 px-4 bg-[#111111]">
        <div className="max-w-4xl mx-auto">
          <BlurFade className="text-center mb-12" inView>
            <GoldLabel>Resultado real</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold">
              O que os alunos dizem
            </h2>
          </BlurFade>
          <div className="max-w-2xl mx-auto">
            {[
              { id: "LGyxic3d7yg", label: "Compilado de alunos" },
            ].map((video, i) => (
              <BlurFade key={video.id} delay={i * 0.1} inView>
                <div className="acende bg-[#161616] border border-[#242424] rounded-2xl overflow-hidden">
                  <div className="aspect-video">
                    <VideoYoutube id={video.id} titulo="Depoimento de aluno" video="depoimento" capa="/images/capa-depoimentos.webp" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#1e1e1e]">
                    <div className="text-[#555550] text-xs">{video.label}</div>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
          <DepoimentosEscritos />
          <BlurFade className="mt-12 text-center" inView>
            <p className="flex items-center justify-center gap-3">
              <svg viewBox="0 0 28 20" className="w-11 h-8 shrink-0" aria-hidden="true">
                <rect width="28" height="20" rx="5" fill="#ff0000" />
                <path d="M11 5.5v9l8-4.5z" fill="white" />
              </svg>
              <span className="text-5xl md:text-6xl font-black leading-none text-white whitespace-nowrap tabular-nums">
                <Contar ate={100} /> mil
              </span>
            </p>
            <p className="mt-3 text-base text-[#c0b8a8]">inscritos no canal do José no YouTube</p>
          </BlurFade>
        </div>
      </section>

      {/* ── POR DENTRO ────────────────────────────── */}
      <section id="por_dentro" className="py-12 lg:py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <BlurFade inView>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Veja o curso por dentro</h2>
            <figure className="mb-10">
              <Assenta deitar={45}>
                <div className="reflexo-passa rounded-2xl" style={{ boxShadow: "0 30px 60px rgba(0,0,0,0.6), 0 0 50px rgba(212,168,83,0.18)" }}>
                  <Image src="/images/curso-aula.webp" alt="Aula do curso: José com o violão, o diagrama do braço e a mão em detalhe" width={1280} height={720} className="w-full h-auto rounded-2xl ring-1 ring-[#d4a85360]" />
                </div>
              </Assenta>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <Assenta lado={-110} girar={-10}>
                  <Image src="/images/curso-aula-2.webp" alt="Aula do curso com os graus do arpejo na partitura" width={900} height={506} className="w-full h-auto rounded-xl ring-1 ring-[#d4a85360]" />
                </Assenta>
                <Assenta lado={110} girar={10}>
                  <Image src="/images/curso-aula-3.webp" alt="Aula do curso com a mão no braço em detalhe e a partitura" width={900} height={506} className="w-full h-auto rounded-xl ring-1 ring-[#d4a85360]" />
                </Assenta>
              </div>
              <figcaption className="text-xs text-[#888880] mt-2">Trechos das aulas em vídeo</figcaption>
            </figure>
            <figure className="max-w-[280px] mx-auto mb-10">
              <Assenta virar={-55} girar={-7}>
                <div className="reflexo-passa rounded-2xl" style={{ boxShadow: "0 30px 70px rgba(0,0,0,0.7), 0 0 70px rgba(212,168,83,0.30)" }}>
                  <Image src="/images/curso-apostila.webp" alt="Página da apostila com partitura, tablatura e diagramas do braço" width={900} height={1490} className="w-full h-auto rounded-2xl ring-1 ring-[#d4a85360]" />
                </div>
              </Assenta>
              <figcaption className="text-xs text-[#888880] mt-4">Uma página da apostila</figcaption>
            </figure>
            <CtaButton posicao="conteudo" />
            <TrustBadges />
          </BlurFade>
        </div>
      </section>

      <FileteDourado />

      {/* ── FOR WHO ───────────────────────────────────── */}
      <section id="para_quem" className="py-12 lg:py-24 px-4 bg-[#111111]">
        <div className="max-w-4xl mx-auto">
          <BlurFade className="text-center mb-12" inView>
            <h2 className="text-3xl md:text-4xl font-bold">
              O curso é <span className="text-[#d4a853]">pra você</span>?
            </h2>
          </BlurFade>
          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            <BlurFade delay={0.1} xOffset={-70} yOffset={0} inView className="h-full">
              <div className="bg-[#0a1806] border border-[#1e3a12] rounded-2xl p-6 h-full">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-5 h-5 rounded-full bg-[#1e3a12] border border-[#2a5018] flex items-center justify-center">
                    <span className="text-[#5aaa30] text-xs font-black leading-none">✓</span>
                  </div>
                  <span className="font-bold text-[#5aaa30] text-base tracking-wide">É pra você se:</span>
                </div>
                <ul className="space-y-3.5">
                  {[
                    "Já toca violão e quer entender a lógica por trás da linguagem do violão 6 e 7 cordas",
                    "Quer um caminho organizado, em vez de ficar juntando pedaços sozinho",
                    "Tem violão de 6 ou 7 cordas e está comprometido com a prática regular",
                    "Quer as ferramentas para entender as baixarias que sustentam o samba e o choro",
                  ].map((t, i) => (
                    <li key={i} className="flex gap-3 text-sm text-[#c0b8a8] leading-relaxed">
                      <span className="text-[#3a7a18] mt-0.5 shrink-0">·</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </BlurFade>
            <BlurFade delay={0.2} xOffset={70} yOffset={0} inView className="h-full">
              <div className="bg-[#160808] border border-[#3a1212] rounded-2xl p-6 h-full">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-5 h-5 rounded-full bg-[#3a1212] border border-[#4a1a1a] flex items-center justify-center">
                    <span className="text-[#cc3030] text-xs font-black leading-none">×</span>
                  </div>
                  <span className="font-bold text-[#cc3030] text-base tracking-wide">Não é pra você se:</span>
                </div>
                <ul className="space-y-3.5">
                  {[
                    "Nunca tocou violão: você precisa de conhecimento básico do instrumento",
                    "Quer decorar padrões prontos: aqui você aprende a entender, não a memorizar",
                    "Busca um atalho de 7 dias, porque fundamento não se resolve em atalho",
                    "Não está disposto a dedicar 20 a 30 minutos por dia de estudo",
                  ].map((t, i) => (
                    <li key={i} className="flex gap-3 text-sm text-[#c0b8a8] leading-relaxed">
                      <span className="text-[#7a2020] mt-0.5 shrink-0">·</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* ── 7 STRINGS DOUBT — layout D2 cinematográfico ── */}
      <section id="pergunta" className="relative bg-[#060606] overflow-hidden flex flex-col items-center pt-10 pb-12 lg:py-0 lg:min-h-[85vh] lg:justify-center">
        {/* Celular e tablet: rótulo acima da foto */}
        <div className="lg:hidden flex items-center justify-center gap-3 mb-4">
          <span className="h-px w-8 bg-[#d4a853]" />
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#d4a853]">Para quem toca violão</span>
          <span className="h-px w-8 bg-[#d4a853]" />
        </div>
        <div className="relative w-full max-w-xl aspect-[1261/1006] lg:max-w-none lg:aspect-auto lg:absolute lg:inset-0" style={{ filter: "brightness(0.8) contrast(1.1) saturate(0.75)" }}>
          <Image src="/images/ze-pergunta-2.webp" alt="José Miranda" fill className="object-contain object-center" />
          <div className="lg:hidden absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-[#060606] to-transparent" />
        </div>
        <div className="hidden lg:block absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 32%, rgba(6,6,6,0.45) 60%, rgba(6,6,6,0.9) 88%)" }} />
        <div className="hidden lg:block absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to bottom, #060606 0%, transparent 20%, transparent 65%, #060606 100%)" }} />
        {/* Escurecedor atrás do texto, pra ler em cima da camisa clara */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 72% 48% at 50% 50%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.3) 55%, transparent 90%)" }} />
        <div className="relative z-10 text-center px-6 lg:px-8 max-w-2xl">
          <div className="hidden lg:flex items-center justify-center gap-3 mb-8">
            <span className="h-px w-8 bg-[#d4a853]" />
            <span className="text-[11px] tracking-[0.3em] uppercase text-[#d4a853]">Para quem toca violão</span>
            <span className="h-px w-8 bg-[#d4a853]" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-[1.15] lg:leading-[1.1] mb-4 lg:mb-6" style={{ textShadow: "0 2px 16px rgba(0,0,0,0.85)" }}>
            Você sabe que precisa estudar arpejos e escalas, mas não sabe quais nem por onde começar.
          </h2>
          <p className="text-[#aaa] text-sm" style={{ textShadow: "0 1px 8px rgba(0,0,0,0.9)" }}>O curso começa exatamente aí.</p>
          <Arpejo />
        </div>
      </section>

      <FileteDourado />

      {/* ── WHAT YOU GET ─────────────────────────────── */}
      <section id="o_que_recebe" className="py-12 lg:py-24 px-4 bg-[#111111]">
        <div className="max-w-4xl mx-auto">
          <BlurFade className="text-center mb-14" inView>
            <GoldLabel>O que você vai receber</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold">
              Tudo para violão 6 e{" "}
              <span className="text-[#d4a853]">7 cordas</span>
            </h2>
          </BlurFade>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              {
                num: "01",
                title: "Mais de 120 vídeos em alta qualidade",
                desc: "Cada arpejo, escala, cromatismo e bordadura analisado em todos os tons e qualidades, para violão de 6 e 7 cordas. Dicas de um professor com +20 anos de ensino. Não só teoria, como aplicar na prática.",
              },
              {
                num: "02",
                title: "Apostila interativa completa",
                desc: "Todos os arpejos e escalas clicáveis, prontos pra usar em celular, tablet ou computador. Estude de onde quiser.",
              },
              {
                num: "03",
                title: "Cadernos de exercícios de cromatismos e bordaduras",
                desc: "Exercícios para treinar os cromatismos e as bordaduras em vários tons, montados sobre padrões que aparecem nas músicas, para você absorver o estilo do samba e do choro.",
              },
              {
                num: "04",
                title: "Acesso vitalício",
                desc: "Compra uma vez, acessa pro resto da vida. Sem mensalidade, sem prazo. Incluindo todas as atualizações futuras.",
              },
            ].map((item, i) => (
              <BlurFade key={i} delay={i * 0.1} inView>
                <div className="bg-[#161616] border border-[#242424] rounded-2xl p-6 flex gap-5 h-full"
                  style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)" }}
                >
                  <div className="shrink-0 pt-0.5">
                    <span className="text-[#d4a853] text-xs font-black tracking-widest opacity-40">{item.num}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#e8e0d0] mb-2">{item.title}</h3>
                    <p className="text-[#888880] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
          <BlurFade delay={0.3} inView className="mt-8">
            <div className="border border-[#1e3a12] bg-[#0a1806] rounded-xl p-5 flex items-center justify-center gap-4">
              <div className="w-10 h-10 rounded-full border border-[#2a5018] bg-[#0d2008] flex items-center justify-center shrink-0">
                <span className="text-[#5aaa30] text-xs font-black leading-none">+</span>
              </div>
              <div className="text-center">
                <p className="text-[#5aaa30] font-bold leading-tight tabular-nums">+<Contar ate={500} /> alunos atendidos</p>
                <p className="text-[#888880] text-xs mt-1">Didática aprovada e resultado comprovado</p>
              </div>
            </div>
          </BlurFade>
          <BlurFade inView className="mt-10 text-center">
            <CtaButton posicao="conteudo" />
            <TrustBadges />
          </BlurFade>
        </div>
      </section>

      {/* ── RESULTS ───────────────────────────────────── */}
      <section id="resultados" className="py-12 lg:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <BlurFade className="text-center mb-12" inView>
            <GoldLabel>Didática aprovada</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold">
              Depois do curso<br />você vai:
            </h2>
          </BlurFade>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { title: "Entender a lógica por trás dos arpejos e escalas", desc: "Não só decorar desenhos. Você vai construir qualquer arpejo partindo da teoria, em qualquer tom." },
              { title: "Dominar cromatismos e bordaduras", desc: "O detalhe que dá sotaque brasileiro à sua condução no choro e no samba." },
              { title: "Tocar baixarias com confiança", desc: "O que separa o amador do profissional no violão brasileiro. Você vai fazer isso fluir naturalmente." },
              { title: "Levar a baixaria para qualquer tom", desc: "Entendendo a construção, a frase que você aprendeu num tom passa a servir em todos os outros." },
            ].map((item, i) => (
              <BlurFade key={i} delay={i * 0.1} inView>
                <div className="relative overflow-hidden bg-[#161616] rounded-2xl p-6 h-full border border-[#242424]"
                  style={{ boxShadow: "-4px 0 20px rgba(212,168,83,0.06)" }}
                >
                  <Traco atraso={i * 0.12} />
                  <h3 className="font-bold text-[#e8e0d0] mb-2 text-base">{item.title}</h3>
                  <p className="text-[#888880] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <FileteDourado />

      {/* ── BONUSES ───────────────────────────────────── */}
      <section id="bonus" className="py-12 lg:py-24 px-4 bg-[#111111]">
        <div className="max-w-4xl mx-auto">
          <BlurFade className="text-center mb-12" inView>
            <GoldLabel>Bônus exclusivos</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold">
              Você leva{" "}
              <span className="text-[#d4a853]">R$244 em bônus</span>
              {" "}de graça
            </h2>
          </BlurFade>
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {[
              {
                num: "Bônus 01",
                title: "Masterclass: Cromatismos Essenciais",
                content: "2 aulas completas (50 min) + 4 apostilas em partitura e tablatura, maiores, menores, 6 e 7 cordas. Aprenda os cromatismos que profissionais usam nas baixarias.",
                value: "R$147",
              },
              {
                num: "Bônus 02",
                title: "Bordaduras: O Toque Profissional",
                content: "4 aulas sobre as bordaduras que dão sotaque brasileiro ao seu som. O detalhe que separa o amador do músico experiente.",
                value: "R$97",
              },
            ].map((b, i) => (
              <BlurFade key={i} delay={i * 0.15} inView>
                <div className="bg-[#1a1200] border border-[#d4a85330] rounded-2xl p-7 overflow-hidden h-full flex flex-col"
                  style={{ boxShadow: "0 0 40px rgba(212,168,83,0.05)" }}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <span className="text-[10px] text-[#d4a853] font-bold uppercase tracking-[0.2em]">{b.num}</span>
                    <span className="text-[10px] text-[#d4a85350] font-bold uppercase tracking-[0.2em] line-through tabular-nums">{b.value}</span>
                  </div>
                  <h3 className="font-bold text-lg text-[#e8e0d0] mb-3">{b.title}</h3>
                  <p className="text-[#888880] text-sm leading-relaxed mb-5 flex-1">{b.content}</p>
                  <div className="text-[#5aaa30] text-xs font-bold tracking-widest uppercase">Incluído sem custo</div>
                </div>
              </BlurFade>
            ))}
          </div>
          <BlurFade delay={0.2} inView>
            <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-5 text-center">
              <p className="text-[#555550] text-sm mb-1 tabular-nums">
                <span className="line-through">Curso R$547 + Bônus R$244 = R$791</span>
              </p>
              <p className="text-[#e8e0d0] font-bold text-lg">
                Hoje você leva tudo por apenas{" "}
                <span className="text-[#e8903a] text-2xl font-black tabular-nums">R$397</span>
                {" "}à vista
              </p>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* ── PRICING ───────────────────────────────────── */}
      <section id="preco" className="py-12 lg:py-24 px-4">
        <div className="max-w-2xl mx-auto">
          <BlurFade inView>
            <div
              className="fio-luz bg-[#161616] border border-[#d4a85330] rounded-3xl p-8 md:p-12 text-center"
              style={{ boxShadow: "0 0 80px rgba(212,168,83,0.08), 0 20px 60px rgba(0,0,0,0.5)" }}
            >
              <div className="inline-flex items-center gap-2 mb-8">
                <span className="h-px w-8 bg-[#d4a85340]" />
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#d4a853]">
                  Acesso imediato · Preço de lançamento
                </span>
                <span className="h-px w-8 bg-[#d4a85340]" />
              </div>
              <div className="text-[#555550] text-sm mb-2 line-through tabular-nums">de R$791</div>
              <div className="text-6xl font-black text-[#d4a853] mb-1 tracking-tight tabular-nums">R$397</div>
              <div className="text-[#555550] text-sm mb-1">à vista</div>
              <div className="text-[#888880] text-sm mb-10 tabular-nums">ou 12x de R$41,06 no cartão</div>
              <CtaButton size="lg" posicao="preco" />
              <TrustBadges />
            </div>
          </BlurFade>
        </div>
      </section>

      <FileteDourado />

      {/* ── BIO — layout VX cinematográfico ──────────── */}
      <section id="bio" className="relative overflow-hidden bg-[#080808] pt-8 lg:pt-0 lg:h-[115vh]">
        <div className="relative w-full max-w-xl mx-auto aspect-[1471/1019] lg:static lg:max-w-none lg:aspect-auto">
          <Retrato>
            <Image src="/images/ze-foto-7.webp" alt="José Miranda" fill className="object-contain lg:object-cover lg:object-[62%_top]" />
          </Retrato>
          <div className="lg:hidden absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-[#080808] to-transparent" />
          {/* Celular e tablet: nome ao lado da cabeça, acima do braço do violão */}
          <div className="lg:hidden absolute left-[49%] right-3 -top-4">
            <p className="text-[9px] tracking-[0.2em] uppercase leading-relaxed text-[#d4a853] mb-1.5">Quem criou este método</p>
            <h2 className="text-[clamp(26px,8.5vw,48px)] font-bold text-white leading-[1.0]">José<br />Miranda</h2>
            {/* Filete amarelo, o mesmo das capas do Instagram */}
            <span className="block w-11 h-px scale-y-50 bg-[#d4a853] mt-3" />
          </div>
        </div>
        {/* Vinheta borda */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(0,0,0,0.45) 100%)` }} />
        {/* Radial VA do canto */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 115% 95% at -5% 115%, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.88) 18%, rgba(0,0,0,0.70) 35%, rgba(0,0,0,0.40) 52%, rgba(0,0,0,0.12) 68%, transparent 85%)` }} />
        {/* Linear VB */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none" style={{ background: `linear-gradient(to top right, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.85) 15%, rgba(0,0,0,0.65) 30%, rgba(0,0,0,0.35) 48%, rgba(0,0,0,0.08) 62%, transparent 75%)` }} />
        {/* Backlight sutil atrás de José */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 45% 50% at 62% 36%, rgba(212,168,83,0.10) 0%, transparent 70%)` }} />
        {/* Clareador rosto — posicionado via editor interativo */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 8% 24% at 35.1% 29.4%, rgba(255,230,190,0.10) 0%, rgba(255,230,190,0.03) 60%, transparent 100%)` }} />
        <div className="hidden lg:block absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#080808] to-transparent" />
        <div className="relative z-10 mx-auto max-w-xl px-6 pt-2 pb-12 lg:mx-0 lg:p-16 lg:absolute lg:bottom-16 lg:left-0">
          <p className="hidden lg:block text-[10px] tracking-[0.25em] uppercase text-[#d4a853] mb-3">Quem criou este método</p>
          <h2 className="hidden lg:block text-5xl font-bold text-white mb-3 leading-[1.0]">José<br />Miranda</h2>
          <span className="hidden lg:block w-14 h-px scale-y-50 bg-[#d4a853] mb-5" />
          <p className="text-[#b0a890] leading-relaxed mb-4">
            Violonista, compositor e professor diplomado pelo{" "}
            <strong className="text-[#e8e0d0]">Conservatório de Tatuí</strong>, a maior escola de música e teatro da América Latina.
          </p>
          <p className="text-[#b0a890] leading-relaxed mb-4">
            São mais de <strong className="text-[#e8e0d0] tabular-nums"><Contar ate={30} /> anos de experiência</strong> e <strong className="text-[#e8e0d0] tabular-nums">100 mil inscritos</strong> no YouTube. O violão brasileiro levou José a palcos no Brasil, Japão, Holanda, Bélgica, França, Inglaterra, Espanha e Itália.
          </p>
          <p className="text-[#b0a890] leading-relaxed">
            O que os alunos mais elogiam é a forma de explicar. José desmonta o que parece complicado e mostra a lógica que sustenta cada frase, com a precisão de quem viveu a música brasileira de dentro.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#d4a85350]" />
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]">Diplomado em Choro<br />Conservatório de Tatuí/SP</span>
          </div>
        </div>
      </section>

      <FileteDourado />

      {/* ── GUARANTEE ────────────────────────────────── */}
      <section id="garantia" className="py-12 lg:py-24 px-4 bg-[#111111]">
        <div className="max-w-2xl mx-auto">
          <BlurFade inView>
            <div className="bg-[#0a1806] border-2 border-[#1e3a12] rounded-3xl p-8 md:p-10 text-center">
              <DiasGarantia dias={15} />
              <p className="text-[#5aaa30] font-black text-xl uppercase tracking-wide mb-5">
                Garantia 100% sem risco
              </p>
              <p className="text-[#888880] leading-relaxed mb-4">
                Você vai entrar, assistir as aulas, e em 15 dias vai saber se a metodologia funciona com você. Se não gostar por qualquer motivo,{" "}
                <strong className="text-[#e8e0d0]">seu dinheiro volta inteiro. Sem perguntas.</strong>
              </p>
              <p className="text-[#3a7a18] text-sm">
                Você testa o curso com zero risco. Se as aulas não fizerem sentido, você não paga nada.
              </p>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────── */}
      <section id="faq" className="py-12 lg:py-24 px-4">
        <div className="max-w-2xl mx-auto">
          <BlurFade className="text-center mb-12" inView>
            <h2 className="text-3xl font-bold">Perguntas frequentes</h2>
          </BlurFade>
          <div className="space-y-3">
            {[
              {
                q: "Preciso de um violão 7 cordas?",
                a: "Não! Você precisa apenas de um violão comum. Todos os vídeos, exercícios e apostilas são adaptadas para violão 6 e 7 cordas.",
              },
              {
                q: "Que nível eu preciso ter?",
                a: "Você precisa ter conhecimento básico do violão. Se nunca tocou, este curso ainda não é para você.",
              },
              {
                q: "Preciso ler partitura?",
                a: "Não. Todo o material tem partitura e tablatura, inclusive a apostila de arpejos. E você ainda conta com os diagramas do braço do violão.",
              },
              {
                q: "Quais são as formas de pagamento?",
                a: "Cartão de crédito em até 12x (com juros), Pix, boleto ou PayPal.",
              },
              {
                q: "Como funciona o prazo de garantia?",
                a: "Você terá 15 dias para testar e solicitar o reembolso, não importa o motivo.",
              },
              {
                q: "Como acessar o produto?",
                a: "Você receberá um email com seu acesso logo após a compra. Basta fazer login na Hotmart, ir em “Minhas compras” e clicar no curso. Funciona em computador, celular, tablet.",
              },
              {
                q: "Por quanto tempo terei acesso?",
                a: "Acesso vitalício pela Hotmart. Compra uma vez e acessa para sempre, incluindo todas as atualizações.",
              },
              {
                q: "Quanto tempo preciso dedicar por dia?",
                a: "O recomendado é 20 a 30 minutos de prática diária. Com essa dedicação, você nota resultado em semanas e, em 6 meses, é outro músico no instrumento.",
              },
            ].map((item, i) => (
              <FaqItem key={i} question={item.q} answer={item.a} delay={i * 0.05} />
            ))}
          </div>
          <BlurFade delay={0.2} inView className="mt-8 text-center">
            <p className="text-[#888880] text-sm">
              Ficou com outra dúvida?{" "}
              <a
                href={WHATSAPP}
                onClick={() => enviar("clique_whatsapp", { posicao: "faq" })}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d4a853] font-semibold underline underline-offset-4 decoration-[#d4a85350] hover:decoration-[#d4a853] transition-colors"
              >
                Me chame no WhatsApp
              </a>
            </p>
          </BlurFade>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────── */}
      <section id="final" className="py-12 lg:py-24 px-4 bg-[#111111]">
        <div className="max-w-2xl mx-auto text-center">
          <BlurFade inView>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pronto pra dominar a{" "}
              <span className="text-[#d4a853]">linguagem do violão brasileiro</span>?
            </h2>
            <p className="text-[#888880] mb-10">
              Junte-se a mais de 500 alunos que já transformaram sua forma de tocar.
            </p>
            <CtaButton size="lg" posicao="final" />
            <TrustBadges />
          </BlurFade>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────── */}
      <footer className="py-12 px-4 border-t border-[#1e1e1e] text-center">
        <a
          href={WHATSAPP}
          onClick={() => enviar("clique_whatsapp", { posicao: "rodape" })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 border border-[#d4a85350] hover:border-[#d4a853] hover:bg-[#d4a85310] rounded-2xl px-8 py-5 text-[#d4a853] font-semibold text-base leading-relaxed transition-colors"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 shrink-0" aria-hidden="true">
            <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35z" />
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.02h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 0 1-1.25-4.36c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.21-8.24 8.21z" />
          </svg>
          <span className="text-center">Ficou com dúvida?<br />Fale comigo no WhatsApp</span>
        </a>
        <p className="mt-8 text-[#888880] text-xs leading-relaxed">
          © Jose Vicente Miranda Filho · CNPJ 28.544.552/0001-80
          <br />
          <a href="mailto:suportejosemiranda@gmail.com" className="underline hover:text-[#d4a853]">suportejosemiranda@gmail.com</a>
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-[#888880]">
          <a href="/privacidade" className="underline hover:text-[#d4a853]">Política de privacidade</a>
          <BotaoPreferenciasCookies className="underline hover:text-[#d4a853] cursor-pointer" />
        </div>
      </footer>

    </main>
  );
}

function FaqItem({ question, answer, delay = 0 }: { question: string; answer: string; delay?: number }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <BlurFade delay={delay} inView>
      <details
        ref={ref}
        onToggle={(e) => {
          if (e.currentTarget.open) enviar("faq_aberta", { pergunta: question });
        }}
        className="group bg-[#161616] border border-[#242424] rounded-2xl overflow-hidden cursor-pointer"
        style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)" }}
      >
        <summary className="block p-5 font-semibold text-[#e8e0d0] list-none select-none">
          <span className="flex items-center gap-3">
            <span className="flex-1 min-w-0 leading-snug">{question}</span>
            <span className="shrink-0 text-[#d4a853] text-xl leading-none font-light group-open:rotate-45 transition-transform duration-200">+</span>
          </span>
        </summary>
        <div className="px-5 pb-5 text-[#888880] text-sm leading-relaxed border-t border-[#1e1e1e] pt-4">
          {answer}
        </div>
      </details>
    </BlurFade>
  );
}
