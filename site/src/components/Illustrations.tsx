/**
 * Ilustrações editoriais provisórias (SVG, geradas para o site).
 * Sem pessoas: o retrato e as fotos reais dos projetos devem vir da/o profissional.
 * Cores via tokens CSS, então seguem a paleta automaticamente.
 */

const ink = 'var(--ink)';

/** Topo: canto de escuta — poltrona, janela com luz, planta e mesinha. */
export function ListeningRoom() {
  return (
    <svg viewBox="0 0 360 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="360" height="480" fill="var(--paper)" />
      <rect y="372" width="360" height="108" fill="var(--paper-deep)" />
      <line x1="0" y1="372" x2="360" y2="372" stroke={ink} strokeWidth="1" opacity=".35" />
      {/* janela e feixe de luz */}
      <path d="M44 250 L174 250 L300 470 L10 470 Z" fill="#fffdf8" opacity=".55" />
      <rect x="44" y="70" width="130" height="180" rx="65" fill="#fbf8f2" stroke={ink} strokeWidth="1.2" />
      <path d="M109 70 V250 M44 160 H174" stroke={ink} strokeWidth="1" opacity=".6" />
      <path d="M52 92 C70 150 66 200 58 246" fill="none" stroke="var(--sand)" strokeWidth="10" opacity=".7" />
      {/* tapete */}
      <ellipse cx="220" cy="424" rx="130" ry="22" fill="var(--sand)" opacity=".75" />
      {/* poltrona */}
      <rect x="182" y="236" width="134" height="128" rx="44" fill="var(--accent-soft)" />
      <rect x="170" y="318" width="158" height="58" rx="20" fill="var(--sand)" />
      <rect x="160" y="300" width="34" height="80" rx="16" fill="var(--accent-soft)" />
      <rect x="304" y="300" width="34" height="80" rx="16" fill="var(--accent-soft)" />
      <path d="M190 376 L184 410 M308 376 L314 410" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      <rect x="214" y="300" width="70" height="30" rx="12" fill="#efe7d6" />
      {/* planta */}
      <path d="M36 406 L84 406 L78 448 L42 448 Z" fill="#b98b6c" />
      {[
        [60, 360, -30],
        [52, 336, -12],
        [70, 330, 18],
        [44, 372, -55],
        [80, 364, 40],
      ].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="11" ry="30" fill="var(--accent)" opacity={0.75 + (i % 2) * 0.2} transform={`rotate(${r} ${x} ${y})`} />
      ))}
      <path d="M60 406 C60 380 58 360 56 340" stroke="var(--accent-strong)" strokeWidth="1.5" fill="none" />
      {/* mesinha com xícara */}
      <ellipse cx="128" cy="346" rx="28" ry="6" fill="var(--ink)" opacity=".8" />
      <path d="M128 352 V410 M114 410 H142" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M118 330 h18 v10 a9 9 0 0 1 -18 0 Z" fill="#fbf8f2" stroke={ink} strokeWidth="1" />
      <path d="M124 322 c2 -6 -2 -8 0 -14 M131 322 c2 -6 -2 -8 0 -14" stroke={ink} strokeWidth=".8" fill="none" opacity=".5" />
    </svg>
  );
}

/** Projeto social / grupo: roda de cadeiras vista de cima. */
export function CircleOfChairs() {
  const n = 8;
  return (
    <svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="480" height="360" fill="var(--paper-deep)" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={i * 60} y1="0" x2={i * 60 - 40} y2="360" stroke={ink} strokeWidth=".6" opacity=".12" />
      ))}
      <circle cx="240" cy="180" r="128" fill="var(--sand)" opacity=".7" />
      <circle cx="240" cy="180" r="112" fill="none" stroke={ink} strokeWidth=".8" strokeDasharray="2 6" opacity=".5" />
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * 360;
        return (
          <g key={i} transform={`rotate(${a} 240 180)`}>
            <rect x="221" y="48" width="38" height="34" rx="9" fill={i % 3 === 0 ? 'var(--accent)' : 'var(--accent-soft)'} />
            <path d="M219 46 Q240 34 261 46" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      <circle cx="240" cy="180" r="30" fill="#fbf8f2" stroke={ink} strokeWidth="1" />
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="240" cy="166" rx="6" ry="15" fill="var(--accent)" transform={`rotate(${r} 240 180)`} />
      ))}
      <circle cx="240" cy="180" r="5" fill="#b98b6c" />
    </svg>
  );
}

/** Iniciativa educativa: livro aberto, caderno, lápis e chá. */
export function StudyTable() {
  return (
    <svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="480" height="360" fill="var(--sand)" />
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={`M0 ${20 + i * 55} C160 ${10 + i * 55} 320 ${32 + i * 55} 480 ${18 + i * 55}`} stroke="#b9a283" strokeWidth="1" fill="none" opacity=".5" />
      ))}
      {/* livro aberto */}
      <g transform="rotate(-6 200 190)">
        <path d="M80 110 Q140 96 200 118 L200 292 Q140 272 80 286 Z" fill="#fbf8f2" stroke={ink} strokeWidth="1" />
        <path d="M200 118 Q260 96 320 110 L320 286 Q260 272 200 292 Z" fill="#f3ecdf" stroke={ink} strokeWidth="1" />
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} opacity=".45">
            <line x1="96" y1={136 + i * 18} x2={i === 7 ? 150 : 186} y2={134 + i * 18} stroke={ink} strokeWidth="1.4" />
            <line x1="214" y1={134 + i * 18} x2={i === 4 ? 260 : 304} y2={136 + i * 18} stroke={ink} strokeWidth="1.4" />
          </g>
        ))}
        <path d="M200 118 V292" stroke={ink} strokeWidth="1.2" />
      </g>
      {/* caderno */}
      <g transform="rotate(10 380 250)">
        <rect x="330" y="170" width="110" height="150" rx="6" fill="var(--accent)" />
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx="336" cy={182 + i * 15} r="3" fill="none" stroke="#f3eee4" strokeWidth="1.4" />
        ))}
        <rect x="360" y="196" width="60" height="18" rx="3" fill="#f3eee4" opacity=".85" />
      </g>
      {/* lápis */}
      <g transform="rotate(-28 300 300)">
        <rect x="240" y="296" width="120" height="10" fill="#d9a066" />
        <path d="M360 296 L376 301 L360 306 Z" fill="#efe7d6" />
        <rect x="232" y="296" width="10" height="10" fill="var(--accent-strong)" />
      </g>
      {/* xícara de chá */}
      <circle cx="400" cy="80" r="40" fill="#efe7d6" stroke={ink} strokeWidth="1" />
      <circle cx="400" cy="80" r="27" fill="#fbf8f2" stroke={ink} strokeWidth="1" />
      <circle cx="400" cy="80" r="20" fill="#c9a77d" />
      <path d="M427 80 h12" stroke={ink} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

/** Publicação: pilha de folhas, caneta e clipe. */
export function PaperStack() {
  return (
    <svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="480" height="360" fill="var(--accent-soft)" />
      {Array.from({ length: 24 }, (_, i) => (
        <line key={i} x1={i * 22} y1="0" x2={i * 22} y2="360" stroke="#fbf8f2" strokeWidth="1" opacity=".25" />
      ))}
      {[
        [-9, 0.55],
        [-4, 0.75],
        [3, 1],
      ].map(([r, o], k) => (
        <g key={k} transform={`rotate(${r} 230 185)`} opacity={o}>
          <rect x="130" y="50" width="200" height="270" rx="3" fill="#fbf8f2" stroke={ink} strokeWidth="1" />
        </g>
      ))}
      <g transform="rotate(3 230 185)">
        <rect x="152" y="78" width="96" height="12" rx="2" fill={ink} opacity=".75" />
        <rect x="152" y="98" width="140" height="6" rx="2" fill={ink} opacity=".3" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x="152" y={124 + i * 14} width={i % 5 === 4 ? 90 : 156} height="4" rx="2" fill={ink} opacity=".25" />
        ))}
        <path d="M300 40 v44 a10 10 0 0 1 -20 0 v-36 a6 6 0 0 1 12 0 v30" fill="none" stroke="#8c7b69" strokeWidth="2.5" />
      </g>
      {/* caneta-tinteiro */}
      <g transform="rotate(32 380 250)">
        <rect x="300" y="244" width="140" height="14" rx="7" fill="var(--ink)" />
        <rect x="408" y="244" width="8" height="14" fill="#d9a066" />
        <path d="M300 244 L272 251 L300 258 Z" fill="#c9a77d" />
      </g>
    </svg>
  );
}

/** Fechamento: janela em arco com cortina e luz da manhã. */
export function MorningWindow() {
  return (
    <svg viewBox="0 0 360 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf6ec" />
          <stop offset="1" stopColor="var(--sand)" />
        </linearGradient>
      </defs>
      <rect width="360" height="480" fill="url(#sky)" />
      <circle cx="250" cy="300" r="70" fill="#fffaf0" opacity=".9" />
      <path d="M0 390 C80 360 140 380 200 365 S320 350 360 360 V480 H0 Z" fill="var(--accent-soft)" opacity=".8" />
      <path d="M0 420 C90 400 170 420 250 405 S330 398 360 404 V480 H0 Z" fill="var(--accent)" opacity=".45" />
      <path d="M180 0 V480 M0 240 H360" stroke="#efe7da" strokeWidth="6" opacity=".9" />
      <path d="M-10 0 C40 80 10 160 50 240 S20 400 60 480 L-10 480 Z" fill="#fbf8f2" opacity=".85" />
      <path d="M370 0 C320 90 350 170 310 250 S340 400 300 480 L370 480 Z" fill="#fbf8f2" opacity=".85" />
    </svg>
  );
}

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
