"use client";

import { useEffect, useRef, ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Lenis from "lenis";

const CHECKOUT = "https://pay.hotmart.com/U88185022F?checkoutMode=10&hotfeature=51";
const VSL_ID = "mgEPakRqe3k";
const WHATSAPP = "https://api.whatsapp.com/send/?phone=5514981450413&text=Ol%C3%A1%2C+tenho+d%C3%BAvidas+sobre+o+Curso+Arpejos+e+Escalas.&type=phone_number&app_absent=0";

function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SlideIn({ children, from = "left", delay = 0, className = "" }: { children: ReactNode; from?: "left" | "right"; delay?: number; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: from === "left" ? -40 : 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function GoldLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full border border-[#d4a85350] text-[#d4a853] bg-[#d4a85310] mb-4">
      {children}
    </span>
  );
}

function CtaButton({ size = "lg" }: { size?: "lg" | "md" }) {
  const pad = size === "lg" ? "px-10 py-5 text-lg" : "px-7 py-4 text-base";
  return (
    <a href={CHECKOUT} target="_blank" rel="noopener noreferrer" className={`btn-cta ${pad} block w-full max-w-md mx-auto`}>
      QUERO DOMINAR O VIOLÃO BRASILEIRO
      <div className="text-sm font-normal opacity-80 mt-1">12x de R$39,92 &nbsp;|&nbsp; ou R$397 à vista</div>
    </a>
  );
}

function TrustBadges() {
  return (
    <div className="flex flex-wrap justify-center gap-4 mt-5 text-xs text-[#888880]">
      {["✓ Acesso imediato", "✓ Garantia de 30 dias", "✓ Apenas R$1,31 por dia", "✓ Pagamento 100% seguro"].map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}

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
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1000] via-[#0d0d0d] to-[#0d0d0d] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0d0d0d] to-transparent pointer-events-none z-20" />
        {/* Gradiente lateral: funde o texto com a foto */}
        <div className="hidden md:block absolute top-0 bottom-0 left-[42%] w-48 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d80] to-transparent pointer-events-none z-20" />

        {/* Foto — lado direito, absoluta, ocupa metade da tela */}
        <motion.div
          className="hidden md:block absolute right-0 top-0 bottom-0 w-[52%] z-10"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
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
        <div className="relative z-30 max-w-7xl mx-auto px-6 md:px-12 min-h-screen flex items-center">
          <div className="w-full md:w-[55%] pt-28 pb-24">
            <SlideIn from="left" delay={0.1}>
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
            </SlideIn>
          </div>
        </div>
      </section>

      {/* ── VSL ─────────────────────────────────────── */}
      <section className="py-16 px-4 bg-[#0d0d0d]">
        <div className="max-w-3xl mx-auto">
          <FadeIn className="text-center mb-8">
            <p className="text-[#888880] text-sm uppercase tracking-widest mb-2">Assista antes de decidir</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#e8e0d0]">Veja como o método funciona</h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="relative rounded-2xl overflow-hidden aspect-video shadow-2xl ring-1 ring-[#d4a85330]">
              <iframe
                src={`https://www.youtube.com/embed/${VSL_ID}`}
                title="Vídeo de vendas"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <div className="gold-line" />

      {/* ── PAIN POINTS ───────────────────────────────── */}
      <section className="py-24 px-4 bg-[#111111]">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <GoldLabel>A verdade que ninguém fala</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Você toca. Você estuda.<br />
              <span className="text-[#d4a853]">Mas na roda ao vivo você trava.</span>
            </h2>
            <p className="text-[#888880] text-lg mb-10">
              Você conhece centenas de desenhos. Mas existe um momento que separa quem realmente domina o violão de quem só decorou padrões: a roda ao vivo.
            </p>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "A música muda de tom e você fica perdido",
              "Precisa correr atrás da cifra enquanto toca, perdendo o ritmo",
              "Se o cavaco improvisar, você congela",
              "Sabe que deveria tocar de ouvido, mas na hora... branco total",
              "Vê os outros tocando solto e pensa: por que eu não consigo?",
              "Memoriza posições novas mas esquece as antigas",
            ].map((text, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="bg-[#161616] border border-[#2a2a2a] rounded-2xl p-4 flex gap-3 items-start">
                  <span className="text-[#d4a85360] mt-1 shrink-0">—</span>
                  <span className="text-[#c8c0b0] text-sm leading-relaxed">{text}</span>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.3} className="mt-10">
            <div className="bg-[#1a1200] border border-[#d4a85330] rounded-2xl p-6 text-center">
              <p className="text-[#d4a853] font-semibold text-lg mb-2">A culpa não é sua.</p>
              <p className="text-[#888880] leading-relaxed">
                A culpa é do método que você aprendeu. Decorar desenho sem entender a lógica por trás é como dirigir olhando só pro GPS. Funciona enquanto a rota é a mesma. Mas quando sai do caminho? Você se perde.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── SOLUTION ─────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <GoldLabel>A diferença</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Aprenda a{" "}
              <span className="text-[#d4a853]">linguagem</span>
              {" "}do violão 7 cordas,<br className="hidden md:block" /> não só os desenhos.
            </h2>
            <p className="text-[#888880] text-lg leading-relaxed mb-10">
              Quando você entende a lógica de como os arpejos se constroem, como as escalas se movem e como o cromatismo funciona, você consegue tocar qualquer coisa. Qualquer tom. Qualquer improvisação.
            </p>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {[
              { title: "Tocar de ouvido", desc: "Adaptando pra qualquer tom em tempo real, sem cifra." },
              { title: "Autonomia total", desc: "Você pensa e executa. Não memoriza e repete." },
              { title: "Tocar na roda", desc: "Com confiança, improvisar nas baixarias quando precisar." },
            ].map((card, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-[#161616] border border-[#d4a85320] rounded-2xl p-6 text-left h-full">
                  <div className="w-8 h-8 rounded-full bg-[#d4a85320] flex items-center justify-center mb-3">
                    <span className="text-[#d4a853] text-sm font-bold">{i + 1}</span>
                  </div>
                  <h3 className="font-bold text-[#e8e0d0] mb-2">{card.title}</h3>
                  <p className="text-[#888880] text-sm leading-relaxed">{card.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.2}>
            <CtaButton />
            <TrustBadges />
          </FadeIn>
        </div>
      </section>

      <div className="gold-line" />

      {/* ── FOR WHO ───────────────────────────────────── */}
      <section className="py-24 px-4 bg-[#111111]">
        <div className="max-w-4xl mx-auto">
          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              O curso é <span className="text-[#d4a853]">pra você</span>?
            </h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-6">
            <FadeIn delay={0.1}>
              <div className="bg-[#0d1a08] border border-[#2a4a1a] rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-5">
                  <span className="text-2xl">✅</span>
                  <span className="font-bold text-[#68b845] text-lg">É pra você se:</span>
                </div>
                <ul className="space-y-3">
                  {[
                    "Já toca violão e quer entender a lógica por trás da linguagem do violão 7 cordas",
                    "Quer evoluir em 6 meses o que levaria 1 a 2 anos tentando sozinho",
                    "Tem violão de 6 ou 7 cordas e está comprometido com a prática regular",
                    "Quer improvisar nas baixarias com confiança",
                  ].map((t, i) => (
                    <li key={i} className="flex gap-2 text-sm text-[#c8c0b0] leading-relaxed">
                      <span className="text-[#4a8a20] mt-0.5 shrink-0">●</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-[#1a0808] border border-[#4a1a1a] rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-5">
                  <span className="text-2xl">❌</span>
                  <span className="font-bold text-[#dc4040] text-lg">Não é pra você se:</span>
                </div>
                <ul className="space-y-3">
                  {[
                    "Nunca tocou violão. Você precisa de conhecimento básico do instrumento",
                    "Quer decorar padrões prontos. Aqui você aprende a entender, não a memorizar",
                    "Busca um hack rápido em 7 dias. A linguagem leva prática, mas garantida em 6 meses",
                    "Não está disposto a se dedicar 20 a 30 minutos por dia de estudo",
                  ].map((t, i) => (
                    <li key={i} className="flex gap-2 text-sm text-[#c8c0b0] leading-relaxed">
                      <span className="text-[#8a2020] mt-0.5 shrink-0">●</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 7 STRINGS DOUBT ───────────────────────────── */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <div className="bg-[#161616] border border-[#d4a85340] rounded-2xl p-8">
              <p className="text-[#d4a853] font-semibold text-sm uppercase tracking-wider mb-3">A maior dúvida que recebo</p>
              <h3 className="text-2xl font-bold mb-4">
                Preciso ter um violão 7 cordas?
              </h3>
              <div className="text-4xl font-black text-[#d4a853] mb-4">NÃO!</div>
              <p className="text-[#888880] leading-relaxed mb-4">
                O violão 7 cordas não é a ferramenta, é a <strong className="text-[#e8e0d0]">linguagem</strong> que importa. Uma forma de pensar, de construir a harmonia, de entender como os acordes se movem.
              </p>
              <p className="text-[#888880] leading-relaxed">
                Você aprende <strong className="text-[#e8e0d0]">toda essa linguagem</strong> num violão de 6 cordas. Quando (se) quiser comprar o 7 depois, vai tocar naturalmente. Mas pra dominar a lógica, 6 cordas é mais que suficiente.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <div className="gold-line" />

      {/* ── WHAT YOU GET ─────────────────────────────── */}
      <section className="py-24 px-4 bg-[#111111]">
        <div className="max-w-4xl mx-auto">
          <FadeIn className="text-center mb-14">
            <GoldLabel>O que você vai receber</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold">
              Tudo para violão 6 e{" "}
              <span className="text-[#d4a853]">7 cordas</span>
            </h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              {
                icon: "🎬",
                title: "Mais de 120 vídeos em alta qualidade",
                desc: "Cada arpejo, escala, cromatismo e bordadura analisado em todos os tons e qualidades. Dicas de um professor com +20 anos. Não só teoria, mas como aplicar na prática.",
              },
              {
                icon: "📖",
                title: "Apostila interativa completa",
                desc: "Todos os arpejos e escalas clicáveis, prontos pra usar em celular, tablet ou computador. Estude de onde quiser.",
              },
              {
                icon: "✏️",
                title: "Cadernos de exercícios práticos",
                desc: "Roteiros pra treinar cada ferramenta até ficar natural. Exercícios progressivos do básico ao avançado.",
              },
              {
                icon: "♾️",
                title: "Acesso vitalício",
                desc: "Compra uma vez, acessa pro resto da vida. Sem mensalidade, sem prazo. Incluindo todas as atualizações futuras.",
              },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-[#161616] border border-[#2a2a2a] rounded-2xl p-6 flex gap-4 h-full">
                  <span className="text-3xl shrink-0 mt-1">{item.icon}</span>
                  <div>
                    <h3 className="font-bold text-[#e8e0d0] mb-2">{item.title}</h3>
                    <p className="text-[#888880] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.3} className="mt-8">
            <div className="bg-[#0d1a08] border border-[#2a4a1a] rounded-xl p-5 flex items-center justify-center gap-3 text-center">
              <span className="text-3xl">🏆</span>
              <div>
                <p className="text-[#68b845] font-bold text-lg">+500 alunos atendidos</p>
                <p className="text-[#888880] text-sm">Didática aprovada e resultado comprovado</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── RESULTS ───────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn className="text-center mb-12">
            <GoldLabel>Didática aprovada</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold">
              Depois do curso você vai:
            </h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { title: "Entender a lógica por trás dos arpejos e escalas", desc: "Não só decorar desenhos. Você vai construir qualquer arpejo partindo da teoria, em qualquer tom." },
              { title: "Dominar cromatismos e bordaduras", desc: "As características que dão swing e profissionalismo à sua condução no choro e no samba." },
              { title: "Tocar baixarias com confiança", desc: "O que separa o amador do profissional no violão brasileiro. Você vai fazer isso fluir naturalmente." },
              { title: "Improvisar nas baixarias", desc: "Quando você entende a lógica, consegue adaptar pra qualquer tom e contexto. Isso é liberdade musical." },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-[#161616] border border-[#d4a85320] border-l-2 border-l-[#d4a853] rounded-2xl p-6 h-full">
                  <h3 className="font-bold text-[#e8e0d0] mb-2 text-base">{item.title}</h3>
                  <p className="text-[#888880] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <div className="gold-line" />

      {/* ── BONUSES ───────────────────────────────────── */}
      <section className="py-24 px-4 bg-[#111111]">
        <div className="max-w-4xl mx-auto">
          <FadeIn className="text-center mb-12">
            <GoldLabel>Bônus exclusivos</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold">
              Você leva{" "}
              <span className="text-[#d4a853]">R$244 em bônus</span>
              {" "}de graça
            </h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {[
              {
                num: "1",
                title: "Masterclass: Cromatismos Essenciais",
                content: "2 aulas completas (47 min) + 4 apostilas em partitura e tablatura — maiores, menores, 6 e 7 cordas. Aprenda os cromatismos que profissionais usam pra improvisar nas baixarias.",
                value: "R$147",
              },
              {
                num: "2",
                title: "Bordaduras: O Toque Profissional",
                content: "4 aulas (22 min) + partituras e tablatura em todos os tons. As bordaduras que dão swing e deixam seu som profissional. O detalhe que separa o amador do músico experiente.",
                value: "R$97",
              },
            ].map((b, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div className="bg-[#1a1200] border border-[#d4a85340] rounded-2xl p-6 relative overflow-hidden h-full">
                  <div className="absolute top-4 right-4 bg-[#d4a85320] border border-[#d4a85330] rounded-full px-3 py-1 text-xs text-[#d4a853] font-bold line-through opacity-60">
                    {b.value}
                  </div>
                  <div className="text-xs text-[#d4a853] font-semibold uppercase tracking-wider mb-2">Bônus {b.num}</div>
                  <h3 className="font-bold text-lg text-[#e8e0d0] mb-3 pr-16">{b.title}</h3>
                  <p className="text-[#888880] text-sm leading-relaxed mb-4">{b.content}</p>
                  <div className="text-[#68b845] font-bold text-sm">GRÁTIS para você</div>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.2}>
            <div className="bg-[#161616] border border-[#2a2a2a] rounded-xl p-5 text-center">
              <p className="text-[#888880] text-sm mb-1">
                <span className="line-through">Curso R$547 + Bônus R$244 = R$791</span>
              </p>
              <p className="text-[#e8e0d0] font-bold text-lg">
                Hoje você leva tudo por apenas{" "}
                <span className="text-[#e8903a] text-2xl">R$397</span>
                {" "}à vista
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── PRICING ───────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <div className="bg-[#161616] border border-[#d4a85340] rounded-3xl p-8 md:p-12 text-center shadow-2xl">
              <div className="inline-block bg-[#d4a85320] border border-[#d4a85340] rounded-full px-4 py-1 text-xs text-[#d4a853] font-semibold uppercase tracking-wider mb-6">
                Acesso imediato · Preço de lançamento
              </div>
              <div className="text-[#888880] text-sm mb-2 line-through">de R$791</div>
              <div className="text-5xl font-black text-[#d4a853] mb-1">R$397</div>
              <div className="text-[#888880] text-sm mb-1">à vista</div>
              <div className="text-[#e8e0d0] text-lg mb-8">ou 12x de R$39,92</div>
              <CtaButton size="lg" />
              <TrustBadges />
            </div>
          </FadeIn>
        </div>
      </section>

      <div className="gold-line" />

      {/* ── TESTIMONIALS ─────────────────────────────── */}
      <section className="py-24 px-4 bg-[#111111]">
        <div className="max-w-4xl mx-auto">
          <FadeIn className="text-center mb-12">
            <GoldLabel>Resultado real</GoldLabel>
            <h2 className="text-3xl md:text-4xl font-bold">
              O que os alunos dizem
            </h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { id: "LGyxic3d7yg", label: "Compilado de alunos" },
              { id: "RKI9OOMT0So", label: "Aluno — Mentoria José Miranda" },
              { id: "V80sziU7L2o", label: "Alunos — Mentoria José Miranda" },
            ].map((video, i) => (
              <FadeIn key={video.id} delay={i * 0.1}>
                <div className="bg-[#161616] border border-[#2a2a2a] rounded-2xl overflow-hidden">
                  <div className="aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.id}`}
                      title="Depoimento de aluno"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-[#888880] text-xs">{video.label}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── BIO ───────────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <SlideIn from="left" delay={0.1}>
              <div className="relative">
                <Image
                  src="/foto_bio.png"
                  alt="José Miranda"
                  width={1067}
                  height={600}
                  className="rounded-2xl w-full object-cover"
                  priority={false}
                />
                <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur rounded-xl p-3 text-center">
                  <p className="text-xs text-[#d4a853] font-semibold uppercase tracking-wider">Diplomado em Choro</p>
                  <p className="text-xs text-[#888880] mt-0.5">Conservatório de Tatuí/SP</p>
                </div>
              </div>
            </SlideIn>
            <SlideIn from="right" delay={0.2}>
              <GoldLabel>Quem criou este método</GoldLabel>
              <h2 className="text-3xl md:text-4xl font-bold mb-5">
                José Miranda
              </h2>
              <div className="space-y-4 text-[#888880] leading-relaxed">
                <p>
                  Violonista, compositor e professor diplomado em Choro pelo <strong className="text-[#e8e0d0]">Conservatório de Tatuí</strong>, uma das maiores referências de música brasileira do país.
                </p>
                <p>
                  Com mais de <strong className="text-[#e8e0d0]">20 anos de experiência</strong> e quase <strong className="text-[#e8e0d0]">100 mil seguidores no YouTube</strong>, José já tocou em diversos países e é reconhecido pela precisão técnica e didática cristalina.
                </p>
                <p>
                  Seus alunos elogiam consistentemente a clareza dos materiais e a qualidade do ensino, exatamente o que você vai receber neste curso.
                </p>
              </div>
              <div className="flex gap-6 mt-8">
                {[
                  { num: "+20", label: "anos ensinando" },
                  { num: "100k", label: "seguidores" },
                  { num: "+500", label: "alunos" },
                ].map((stat) => (
                  <div key={stat.num} className="text-center">
                    <div className="text-2xl font-black text-[#d4a853]">{stat.num}</div>
                    <div className="text-xs text-[#888880] mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      <div className="gold-line" />

      {/* ── GUARANTEE ────────────────────────────────── */}
      <section className="py-24 px-4 bg-[#111111]">
        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <div className="bg-[#0d1a08] border-2 border-[#2a4a1a] rounded-3xl p-8 md:p-10 text-center">
              <div className="text-6xl mb-5">🛡️</div>
              <p className="text-[#68b845] font-black text-xl uppercase tracking-wide mb-4">
                Garantia de 30 dias — 100% de risco zero
              </p>
              <p className="text-[#888880] leading-relaxed mb-4">
                Você vai entrar, assistir as aulas, e em 30 dias vai saber se a metodologia funciona com você. Se não gostar por qualquer motivo, <strong className="text-[#e8e0d0]">sem perguntas seu dinheiro volta inteiro na conta.</strong>
              </p>
              <p className="text-[#6a9a40] text-sm">
                Isso significa que você testa o curso com zero risco. Se as aulas não fizerem sentido, você não paga nada.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-2xl mx-auto">
          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl font-bold">Perguntas frequentes</h2>
          </FadeIn>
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
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pronto pra dominar a{" "}
              <span className="text-[#d4a853]">linguagem do violão brasileiro</span>?
            </h2>
            <p className="text-[#888880] mb-10">
              Junte-se a mais de 500 alunos que já transformaram sua forma de tocar.
            </p>
            <CtaButton size="lg" />
            <TrustBadges />
          </FadeIn>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────── */}
      <footer className="py-10 px-4 border-t border-[#2a2a2a] text-center text-[#555550] text-xs">
        <p className="mb-3">© José Miranda Violão. Todos os direitos reservados.</p>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#d4a853] hover:text-[#e8c97a] transition-colors"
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
    <FadeIn delay={delay}>
      <details
        ref={ref}
        className="group bg-[#161616] border border-[#2a2a2a] rounded-2xl overflow-hidden cursor-pointer"
      >
        <summary className="flex items-center justify-between p-5 font-semibold text-[#e8e0d0] list-none">
          {question}
          <span className="text-[#d4a853] text-xl group-open:rotate-45 transition-transform duration-200 shrink-0 ml-3">+</span>
        </summary>
        <div className="px-5 pb-5 text-[#888880] text-sm leading-relaxed">
          {answer}
        </div>
      </details>
    </FadeIn>
  );
}
