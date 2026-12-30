"use client";
import { useState } from "react";

const SECOES = [
  {
    id: "hero",
    label: "CAPA",
    campos: [
      { key: "rotulo", label: "Rótulo topo", valor: "Conservatório de Tatuí · +20 anos de ensino" },
      { key: "titulo", label: "Título principal", valor: "Mapeie os arpejos, escalas\ne cromatismos do violão brasileiro", multiline: true },
      { key: "subtitulo", label: "Subtítulo", valor: "Aprenda a linguagem do violão 7 cordas e toque com maestria em qualquer roda, em qualquer tom, sem depender de cifra.", multiline: true },
      { key: "cta", label: "Botão CTA", valor: "QUERO DOMINAR O VIOLÃO BRASILEIRO" },
    ],
  },
  {
    id: "vsl",
    label: "VÍDEO (VSL)",
    campos: [
      { key: "rotulo", label: "Rótulo", valor: "Assista antes de decidir" },
      { key: "titulo", label: "Título", valor: "Veja como o método funciona" },
    ],
  },
  {
    id: "dor",
    label: "DOR",
    campos: [
      { key: "rotulo", label: "Rótulo", valor: "A verdade que ninguém fala" },
      { key: "titulo", label: "Título linha 1", valor: "Você toca. Você estuda." },
      { key: "titulo_destaque", label: "Título linha 2 (dourado)", valor: "Mas na roda ao vivo você trava." },
      { key: "subtitulo", label: "Subtítulo", valor: "Existe um momento que separa quem realmente domina o violão de quem só decorou padrões: a roda ao vivo.", multiline: true },
      { key: "itens", label: "Bullets de dor (um por linha)", valor: "A música muda de tom e você fica perdido\nPrecisa correr atrás da cifra enquanto toca\nSe o cavaco improvisar, você congela\nSabe que deveria tocar de ouvido, mas na hora... branco total\nVê os outros tocando solto e pensa: por que eu não consigo?\nMemoriza posições novas mas esquece as antigas", multiline: true },
      { key: "culpa_titulo", label: "Caixa final — título", valor: "A culpa não é sua." },
      { key: "culpa_texto", label: "Caixa final — texto", valor: "A culpa é do método que você aprendeu. Decorar desenho sem entender a lógica é como dirigir olhando só pro GPS. Funciona enquanto a rota é a mesma. Quando sai do caminho, você se perde.", multiline: true },
    ],
  },
  {
    id: "solucao",
    label: "SOLUÇÃO",
    campos: [
      { key: "rotulo", label: "Rótulo", valor: "A diferença" },
      { key: "titulo", label: "Título", valor: "Aprenda a linguagem do violão 7 cordas,\nnão só os desenhos.", multiline: true },
      { key: "subtitulo", label: "Subtítulo", valor: "Quando você entende como os arpejos se constroem, como as escalas se movem e como o cromatismo funciona, você consegue tocar qualquer coisa. Qualquer tom. Qualquer improvisação.", multiline: true },
    ],
  },
  {
    id: "para_quem",
    label: "PARA QUEM É",
    campos: [
      { key: "sim", label: "Bullets SIM (um por linha)", valor: "Já toca violão e quer entender a lógica por trás da linguagem do violão 6 e 7 cordas\nQuer um caminho organizado, em vez de ficar juntando pedaços sozinho\nTem violão de 6 ou 7 cordas e está comprometido com a prática regular\nQuer as ferramentas para entender as baixarias que sustentam o samba e o choro", multiline: true },
      { key: "nao", label: "Bullets NÃO (um por linha)", valor: "Nunca tocou violão: você precisa de conhecimento básico do instrumento\nQuer decorar padrões prontos: aqui você aprende a entender, não a memorizar\nBusca um atalho de 7 dias, porque fundamento não se resolve em atalho\nNão está disposto a dedicar 20 a 30 minutos por dia de estudo", multiline: true },
    ],
  },
  {
    id: "pergunta",
    label: "PERGUNTA 7 CORDAS",
    campos: [
      { key: "rotulo", label: "Rótulo", valor: "Para quem toca violão" },
      { key: "titulo", label: "Título", valor: "Você já tentou aprender arpejos e escalas no violão de 7 cordas e travou?", multiline: true },
      { key: "subtitulo", label: "Subtítulo", valor: "Se sim, este método foi feito para você." },
    ],
  },
  {
    id: "o_que_recebe",
    label: "O QUE VOCÊ RECEBE",
    campos: [
      { key: "rotulo", label: "Rótulo", valor: "O que você vai receber" },
      { key: "titulo", label: "Título", valor: "Tudo para violão 6 e 7 cordas" },
      { key: "item1", label: "Item 01 — título", valor: "Mais de 120 vídeos em alta qualidade" },
      { key: "item1_desc", label: "Item 01 — texto", valor: "Cada arpejo, escala, cromatismo e bordadura analisado em todos os tons e qualidades.", multiline: true },
      { key: "item2", label: "Item 02 — título", valor: "Apostila interativa completa" },
      { key: "item2_desc", label: "Item 02 — texto", valor: "Todos os arpejos e escalas clicáveis, prontos pra usar em celular, tablet ou computador.", multiline: true },
      { key: "item3", label: "Item 03 — título", valor: "Cadernos de exercícios práticos" },
      { key: "item3_desc", label: "Item 03 — texto", valor: "Roteiros pra treinar cada ferramenta até ficar natural. Exercícios progressivos do básico ao avançado.", multiline: true },
      { key: "item4", label: "Item 04 — título", valor: "Acesso vitalício" },
      { key: "item4_desc", label: "Item 04 — texto", valor: "Compra uma vez, acessa pro resto da vida. Sem mensalidade, sem prazo.", multiline: true },
    ],
  },
  {
    id: "bonus",
    label: "BÔNUS",
    campos: [
      { key: "rotulo", label: "Rótulo", valor: "Bônus exclusivos" },
      { key: "titulo", label: "Título", valor: "Você leva R$244 em bônus de graça" },
      { key: "bonus1_titulo", label: "Bônus 01 — título", valor: "Masterclass: Cromatismos Essenciais" },
      { key: "bonus1_desc", label: "Bônus 01 — texto", valor: "2 aulas completas (47 min) + 4 apostilas em partitura e tablatura. Aprenda os cromatismos que profissionais usam pra improvisar nas baixarias.", multiline: true },
      { key: "bonus2_titulo", label: "Bônus 02 — título", valor: "Bordaduras: O Toque Profissional" },
      { key: "bonus2_desc", label: "Bônus 02 — texto", valor: "4 aulas (22 min) + partituras e tablatura em todos os tons. As bordaduras que dão swing e deixam seu som profissional.", multiline: true },
    ],
  },
  {
    id: "preco",
    label: "PREÇO",
    campos: [
      { key: "rotulo", label: "Rótulo", valor: "Acesso imediato · Preço de lançamento" },
      { key: "de", label: "Preço riscado (de)", valor: "de R$791" },
      { key: "por", label: "Preço principal (por)", valor: "R$397" },
      { key: "parcelado", label: "Parcelamento", valor: "ou 12x de R$41,06 no cartão" },
      { key: "cta", label: "Botão CTA", valor: "QUERO DOMINAR O VIOLÃO BRASILEIRO" },
    ],
  },
  {
    id: "bio",
    label: "BIO",
    campos: [
      { key: "rotulo", label: "Rótulo", valor: "Quem criou este método" },
      { key: "p1", label: "Parágrafo 1", valor: "Violonista, compositor e professor diplomado pelo Conservatório de Tatuí, uma das maiores escolas de música clássica brasileira do país.", multiline: true },
      { key: "p2", label: "Parágrafo 2", valor: "Com mais de 20 anos de experiência e dezenas de milhares de seguidores no YouTube, José tocou em rodas de choro, sambas e palcos por todo o Brasil.", multiline: true },
      { key: "p3", label: "Parágrafo 3", valor: "Seus alunos elogiam consistentemente a qualidade do ensino — a precisão técnica e didática que só vem de quem viveu a música brasileira de dentro.", multiline: true },
      { key: "credencial", label: "Credencial", valor: "Diplomado em Choro · Conservatório de Tatuí/SP" },
    ],
  },
  {
    id: "garantia",
    label: "GARANTIA",
    campos: [
      { key: "rotulo", label: "Rótulo", valor: "Risco zero" },
      { key: "titulo", label: "Título", valor: "Garantia de 15 dias ou seu dinheiro de volta" },
      { key: "texto", label: "Texto", valor: "Se em 15 dias você não sentir que o curso valeu cada centavo, é só pedir o reembolso. Sem burocracia, sem perguntas. O risco é 100% nosso.", multiline: true },
      { key: "cta", label: "Botão final", valor: "QUERO COMEÇAR AGORA" },
    ],
  },
];

type Campo = { key: string; label: string; valor: string; multiline?: boolean };
type Secao = { id: string; label: string; campos: Campo[] };

export default function Editor() {
  const [valores, setValores] = useState<Record<string, Record<string, string>>>({});
  const [secaoAtiva, setSecaoAtiva] = useState("hero");
  const [copiado, setCopiado] = useState(false);

  function handleChange(secaoId: string, key: string, val: string) {
    setValores(prev => ({
      ...prev,
      [secaoId]: { ...prev[secaoId], [key]: val },
    }));
  }

  function gerarResumo() {
    const linhas: string[] = ["MUDANÇAS DE COPY\n"];
    for (const secao of SECOES) {
      const vals = valores[secao.id] ?? {};
      const mudancas = secao.campos.filter(c => vals[c.key] !== undefined && vals[c.key] !== c.valor);
      if (mudancas.length === 0) continue;
      linhas.push(`=== ${secao.label} ===`);
      for (const c of mudancas) {
        linhas.push(`${c.label}:\n${vals[c.key]}`);
      }
      linhas.push("");
    }
    return linhas.join("\n");
  }

  const temMudancas = SECOES.some(s => {
    const vals = valores[s.id] ?? {};
    return s.campos.some(c => vals[c.key] !== undefined && vals[c.key] !== c.valor);
  });

  function copiar() {
    navigator.clipboard.writeText(gerarResumo());
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  }

  const secaoAtual = SECOES.find(s => s.id === secaoAtiva)!;

  return (
    <div className="flex h-screen bg-zinc-950 text-white overflow-hidden">

      {/* ESQUERDA: iframe do site */}
      <div className="flex-1 flex flex-col border-r border-zinc-800">
        <div className="bg-zinc-900 px-4 py-2 flex items-center gap-2 border-b border-zinc-800 shrink-0">
          <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Preview do site</span>
        </div>
        <iframe
          src="/"
          className="flex-1 w-full"
          title="Preview"
        />
      </div>

      {/* DIREITA: painel de edição */}
      <div className="w-[420px] shrink-0 flex flex-col">

        {/* Header */}
        <div className="bg-zinc-900 px-4 py-3 border-b border-zinc-800 flex items-center justify-between shrink-0">
          <div>
            <p className="text-xs font-bold text-yellow-500 tracking-widest">EDITOR DE COPY</p>
            <p className="text-[10px] text-zinc-500">Edite e copie o resumo para mandar pro Claude</p>
          </div>
          <button
            onClick={copiar}
            disabled={!temMudancas}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-widest transition-all ${
              temMudancas
                ? "bg-yellow-500 text-black hover:bg-yellow-400"
                : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
            }`}
          >
            {copiado ? "COPIADO!" : "COPIAR MUDANÇAS"}
          </button>
        </div>

        {/* Tabs das seções */}
        <div className="bg-zinc-900 border-b border-zinc-800 overflow-x-auto shrink-0">
          <div className="flex">
            {SECOES.map(s => {
              const vals = valores[s.id] ?? {};
              const temMudanca = s.campos.some(c => vals[c.key] !== undefined && vals[c.key] !== c.valor);
              return (
                <button
                  key={s.id}
                  onClick={() => setSecaoAtiva(s.id)}
                  className={`px-3 py-2 text-[9px] font-bold tracking-widest whitespace-nowrap border-b-2 transition-all ${
                    secaoAtiva === s.id
                      ? "border-yellow-500 text-yellow-500"
                      : "border-transparent text-zinc-500 hover:text-zinc-300"
                  } ${temMudanca ? "text-yellow-400" : ""}`}
                >
                  {s.label}
                  {temMudanca && <span className="ml-1 text-yellow-500">•</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Campos da seção ativa */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {secaoAtual.campos.map(campo => {
            const vals = valores[secaoAtual.id] ?? {};
            const valAtual = vals[campo.key] ?? campo.valor;
            const mudou = valAtual !== campo.valor;
            return (
              <div key={campo.key}>
                <label className={`block text-[10px] uppercase tracking-widest mb-1 ${mudou ? "text-yellow-500" : "text-zinc-500"}`}>
                  {campo.label} {mudou && "✎"}
                </label>
                {campo.multiline ? (
                  <textarea
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-yellow-600 resize-none leading-relaxed"
                    rows={4}
                    value={valAtual}
                    onChange={e => handleChange(secaoAtual.id, campo.key, e.target.value)}
                  />
                ) : (
                  <input
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-yellow-600"
                    value={valAtual}
                    onChange={e => handleChange(secaoAtual.id, campo.key, e.target.value)}
                  />
                )}
                {mudou && (
                  <p className="text-[10px] text-zinc-600 mt-1 italic">
                    original: {campo.valor.slice(0, 70)}{campo.valor.length > 70 ? "..." : ""}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Resumo das mudanças */}
        {temMudancas && (
          <div className="border-t border-zinc-800 p-4 max-h-48 overflow-y-auto shrink-0">
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-2">Resumo para colar no Claude</p>
            <pre className="text-[10px] text-zinc-400 whitespace-pre-wrap leading-relaxed">{gerarResumo()}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
