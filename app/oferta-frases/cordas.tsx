"use client";

// Sete cordas que vibram uma depois da outra, como num dedilhado. Um toque dedilha de novo.
export function SeteCordas() {
  return (
    <svg
      viewBox="0 0 300 78"
      className="w-full max-w-sm mx-auto cursor-pointer select-none outline-none focus-visible:outline-2 focus-visible:outline-[#d4a853]"
      role="button"
      tabIndex={0}
      aria-label="Sete cordas vibrando. Toque para dedilhar de novo."
      onClick={(e) => e.currentTarget.setCurrentTime(0)}
      // o clique e o toque não dão foco: o contorno fica só para quem navega pelo teclado
      onMouseDown={(e) => e.preventDefault()}
      style={{ WebkitTapHighlightColor: "transparent" }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.setCurrentTime(0); }
      }}
    >
      {/* área de toque: o conjunto inteiro, e não só as linhas */}
      <rect width="300" height="78" fill="transparent" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const y = 9 + i * 10;
        const corda = (desvio: number) => `M4 ${y} Q150 ${y + desvio} 296 ${y}`;
        return (
          <path key={i} d={corda(0)} fill="none" stroke="#d4a853" strokeWidth={0.6 + i * 0.2} strokeLinecap="round" opacity={0.85}>
            <animate
              attributeName="d"
              dur="3s"
              begin={`${i * 0.16}s`}
              repeatCount="indefinite"
              keyTimes="0;0.04;0.08;0.12;0.16;0.2;0.25;0.3;1"
              values={[0, -13, 11, -9, 7, -4, 2, 0, 0].map(corda).join(";")}
            />
          </path>
        );
      })}
    </svg>
  );
}
