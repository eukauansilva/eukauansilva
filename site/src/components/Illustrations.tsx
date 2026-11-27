/**
 * Diagrama da mentoria (SVG). As demais imagens do site são fotos em public/fotos/.
 */

/** Mentoria: degraus que sobem até uma bandeira — caminho acompanhado. Fundo escuro. */
export function SteppingPath() {
  const steps = [
    [30, 230],
    [110, 200],
    [190, 165],
    [270, 125],
  ];
  return (
    <svg viewBox="0 0 400 280" aria-hidden="true">
      <path d="M40 250 C120 240 200 200 330 90" fill="none" stroke="var(--on-night-2)" strokeWidth="1" strokeDasharray="3 7" opacity=".7" />
      {steps.map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width="70" height="16" rx="8" fill={i === steps.length - 1 ? 'var(--accent-on-night)' : 'var(--night-line)'} />
          <text x={x + 35} y={y - 10} textAnchor="middle" fontSize="11" fill="var(--on-night-2)" fontFamily="var(--font-body)">
            {String(i + 1).padStart(2, '0')}
          </text>
        </g>
      ))}
      <path d="M335 125 V60" stroke="var(--on-night)" strokeWidth="1.5" />
      <path d="M335 60 L372 72 L335 84 Z" fill="var(--accent-on-night)" />
    </svg>
  );
}
