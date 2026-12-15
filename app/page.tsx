"use client";

import { useEffect, useRef, ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Lenis from "lenis";
import { BlurFade } from "@/components/ui/blur-fade";

const CHECKOUT = "https://pay.hotmart.com/U88185022F?checkoutMode=10&hotfeature=51";
const VSL_ID = "mgEPakRqe3k";
const WHATSAPP = "https://api.whatsapp.com/send/?phone=5514981450413&text=Ol%C3%A1%2C+tenho+d%C3%BAvidas+sobre+o+Curso+Arpejos+e+Escalas.&type=phone_number&app_absent=0";

/* ── Componentes base ──────────────────────────────────────── */

function GoldLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#d4a85350] max-w-[40px]" />
      <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#d4a853]">
        {children}
      </span>
      <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#d4a85350] max-w-[40px]" />
    </div>
  );
}

function CtaButton({ size = "lg" }: { size?: "lg" | "md" }) {
  const pad = size === "lg" ? "px-10 py-5 text-base" : "px-8 py-4 text-sm";
  return (
    <a
      href={CHECKOUT}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-cta ${pad} block w-full max-w-md mx-auto`}
    >
      QUERO DOMINAR O VIOLÃO BRASILEIRO
      <div className="text-xs font-normal opacity-70 mt-1 tracking-wide">
        12x de R$39,92 &nbsp;·&nbsp; ou R$397 à vista
      </div>
    </a>
  );
}

function TrustBadges() {
  const items = ["Acesso imediato", "Garantia 30 dias", "R$1,31/dia", "100% seguro"];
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

  return (
    <main className="bg-[#0d0d0d] text-[#e8e0d0] overflow-x-hidden">

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative min-h-screen overflow-hidden">

        {/* Fundo escuro quente */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1000] via-[#0d0d0d] to-[#0d0d0d]" />

        {/* Gradiente de fundo na saída inferior */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0d0d0d] to-transparent z-20 pointer-events-none" />

        {/* Gradiente lateral: funde texto com foto */}
        <div className="hidden md:block absolute top-0 bottom-0 left-[40%] w-56 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d99] to-transparent z-20 pointer-events-none" />

        {/* Stage spotlight — luz de palco âmbar por trás do José */}
        <div
          className="hidden md:block absolute right-0 top-0 bottom-0 w-[52%] z-[5] pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse 70% 75% at 48% 55%,
                rgba(212, 168, 83, 0.22) 0%,
                rgba(212, 168, 83, 0.09) 40%,
                transparent 70%
              ),
              radial-gradient(ellipse 40% 38% at 52% 28%,
                rgba(255, 235, 170, 0.12) 0%,
                transparent 55%
              )
            `,
          }}
        />

        {/* Foto — editorial, lado direito */}
        <motion.div
          className="hidden md:block absolute right-0 top-0 bottom-0 w-[52%] z-10"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/images/jose-hero.png"
            alt="José Miranda tocando violão"
            fill
            className="object-cover object-[center_bottom]"
            priority
          />
        </motion.div>

        {/* Texto — lado esquerdo */}
        <div className="relative z-30 max-w-7xl mx-auto px-6 md:px-12 md:min-h-screen flex flex-col md:flex-row md:items-center">
          <div className="w-full md:w-[55%] pt-28 md:pb-24 pb-6">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <GoldLabel>Conservatório de Tatuí · +20 anos de ensino</GoldLabel>
              <h1 className="text-4xl md:text-6xl lg:text-[5.5rem] font-bold leading-[1.0] text-[#e8e0d0] mb-6">
                Mapeie os arpejos, escalas e cromatismos do{" "}
                <span className="text-[#d4a853]">violão brasileiro</span>
              </h1>
              <p className="text-[#888880] text-lg leading-relaxed mb-10 max-w-lg">
                Aprenda a linguagem do violão 7 cordas e toque com maestria em qualquer roda, em qualquer tom, sem depender de cifra.
              </p>
              <CtaButton size="lg" />
              <TrustBadges />
            </motion.div>
          </div>

          {/* Foto mobile — aparece abaixo do texto em telas pequenas */}
          <div className="md:hidden relative w-full h-80 pb-8 overflow-hidden">
            <div
              className="absolute inset-0 z-[1] pointer-events-none"
              style={{ background: `radial-gradient(ellipse 80% 70% at 50% 50%, rgba(212,168,83,0.18) 0%, transparent 70%)` }}
            />
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#0d0d0d] to-transparent z-[2]" />
            <Image
              src="/images/jose-hero.png"
              alt="José Miranda tocando violão"
              fill
              className="object-cover object-[center_20%] z-[1]"
              priority
            />
          </div>
        </div>
      </section>

      {/* ── VSL ─────────────────────────────────────── */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <BlurFade className="text-center mb-10" inView>
            <GoldLabel>Assista antes de decidir</GoldLabel>
            <h2 className="text-2xl md:text-3xl font-bold text-[#e8e0d0]">Veja como o método funciona</h2>
          </BlurFade>
          <BlurFade delay={0.1} inView>
            <div className="relative rounded-2xl overflow-hidden aspect-video shadow-2xl ring-1 ring-[#d4a85325]"
              style={{ boxShadow: "0 0 60px rgba(212, 168, 83, 0.08), 0 20px 60px rgba(0,0,0,0.6)" }}
            >
              <iframe
                src={`https://www.youtube.com/embed/${VSL_ID}`}
                title="Vídeo de vendas"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </BlurFade>
        </div>
      </section>

      <div className="gold-line" />

      {/* ── PAIN POINTS ───────────────────────────────── */}
      <section className="py-24 px-4 bg-[#111111]">
        <div className="max-w-3xl mx-auto">
          <BlurFade inView>
            <GoldLabel>A verdade que ninguém fala</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Você toca. Você estuda.<br />
              <span className="text-[#d4a853]">Mas na roda ao vivo você trava.</span>
            </h2>
            <p className="text-[#888880] text-lg mb-10">
              Existe um momento que separa quem realmente domina o violão de quem só decorou padrões: a roda ao vivo.
            </p>
          </BlurFade>
          <div className="grid md:grid-cols-2 gap-3">
            {[
              "A música muda de tom e você fica perdido",
              "Precisa correr atrás da cifra enquanto toca",
              "Se o cavaco improvisar, você congela",
              "Sabe que deveria tocar de ouvido, mas na hora... branco total",
              "Vê os outros tocando solto e pensa: por que eu não consigo?",
              "Memoriza posições novas mas esquece as antigas",
            ].map((text, i) => (
              <BlurFade key={i} delay={i * 0.07} inView>
                <div className="bg-[#141414] border border-[#252525] rounded-xl p-4 flex gap-3 items-start">
                  <span className="text-[#d4a85340] mt-0.5 shrink-0 font-light">—</span>
                  <span className="text-[#c0b8a8] text-sm leading-relaxed">{text}</span>
                </div>
              </BlurFade>
            ))}
          </div>
          <BlurFade delay={0.3} inView className="mt-10">
            <div className="bg-[#1a1200] border border-[#d4a85325] rounded-2xl p-6 text-center">
              <p className="text-[#d4a853] font-semibold text-lg mb-2">A culpa não é sua.</p>
              <p className="text-[#888880] leading-relaxed">
                A culpa é do método que você aprendeu. Decorar desenho sem entender a lógica é como dirigir olhando só pro GPS — funciona enquanto a rota é a mesma. Quando sai do caminho, você se perde.
              </p>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* ── SOLUTION ─────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <BlurFade inView>
            <GoldLabel>A diferença</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Aprenda a{" "}
              <span className="text-[#d4a853]">linguagem</span>
              {" "}do violão 7 cordas,<br className="hidden md:block" /> não só os desenhos.
            </h2>
            <p className="text-[#888880] text-lg leading-relaxed mb-12">
              Quando você entende como os arpejos se constroem, como as escalas se movem e como o cromatismo funciona, você consegue tocar qualquer coisa. Qualquer tom. Qualquer improvisação.
            </p>
          </BlurFade>
          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {[
              { title: "Tocar de ouvido", desc: "Adaptando pra qualquer tom em tempo real, sem cifra." },
              { title: "Autonomia total", desc: "Você pensa e executa. Não memoriza e repete." },
              { title: "Tocar na roda", desc: "Com confiança, improvisar nas baixarias quando precisar." },
            ].map((card, i) => (
              <BlurFade key={i} delay={i * 0.1} inView>
                <div className="bg-[#161616] border border-[#d4a85318] rounded-2xl p-6 text-left h-full"
                  style={{ boxShadow: "inset 0 1px 0 rgba(212,168,83,0.08)" }}
                >
                  <div className="text-[#d4a853] text-xs font-bold tracking-widest mb-4 opacity-50">0{i + 1}</div>
                  <h3 className="font-bold text-[#e8e0d0] mb-2">{card.title}</h3>
                  <p className="text-[#888880] text-sm leading-relaxed">{card.desc}</p>
                </div>
              </BlurFade>
            ))}
          </div>
          <BlurFade delay={0.2} inView>
            <CtaButton />
            <TrustBadges />
          </BlurFade>
        </div>
      </section>

      <div className="gold-line" />

      {/* ── FOR WHO ───────────────────────────────────── */}
      <section className="py-24 px-4 bg-[#111111]">
        <div className="max-w-4xl mx-auto">
          <BlurFade className="text-center mb-12" inView>
            <h2 className="text-3xl md:text-4xl font-bold">
              O curso é <span className="text-[#d4a853]">pra você</span>?
            </h2>
          </BlurFade>
          <div className="grid md:grid-cols-2 gap-6">
            <BlurFade delay={0.1} inView>
              <div className="bg-[#0a1806] border border-[#1e3a12] rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-5 h-5 rounded-full bg-[#1e3a12] border border-[#2a5018] flex items-center justify-center">
                    <span className="text-[#5aaa30] text-xs font-black leading-none">✓</span>
                  </div>
                  <span className="font-bold text-[#5aaa30] text-base tracking-wide">É pra você se:</span>
                </div>
                <ul className="space-y-3.5">
                  {[
                    "Já toca violão e quer entender a lógica por trás da linguagem do violão 7 cordas",
                    "Quer evoluir em 6 meses o que levaria 1 a 2 anos tentando sozinho",
                    "Tem violão de 6 ou 7 cordas e está comprometido com a prática regular",
                    "Quer improvisar nas baixarias com confiança",
                  ].map((t, i) => (
                    <li key={i} className="flex gap-3 text-sm text-[#c0b8a8] leading-relaxed">
                      <span className="text-[#3a7a18] mt-0.5 shrink-0">·</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </BlurFade>
            <BlurFade delay={0.2} inView>
              <div className="bg-[#160808] border border-[#3a1212] rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-5 h-5 rounded-full bg-[#3a1212] border border-[#4a1a1a] flex items-center justify-center">
                    <span className="text-[#cc3030] text-xs font-black leading-none">×</span>
                  </div>
                  <span className="font-bold text-[#cc3030] text-base tracking-wide">Não é pra você se:</span>
                </div>
                <ul className="space-y-3.5">
                  {[
                    "Nunca tocou violão — você precisa de conhecimento básico do instrumento",
                    "Quer decorar padrões prontos — aqui você aprende a entender, não a memorizar",
                    "Busca um hack rápido em 7 dias — a linguagem leva prática, garantida em 6 meses",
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

      {/* ── 7 STRINGS DOUBT ───────────────────────────── */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <BlurFade inView>
            <div className="bg-[#141414] border border-[#d4a85330] rounded-2xl p-8 md:p-10"
              style={{ boxShadow: "0 0 40px rgba(212,168,83,0.05)" }}
            >
              <p className="text-[#d4a853] text-xs font-bold uppercase tracking-[0.2em] mb-4">A maior dúvida que recebo</p>
              <h3 className="text-2xl md:text-3xl font-bold mb-6">
                Preciso ter um violão 7 cordas?
              </h3>
              <div className="text-5xl font-black text-[#d4a853] mb-5 tracking-tight">NÃO.</div>
              <p className="text-[#888880] leading-relaxed mb-4">
                O violão 7 cordas não é a ferramenta — é a <strong className="text-[#e8e0d0]">linguagem</strong> que importa. Uma forma de pensar, de construir a harmonia, de entender como os acordes se movem.
              </p>
              <p className="text-[#888880] leading-relaxed">
                Você aprende <strong className="text-[#e8e0d0]">toda essa linguagem</strong> num violão de 6 cordas. Quando (se) quiser comprar o 7 depois, vai tocar naturalmente. 6 cordas é mais que suficiente.
              </p>
            </div>
          </BlurFade>
        </div>
      </section>

      <div className="gold-line" />

      {/* ── WHAT YOU GET ─────────────────────────────── */}
      <section className="py-24 px-4 bg-[#111111]">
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
                desc: "Cada arpejo, escala, cromatismo e bordadura analisado em todos os tons e qualidades. Dicas de um professor com +20 anos. Não só teoria — como aplicar na prática.",
              },
              {
                num: "02",
                title: "Apostila interativa completa",
                desc: "Todos os arpejos e escalas clicáveis, prontos pra usar em celular, tablet ou computador. Estude de onde quiser.",
              },
              {
                num: "03",
                title: "Cadernos de exercícios práticos",
                desc: "Roteiros pra treinar cada ferramenta até ficar natural. Exercícios progressivos do básico ao avançado.",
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
            <div className="border border-[#1e3a12] bg-[#0a1806] rounded-xl p-5 flex items-center justify-center gap-4 text-center">
              <div className="w-10 h-10 rounded-full border border-[#2a5018] bg-[#0d2008] flex items-center justify-center shrink-0">
                <span className="text-[#5aaa30] text-xs font-black">+</span>
              </div>
              <div className="text-left">
                <p className="text-[#5aaa30] font-bold">+500 alunos atendidos</p>
                <p className="text-[#888880] text-xs mt-0.5">Didática aprovada e resultado comprovado</p>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* ── RESULTS ───────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <BlurFade className="text-center mb-12" inView>
            <GoldLabel>Didática aprovada</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold">
              Depois do curso você vai:
            </h2>
          </BlurFade>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { title: "Entender a lógica por trás dos arpejos e escalas", desc: "Não só decorar desenhos. Você vai construir qualquer arpejo partindo da teoria, em qualquer tom." },
              { title: "Dominar cromatismos e bordaduras", desc: "As características que dão swing e profissionalismo à sua condução no choro e no samba." },
              { title: "Tocar baixarias com confiança", desc: "O que separa o amador do profissional no violão brasileiro. Você vai fazer isso fluir naturalmente." },
              { title: "Improvisar nas baixarias", desc: "Quando você entende a lógica, consegue adaptar pra qualquer tom e contexto. Isso é liberdade musical." },
            ].map((item, i) => (
              <BlurFade key={i} delay={i * 0.1} inView>
                <div className="bg-[#161616] rounded-2xl p-6 h-full border-l-2 border-l-[#d4a853] border border-[#242424]"
                  style={{ boxShadow: "-4px 0 20px rgba(212,168,83,0.06)" }}
                >
                  <h3 className="font-bold text-[#e8e0d0] mb-2 text-base">{item.title}</h3>
                  <p className="text-[#888880] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <div className="gold-line" />

      {/* ── BONUSES ───────────────────────────────────── */}
      <section className="py-24 px-4 bg-[#111111]">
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
                content: "2 aulas completas (47 min) + 4 apostilas em partitura e tablatura — maiores, menores, 6 e 7 cordas. Aprenda os cromatismos que profissionais usam pra improvisar nas baixarias.",
                value: "R$147",
              },
              {
                num: "Bônus 02",
                title: "Bordaduras: O Toque Profissional",
                content: "4 aulas (22 min) + partituras e tablatura em todos os tons. As bordaduras que dão swing e deixam seu som profissional. O detalhe que separa o amador do músico experiente.",
                value: "R$97",
              },
            ].map((b, i) => (
              <BlurFade key={i} delay={i * 0.15} inView>
                <div className="bg-[#1a1200] border border-[#d4a85330] rounded-2xl p-7 relative overflow-hidden h-full"
                  style={{ boxShadow: "0 0 40px rgba(212,168,83,0.05)" }}
                >
                  <div className="absolute top-5 right-5 text-[#d4a85350] text-xs font-bold line-through">{b.value}</div>
                  <div className="text-[10px] text-[#d4a853] font-bold uppercase tracking-[0.2em] mb-3">{b.num}</div>
                  <h3 className="font-bold text-lg text-[#e8e0d0] mb-3 pr-16">{b.title}</h3>
                  <p className="text-[#888880] text-sm leading-relaxed mb-5">{b.content}</p>
                  <div className="text-[#5aaa30] text-xs font-bold tracking-widest uppercase">Incluído sem custo</div>
                </div>
              </BlurFade>
            ))}
          </div>
          <BlurFade delay={0.2} inView>
            <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-5 text-center">
              <p className="text-[#555550] text-sm mb-1">
                <span className="line-through">Curso R$547 + Bônus R$244 = R$791</span>
              </p>
              <p className="text-[#e8e0d0] font-bold text-lg">
                Hoje você leva tudo por apenas{" "}
                <span className="text-[#e8903a] text-2xl font-black">R$397</span>
                {" "}à vista
              </p>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* ── PRICING ───────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-2xl mx-auto">
          <BlurFade inView>
            <div
              className="bg-[#161616] border border-[#d4a85330] rounded-3xl p-8 md:p-12 text-center"
              style={{ boxShadow: "0 0 80px rgba(212,168,83,0.08), 0 20px 60px rgba(0,0,0,0.5)" }}
            >
              <div className="inline-flex items-center gap-2 mb-8">
                <span className="h-px w-8 bg-[#d4a85340]" />
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#d4a853]">
                  Acesso imediato · Preço de lançamento
                </span>
                <span className="h-px w-8 bg-[#d4a85340]" />
              </div>
              <div className="text-[#555550] text-sm mb-2 line-through">de R$791</div>
              <div className="text-6xl font-black text-[#d4a853] mb-1 tracking-tight">R$397</div>
              <div className="text-[#555550] text-sm mb-1">à vista</div>
              <div className="text-[#e8e0d0] text-lg mb-10">ou 12x de R$39,92</div>
              <CtaButton size="lg" />
              <TrustBadges />
            </div>
          </BlurFade>
        </div>
      </section>

      <div className="gold-line" />

      {/* ── TESTIMONIALS ─────────────────────────────── */}
      <section className="py-24 px-4 bg-[#111111]">
        <div className="max-w-4xl mx-auto">
          <BlurFade className="text-center mb-12" inView>
            <GoldLabel>Resultado real</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold">
              O que os alunos dizem
            </h2>
          </BlurFade>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { id: "LGyxic3d7yg", label: "Compilado de alunos" },
              { id: "RKI9OOMT0So", label: "Aluno — Mentoria José Miranda" },
              { id: "V80sziU7L2o", label: "Alunos — Mentoria José Miranda" },
            ].map((video, i) => (
              <BlurFade key={video.id} delay={i * 0.1} inView>
                <div className="bg-[#161616] border border-[#242424] rounded-2xl overflow-hidden"
                  style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)" }}
                >
                  <div className="aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.id}`}
                      title="Depoimento de aluno"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                  <div className="px-4 py-3 border-t border-[#1e1e1e]">
                    <div className="text-[#555550] text-xs">{video.label}</div>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── BIO ───────────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-[1fr_1.1fr] gap-12 items-center">

            {/* Foto editorial — com glow de palco */}
            <BlurFade delay={0.1} inView>
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-[#111111]">
                {/* Spotlight atrás do José */}
                <div
                  className="absolute inset-0 z-[1]"
                  style={{
                    background: `radial-gradient(ellipse 80% 65% at 50% 65%,
                      rgba(212, 168, 83, 0.18) 0%,
                      rgba(212, 168, 83, 0.06) 50%,
                      transparent 75%
                    )`,
                  }}
                />
                <Image
                  src="/images/jose-bio.png"
                  alt="José Miranda"
                  fill
                  className="object-contain object-bottom z-[2]"
                />
                {/* Badge */}
                <div className="absolute bottom-0 left-0 right-0 z-[3] p-4">
                  <div className="bg-black/70 backdrop-blur-sm rounded-xl p-3 text-center border border-[#d4a85320]">
                    <p className="text-[10px] text-[#d4a853] font-bold uppercase tracking-[0.2em]">Diplomado em Choro</p>
                    <p className="text-[10px] text-[#555550] mt-0.5">Conservatório de Tatuí/SP</p>
                  </div>
                </div>
              </div>
            </BlurFade>

            {/* Texto bio */}
            <BlurFade delay={0.2} inView>
              <GoldLabel>Quem criou este método</GoldLabel>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                José Miranda
              </h2>
              <div className="space-y-4 text-[#888880] leading-relaxed">
                <p>
                  Violonista, compositor e professor diplomado em Choro pelo{" "}
                  <strong className="text-[#e8e0d0]">Conservatório de Tatuí</strong>, uma das maiores referências de música brasileira do país.
                </p>
                <p>
                  Com mais de <strong className="text-[#e8e0d0]">20 anos de experiência</strong> e quase{" "}
                  <strong className="text-[#e8e0d0]">100 mil seguidores no YouTube</strong>, José já tocou em diversos países e é reconhecido pela precisão técnica e didática cristalina.
                </p>
                <p>
                  Seus alunos elogiam consistentemente a clareza dos materiais e a qualidade do ensino — exatamente o que você vai receber neste curso.
                </p>
              </div>
              <div className="flex gap-8 mt-10">
                {[
                  { num: "+20", label: "anos ensinando" },
                  { num: "100k", label: "seguidores" },
                  { num: "+500", label: "alunos" },
                ].map((stat) => (
                  <div key={stat.num} className="text-center">
                    <div className="text-2xl font-black text-[#d4a853] tracking-tight">{stat.num}</div>
                    <div className="text-xs text-[#555550] mt-1 uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>
            </BlurFade>

          </div>
        </div>
      </section>

      <div className="gold-line" />

      {/* ── GUARANTEE ────────────────────────────────── */}
      <section className="py-24 px-4 bg-[#111111]">
        <div className="max-w-2xl mx-auto">
          <BlurFade inView>
            <div className="bg-[#0a1806] border-2 border-[#1e3a12] rounded-3xl p-8 md:p-10 text-center">
              {/* Badge numérico */}
              <div className="w-20 h-20 rounded-full border-2 border-[#2a5018] bg-[#0d2008] flex flex-col items-center justify-center mx-auto mb-6">
                <span className="text-[#5aaa30] text-2xl font-black leading-none">30</span>
                <span className="text-[#2a5018] text-[9px] uppercase tracking-[0.15em] font-bold mt-0.5">dias</span>
              </div>
              <p className="text-[#5aaa30] font-black text-xl uppercase tracking-wide mb-5">
                Garantia 100% sem risco
              </p>
              <p className="text-[#888880] leading-relaxed mb-4">
                Você vai entrar, assistir as aulas, e em 30 dias vai saber se a metodologia funciona com você. Se não gostar por qualquer motivo,{" "}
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
      <section className="py-24 px-4">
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
                q: "Como funciona o prazo de garantia?",
                a: "Você terá 30 dias para testar e solicitar o reembolso, não importa o motivo. Nenhuma pergunta será feita.",
              },
              {
                q: "Como acessar o produto?",
                a: "Você receberá um email com seu acesso logo após a compra. Basta fazer login na Hotmart, ir em Minhas compras e clicar no curso. Funciona em computador, celular, tablet.",
              },
              {
                q: "Por quanto tempo terei acesso?",
                a: "Acesso vitalício pela Hotmart. Compra uma vez e acessa para sempre, incluindo todas as atualizações.",
              },
              {
                q: "Quanto tempo preciso dedicar por dia?",
                a: "O recomendado é 20 a 30 minutos de prática diária. Com essa dedicação, você vai notar resultado em semanas e dominar a linguagem em até 6 meses.",
              },
            ].map((item, i) => (
              <FaqItem key={i} question={item.q} answer={item.a} delay={i * 0.05} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────── */}
      <section className="py-24 px-4 bg-[#111111]">
        <div className="max-w-2xl mx-auto text-center">
          <BlurFade inView>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pronto pra dominar a{" "}
              <span className="text-[#d4a853]">linguagem do violão brasileiro</span>?
            </h2>
            <p className="text-[#888880] mb-10">
              Junte-se a mais de 500 alunos que já transformaram sua forma de tocar.
            </p>
            <CtaButton size="lg" />
            <TrustBadges />
          </BlurFade>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────── */}
      <footer className="py-10 px-4 border-t border-[#1e1e1e] text-center text-[#444440] text-xs">
        <p className="mb-3">© José Miranda Violão. Todos os direitos reservados.</p>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#d4a85370] hover:text-[#d4a853] transition-colors"
        >
          Dúvidas? Fale no WhatsApp
        </a>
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
        className="group bg-[#161616] border border-[#242424] rounded-2xl overflow-hidden cursor-pointer"
        style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)" }}
      >
        <summary className="flex items-center justify-between p-5 font-semibold text-[#e8e0d0] list-none select-none">
          {question}
          <span className="text-[#d4a853] text-xl group-open:rotate-45 transition-transform duration-200 shrink-0 ml-3 font-light">+</span>
        </summary>
        <div className="px-5 pb-5 text-[#888880] text-sm leading-relaxed border-t border-[#1e1e1e] pt-4">
          {answer}
        </div>
      </details>
    </BlurFade>
  );
}
