import type { Metadata } from "next";
import { BotaoPreferenciasCookies } from "@/components/cookies";

export const metadata: Metadata = {
  title: "Política de Privacidade | José Miranda",
  description: "Política de privacidade do site e das ferramentas de José Miranda.",
};

const titulo = { fontSize: 20, marginTop: 32, marginBottom: 12 };

export default function Privacidade() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "64px 24px", lineHeight: 1.7 }}>
      <h1 style={{ fontSize: 28, marginBottom: 24 }}>Política de Privacidade</h1>
      <p>Última atualização: 28 de dezembro de 2026.</p>

      <p>
        Esta política descreve como José Miranda (&quot;nós&quot;) trata dados de quem
        visita este site e ao usar ferramentas de agendamento e publicação de conteúdo nas redes sociais
        (incluindo Instagram e YouTube), operadas para a divulgação de aulas,
        cursos e conteúdo sobre violão.
      </p>
      <p style={{ marginTop: 12 }}>
        O responsável pelo tratamento é 28.544.552 JOSE VICENTE MIRANDA FILHO,
        CNPJ 28.544.552/0001-80.
      </p>

      <h2 style={titulo}>Visitas a este site</h2>
      <p>
        Na página do curso, as ferramentas abaixo só são ligadas se você clicar
        em &quot;OK&quot; no aviso de cookies. A base legal é o seu consentimento.
        Quem não permite navega e compra normalmente.
      </p>
      <ul style={{ paddingLeft: 20, listStyle: "disc", marginTop: 12 }}>
        <li>
          <strong>Google Analytics</strong> (Google): conta as visitas e registra
          o que é usado na página, como seções vistas, rolagem, vídeos assistidos,
          perguntas abertas e cliques nos botões de compra e de WhatsApp.
        </li>
        <li>
          <strong>Pixel da Meta</strong> (Facebook e Instagram): registra a visita
          e o clique no WhatsApp, para medir o resultado dos anúncios e direcionar
          anúncios a quem já visitou a página.
        </li>
        <li>
          <strong>Microsoft Clarity</strong> (Microsoft): grava como a página é
          usada (cliques, rolagem e movimento) e monta mapas de calor.
        </li>
      </ul>
      <p style={{ marginTop: 12 }}>
        Essas ferramentas usam cookies e recebem dados técnicos, como o tipo de
        aparelho e de navegador, o endereço IP e o endereço da página. Google,
        Meta e Microsoft podem tratar esses dados fora do Brasil, conforme as
        políticas de cada empresa:{" "}
        <a href="https://policies.google.com/privacy">Google</a>,{" "}
        <a href="https://www.facebook.com/privacy/policy/">Meta</a> e{" "}
        <a href="https://privacy.microsoft.com/pt-br/privacystatement">Microsoft</a>.
      </p>

      <h2 style={titulo}>Por quanto tempo guardamos</h2>
      <p>
        Os dados das visitas são guardados por até 14 meses.
      </p>

      <h2 style={titulo}>Contagem do aviso de cookies</h2>
      <p>
        Contamos quantas vezes o &quot;OK&quot; e o &quot;Não permito&quot; são clicados no aviso.
        É um número anônimo, somado por dia, sem cookie, sem identificador e sem
        guardar o seu endereço IP.
      </p>

      <h2 style={titulo}>Como mudar sua escolha</h2>
      <p>
        Você pode mudar a sua escolha a qualquer momento, aqui ou no rodapé
        da página do curso. Se você não permitir, deixamos de medir e apagamos os cookies de
        medição gravados no endereço deste site. Também é possível bloquear ou
        apagar cookies nas configurações do seu navegador.
      </p>
      <p style={{ marginTop: 12 }}>
        <BotaoPreferenciasCookies className="underline cursor-pointer" />
      </p>
      <p style={{ marginTop: 12 }}>
        A sua escolha fica guardada no próprio navegador, para não perguntarmos de
        novo.
      </p>

      <h2 style={titulo}>Vídeos e compra</h2>
      <p>
        As capas dos vídeos vêm do YouTube e, ao tocar em um vídeo, o player do
        YouTube é carregado e pode gravar cookies próprios. A compra é feita na
        Hotmart, que tem sua própria política de privacidade. O link para a Hotmart
        leva a informação de origem da visita (por exemplo, o anúncio e o botão
        clicado), mesmo para quem não permite os cookies.
      </p>

      <h2 style={titulo}>Seus direitos</h2>
      <p>
        Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir a confirmação
        de que tratamos seus dados, o acesso, a correção, a eliminação, informações
        sobre com quem são compartilhados e a revogação do consentimento. É só
        escrever para o e-mail no fim desta página.
      </p>

      <h2 style={titulo}>Agendamento de publicações: quais dados usamos</h2>
      <p>
        Usamos apenas os dados necessários para agendar e publicar conteúdo nas
        contas oficiais de Instagram e YouTube de José Miranda: tokens de
        autenticação (OAuth) concedidos por essas plataformas, e os próprios
        vídeos, imagens e legendas enviados para publicação.
      </p>

      <h2 style={titulo}>Agendamento de publicações: como usamos</h2>
      <p>
        Os dados são usados exclusivamente para agendar e publicar conteúdo nas
        contas conectadas. Não compartilhamos, vendemos nem usamos esses dados
        para qualquer outra finalidade.
      </p>

      <h2 style={titulo}>Agendamento de publicações: armazenamento</h2>
      <p>
        Tokens de acesso ficam armazenados localmente, em infraestrutura
        própria, e não são compartilhados com terceiros além das próprias
        plataformas (Google/YouTube, Meta/Instagram) para as quais foram
        emitidos.
      </p>

      <h2 style={titulo}>Contato</h2>
      <p>
        Dúvidas sobre esta política podem ser enviadas para{" "}
        <a href="mailto:suportejosemiranda@gmail.com">
          suportejosemiranda@gmail.com
        </a>
        .
      </p>
    </main>
  );
}
