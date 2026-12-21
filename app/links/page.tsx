import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Links | José Miranda",
  description:
    "Todos os links de José Miranda: redes sociais, mentoria e cursos de violão.",
};

const redes = [
  { label: "Instagram", href: "https://instagram.com/josemirandaviolao" },
  { label: "YouTube", href: "https://www.youtube.com/josemiranda" },
  { label: "TikTok", href: "https://tiktok.com/@josemirandaguitar" },
  { label: "Telegram", href: "https://t.me/+-CEgrIjMDC85NTY0" },
];

const produtos = [
  {
    label: "Arpejos e Escalas 6 e 7 Cordas",
    href: "http://josemirandaviolao.com.br/arpejos-e-escalas-6-e-7-cordas",
  },
  {
    label: "Transcrições Violão 7 cordas",
    href: "https://pay.hotmart.com/W94680277D?off=8osbtas5",
  },
  {
    label: "Dominando os Acordes Violão 6 e 7 cordas",
    href: "http://josemirandaviolao.com.br/dicionario-de-acordes",
  },
  {
    label: "Frases dos Mestres Violão 6 e 7 cordas",
    href: "http://josemirandaviolao.com.br/frases-dos-mestres",
  },
];

const cardBase: React.CSSProperties = {
  display: "block",
  width: "100%",
  textAlign: "center",
  padding: "16px 20px",
  borderRadius: 12,
  border: "1px solid var(--border)",
  background: "var(--bg-card)",
  color: "var(--text)",
  textDecoration: "none",
  fontSize: 16,
  marginBottom: 12,
};

export default function Links() {
  return (
    <main
      style={{
        maxWidth: 480,
        margin: "0 auto",
        padding: "48px 20px 64px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          fontSize: 24,
          color: "var(--gold)",
          marginBottom: 4,
          textAlign: "center",
        }}
      >
        @josemirandaviolao
      </h1>
      <p
        style={{
          color: "var(--text-muted)",
          marginBottom: 32,
          textAlign: "center",
        }}
      >
        Músico e Professor
      </p>

      <section style={{ width: "100%", marginBottom: 24 }}>
        {redes.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            style={cardBase}
          >
            {item.label}
          </a>
        ))}
      </section>

      <section style={{ width: "100%", marginBottom: 32 }}>
        <a
          href="http://josemirandaviolao.com.br/mentoria-josemiranda"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            ...cardBase,
            background: "var(--orange)",
            borderColor: "var(--orange-dark)",
            color: "#1a1206",
            fontWeight: 700,
            fontSize: 17,
            padding: "20px 20px",
          }}
        >
          Sessão de Diagnóstico Gratuita
        </a>
      </section>

      <section style={{ width: "100%" }}>
        {produtos.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...cardBase, fontSize: 14, color: "var(--text-muted)" }}
          >
            {item.label}
          </a>
        ))}
      </section>
    </main>
  );
}
