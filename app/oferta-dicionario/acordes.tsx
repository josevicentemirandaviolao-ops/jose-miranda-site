// Diagramas do Dó maior e das duas inversões, no 7 cordas (a sétima fica sem tocar).
// Cordas da mais grave para a mais aguda: -1 não toca, 0 solta, número é a casa.
const ACORDES = [
  { nome: "C", casas: [-1, -1, 3, 2, 0, 1, 0] },
  { nome: "C/E", casas: [-1, 0, 3, 2, 0, 1, 0] },
  { nome: "C/G", casas: [-1, 3, 3, 2, 0, 1, 0] },
];

function Diagrama({ nome, casas }: { nome: string; casas: number[] }) {
  const x = (corda: number) => 8 + corda * 12;
  return (
    <svg viewBox="0 0 88 136" className="w-full" role="img" aria-label={`Acorde ${nome}`}>
      <text x="44" y="132" textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--destaque)">{nome}</text>
      <rect x="8" y="34" width="72" height="3" fill="var(--texto)" />
      {[1, 2, 3, 4].map((t) => (
        <line key={t} x1="8" x2="80" y1={35 + t * 19} y2={35 + t * 19} stroke="var(--suave)" strokeWidth="1" />
      ))}
      {casas.map((casa, corda) => (
        <g key={corda}>
          <line x1={x(corda)} x2={x(corda)} y1="35" y2="111" stroke="var(--suave)" strokeWidth="1" />
          {casa > 0 ? (
            <circle cx={x(corda)} cy={35 + casa * 19 - 9.5} r="5" fill="var(--destaque)" />
          ) : (
            <text x={x(corda)} y="29" textAnchor="middle" fontSize="9" fill={casa === 0 ? "var(--texto)" : "var(--suave)"}>
              {casa === 0 ? "○" : "×"}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

export function Acordes() {
  return (
    <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto">
      {ACORDES.map((a) => (
        <Diagrama key={a.nome} {...a} />
      ))}
    </div>
  );
}
