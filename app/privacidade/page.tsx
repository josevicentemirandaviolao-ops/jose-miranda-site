import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidade | José Miranda",
  description: "Política de privacidade do site e das ferramentas de José Miranda.",
};

export default function Privacidade() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "64px 24px", lineHeight: 1.7 }}>
      <h1 style={{ fontSize: 28, marginBottom: 24 }}>Política de Privacidade</h1>
      <p>Última atualização: 19 de dezembro de 2026.</p>

      <p>
        Esta política descreve como José Miranda ("nós") trata dados ao usar
        ferramentas de agendamento e publicação de conteúdo nas redes sociais
        (incluindo Instagram e YouTube), operadas para a divulgação de aulas,
        cursos e conteúdo sobre violão.
      </p>

      <h2 style={{ fontSize: 20, marginTop: 32, marginBottom: 12 }}>Quais dados usamos</h2>
      <p>
        Usamos apenas os dados necessários para agendar e publicar conteúdo nas
        contas oficiais de Instagram e YouTube de José Miranda: tokens de
        autenticação (OAuth) concedidos por essas plataformas, e os próprios
        vídeos, imagens e legendas enviados para publicação.
      </p>

      <h2 style={{ fontSize: 20, marginTop: 32, marginBottom: 12 }}>Como usamos</h2>
      <p>
        Os dados são usados exclusivamente para agendar e publicar conteúdo nas
        contas conectadas. Não compartilhamos, vendemos nem usamos esses dados
        para qualquer outra finalidade.
      </p>

      <h2 style={{ fontSize: 20, marginTop: 32, marginBottom: 12 }}>Armazenamento</h2>
      <p>
        Tokens de acesso ficam armazenados localmente, em infraestrutura
        própria, e não são compartilhados com terceiros além das próprias
        plataformas (Google/YouTube, Meta/Instagram) para as quais foram
        emitidos.
      </p>

      <h2 style={{ fontSize: 20, marginTop: 32, marginBottom: 12 }}>Contato</h2>
      <p>
        Dúvidas sobre esta política podem ser enviadas para{" "}
        <a href="mailto:josevicentemiranda@gmail.com">
          josevicentemiranda@gmail.com
        </a>
        .
      </p>
    </main>
  );
}
