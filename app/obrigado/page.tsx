import type { Metadata } from "next";
import Image from "next/image";
import { Parabens, Passos } from "./festa";

// Página de parabéns, a mesma para os três funis da Hotmart (Arpejos, Técnica e Dicionário).
// Não cita o curso, porque não sabe o que a pessoa comprou. Vale também para quem gerou boleto.
export const metadata: Metadata = {
  title: "Parabéns | José Miranda",
  description: "Como receber o acesso ao seu material.",
  robots: { index: false, follow: false },
};

const EMAIL = "suportejosemiranda@gmail.com";

const PASSOS = [
  {
    titulo: "Pagamento confirmado",
    texto: "Assim que a Hotmart confirmar, seu acesso é liberado.",
  },
  {
    titulo: "Chega a mensagem",
    texto: "Você recebe por e-mail ou WhatsApp todas as instruções.",
  },
  {
    titulo: "Entre e comece",
    texto: "Acesse a plataforma: o seu material está lá.",
  },
];

export default function Obrigado() {
  return (
    <main className="bg-[#0d0d0d] text-[#e8e0d0] min-h-screen px-4 py-12">
      <div className="max-w-xl mx-auto text-center">
        <Parabens />
        <p className="text-lg md:text-xl font-semibold text-[#d4a853] mb-8">
          Você começou a trilhar o caminho para a sua transformação!
        </p>
        <Image
          src="/images/ze-foto-3.webp"
          alt="José Miranda abraçando o violão"
          width={846}
          height={1073}
          className="w-4/5 h-auto mx-auto mb-12 [mask-image:linear-gradient(to_bottom,#000_70%,transparent_97%)]"
        />
        <h2 className="text-2xl font-bold text-white mb-8">O que acontece agora</h2>
        <Passos passos={PASSOS} />
        <p className="text-[#888880] leading-relaxed">
          Alguma dúvida? Fale com o suporte:
          <a href={`mailto:${EMAIL}`} className="block mt-1 text-sm text-[#d4a853] underline">
            {EMAIL}
          </a>
        </p>
      </div>
    </main>
  );
}
