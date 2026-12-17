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
      { key: "culpa_texto", label: "Caixa final — texto", valor: "A culpa é do método que você aprendeu. Decorar desenho sem entender a lógica é como dirigir olhando só pro GPS — funciona enquanto a rota é a mesma. Quando sai do caminho, você se perde.", multiline: true },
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
      { key: "sim", label: "Bullets SIM (um por linha)", valor: "Já toca violão e quer entender a lógica por trás da linguagem do violão 7 cordas\nQuer evoluir em 6 meses o que levaria 1 a 2 anos tentando sozinho\nTem violão de 6 ou 7 cordas e está comprometido com a prática regular\nQuer improvisar nas baixarias com confiança", multiline: true },
      { key: "nao", label: "Bullets NÃO (um por linha)", valor: "Nunca tocou violão — você precisa de conhecimento básico do instrumento\nQuer decorar padrões prontos — aqui você aprende a entender, não a memorizar\nBusca um hack rápido em 7 dias — a linguagem leva prática, garantida em 6 meses\nNão está disposto a dedicar 20 a 30 minutos por dia de estudo", multiline: true },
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
      { key: "parcelado", label: "Parcelamento", valor: "ou 12x de R$39,92" },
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
      { key: "titulo", label: "Título", valor: "Garantia de 30 dias ou seu dinheiro de volta" },
      { key: "texto", label: "Texto", valor: "Se em 30 dias você não sentir que o curso valeu cada centavo, é só pedir o reembolso. Sem burocracia, sem perguntas. O risco é 100% nosso.", multiline: true },
      { key: "cta", label: "Botão final", valor: "QUERO COMEÇAR AGORA" },
    ],
  },
];

type Campo = { key: string; label: string; valor: string; multiline?: boolean };
type Secao = { id: string; label: string; campos: Campo[] };

function SecaoEditor({ secao, valores, onChange }: {
  secao: Secao;
  valores: Record<string, string>;
  onChange: (key: string, val: string) => void;
}) {
  const [aberta, setAberta] = useState(false);
  const temMudanca = secao.campos.some(c => valores[c.key] !== undefined && valores[c.key] !== c.valor);

  return (
    <div className={`border rounded-xl overflow-hidden transition-all ${temMudanca ? "border-yellow-500" : "border-zinc-700"}`}>
      <button
        onClick={() => setAberta(!aberta)}
        className="w-full flex items-center justify-between px-4 py-3 bg-zinc-900 hover:bg-zinc-800 transition-colors text-left"
      >
        <span className="text-xs font-bold tracking-widest text-zinc-400">{secao.label}</span>
        <span className="flex items-center gap-2">
          {temMudanca && <span className="text-[10px] text-yellow-500 font-bold">EDITADO</span>}
          <span className="text-zinc-600 text-sm">{aberta ? "▲" : "▼"}</span>
        </span>
      </button>
      {aberta && (
        <div className="bg-zinc-950 p-4 space-y-4">
          {secao.campos.map(campo => (
            <div key={campo.key}>
              <label className="block text-[10px] text-zinc-500 uppercase tracking-widest mb-1">{campo.label}</label>
              {campo.multiline ? (
                <textarea
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-yellow-600 resize-none"
                  rows={3}
                  value={valores[campo.key] ?? campo.valor}
                  onChange={e => onChange(campo.key, e.target.value)}
                />
              ) : (
                <input
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-yellow-600"
                  value={valores[campo.key] ?? campo.valor}
                  onChange={e => onChange(campo.key, e.target.value)}
                />
              )}
              {valores[campo.key] !== undefined && valores[campo.key] !== campo.valor && (
                <p className="text-[10px] text-zinc-600 mt-1 italic">original: {campo.valor.slice(0, 60)}{campo.valor.length > 60 ? "..." : ""}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Editor() {
  const [valores, setValores] = useState<Record<string, Record<string, string>>>({});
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

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="sticky top-0 z-50 bg-zinc-900 border-b border-zinc-800 px-4 py-3 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-yellow-500 tracking-widest">EDITOR DE COPY</p>
          <p className="text-[10px] text-zinc-500">Edite e copie o resumo para mandar pro Claude</p>
        </div>
        <button
          onClick={copiar}
          disabled={!temMudancas}
          className={`px-4 py-2 rounded-lg text-xs font-bold tracking-widest transition-all ${
            temMudancas
              ? "bg-yellow-500 text-black hover:bg-yellow-400"
              : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
          }`}
        >
          {copiado ? "COPIADO!" : "COPIAR MUDANÇAS"}
        </button>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-3">
        {SECOES.map(secao => (
          <SecaoEditor
            key={secao.id}
            secao={secao}
            valores={valores[secao.id] ?? {}}
            onChange={(key, val) => handleChange(secao.id, key, val)}
          />
        ))}

        {temMudancas && (
          <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-4">
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-2">Preview do resumo</p>
            <pre className="text-xs text-zinc-400 whitespace-pre-wrap leading-relaxed">{gerarResumo()}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
