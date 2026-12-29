// Contagem anônima do aviso de cookies: só o total de "ok" e "nao" por dia.
// Não grava IP, cookie nem identificador. Precisa do banco D1 ligado como "CONTAGEM".

type Consulta = { bind: (...valores: string[]) => Consulta; run: () => Promise<unknown> };
type Banco = { prepare: (sql: string) => Consulta };

export async function onRequestPost({ request, env }: { request: Request; env: { CONTAGEM?: Banco } }) {
  // Só aceita o aviso do próprio site.
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return new Response(null, { status: 403 });
  }
  const escolha = (await request.text()).trim();
  if (escolha !== "ok" && escolha !== "nao") return new Response(null, { status: 400 });
  if (!env.CONTAGEM) return new Response(null, { status: 503 });

  const dia = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
  await env.CONTAGEM.prepare(
    "CREATE TABLE IF NOT EXISTS cookies (dia TEXT, escolha TEXT, total INTEGER, PRIMARY KEY (dia, escolha))",
  ).run();
  await env.CONTAGEM.prepare(
    "INSERT INTO cookies (dia, escolha, total) VALUES (?1, ?2, 1) ON CONFLICT (dia, escolha) DO UPDATE SET total = total + 1",
  )
    .bind(dia, escolha)
    .run();
  return new Response(null, { status: 204 });
}
