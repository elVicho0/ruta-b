/**
 * Pictogramas en una caja de 100×100, en `currentColor`.
 * Solo para lo que el libro de CONASET no ilustra; los testigos siguen la forma de los símbolos que usan los autos.
 */
import type { ReactElement } from 'react';

/** Punta de flecha triangular con vértice en (x, y) apuntando en `ang` grados (0 = derecha, 90 = abajo). */
export function punta(x: number, y: number, ang: number, l = 22, a = 26) {
  const r = (ang * Math.PI) / 180;
  const bx = x - Math.cos(r) * l;
  const by = y - Math.sin(r) * l;
  const px = Math.cos(r + Math.PI / 2) * (a / 2);
  const py = Math.sin(r + Math.PI / 2) * (a / 2);
  return `${x},${y} ${bx + px},${by + py} ${bx - px},${by - py}`;
}

const L = (w = 6) => ({ fill: 'none', stroke: 'currentColor', strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const });
const F = { fill: 'currentColor' };
const FONDO = 'var(--tablero-fondo, #111)';

const texto = (t: string, tam: number, x = 50, y = 50) => (
  <text x={x} y={y + tam * 0.36} fontSize={tam} fontWeight="900" textAnchor="middle" fill="currentColor">
    {t}
  </text>
);

const surtidor = (
  <g>
    <path fillRule="evenodd" d="M18 18 Q18 10 26 10 L54 10 Q62 10 62 18 L62 90 L18 90 Z M27 20 L27 42 L53 42 L53 20 Z" {...F} />
    <path d="M62 50 L70 50 Q75 50 75 56 L75 74 Q75 82 81.5 82 Q88 82 88 74 L88 36 L76 22" {...L(6)} />
    <path d="M12 91 L68 91" {...L(6)} />
  </g>
);

const llaveInglesa = (
  <path {...F} d="M88 24 L72 40 L60 28 L76 12 Q60 5 48 17 Q39 26 44 41 L12 73 Q5 81 12 88 Q19 95 27 88 L59 56 Q74 61 83 52 Q95 40 88 24 Z" />
);

const autoLado = (
  <g>
    <path d="M8 66 L8 54 Q9 47 18 46 L28 44 L38 30 Q40 27 45 27 L64 27 Q69 27 72 30 L82 44 Q92 46 92 54 L92 66 L83 66 M65 66 L36 66 M18 66 L8 66" {...L(6)} />
    <circle cx="27" cy="67" r="8" {...L(6)} />
    <circle cx="74" cy="67" r="8" {...L(6)} />
  </g>
);

export const GLIFOS: Record<string, ReactElement> = {
  bici: (
    <g>
      <circle cx="22" cy="64" r="17" {...L(5)} />
      <circle cx="78" cy="64" r="17" {...L(5)} />
      <path d="M22 64 L38 36 L68 36 L50 64 L22 64 M50 64 L34 30 M28 30 L41 30 M78 64 L64 24 L76 24" {...L(5)} />
    </g>
  ),
  peaton: (
    <g>
      <circle cx="54" cy="12" r="9" {...F} />
      <path d="M52 30 L48 56" {...L(17)} />
      <path d="M50 58 L60 74 L66 93 M46 58 L40 76 L26 92" {...L(10)} />
      <path d="M46 28 L32 42 L27 56 M58 30 L66 46 L78 52" {...L(8)} />
    </g>
  ),
  'peaton-quieto': (
    <g>
      <circle cx="50" cy="12" r="9" {...F} />
      <path d="M50 32 L50 54" {...L(20)} />
      <path d="M44 58 L44 94 M56 58 L56 94" {...L(10)} />
      <path d="M35 30 L31 58 M65 30 L69 58" {...L(8)} />
    </g>
  ),
  bocina: (
    <g>
      <path d="M10 40 L30 40 L70 18 L70 82 L30 60 L10 60 Z" {...F} />
      <path d="M78 38 Q86 50 78 62" {...L(6)} />
    </g>
  ),
  combustible: surtidor,
  't-combustible': surtidor,
  't-mantencion': llaveInglesa,
  't-temperatura': (
    <g>
      <path d="M50 10 L50 56" {...L(9)} />
      <circle cx="50" cy="62" r="10" {...F} />
      <path d="M54 14 L72 14 M54 27 L68 27 M54 40 L72 40" {...L(6)} />
      <path d="M6 64 Q14 56 22 64 Q27 69 33 66 M67 66 Q73 69 78 64 Q86 56 94 64 M6 86 Q17 76 28 86 Q39 96 50 86 Q61 76 72 86 Q83 96 94 86" {...L(6)} />
    </g>
  ),
  't-freno-mano': (
    <g>
      <circle cx="50" cy="50" r="29" {...L(6)} />
      <path d="M17 18 Q-5 50 17 82 M83 18 Q105 50 83 82" {...L(6)} />
      {texto('P', 42)}
    </g>
  ),
  't-cinturon': (
    <g>
      <circle cx="50" cy="16" r="12" {...F} />
      <path d="M28 54 Q28 34 50 34 Q72 34 72 54 L72 76 L80 92 L20 92 L28 76 Z" {...F} />
      <path d="M68 36 L30 84" stroke={FONDO} strokeWidth="13" />
      <path d="M74 28 L26 90" {...L(6)} />
    </g>
  ),
  't-puerta': (
    <g>
      <path d="M34 20 Q35 8 50 8 Q65 8 66 20 L68 80 Q67 92 50 92 Q33 92 32 80 Z" {...L(6)} />
      <path d="M38 36 Q50 28 62 36 M39 74 Q50 80 61 74" {...L(5)} />
      <path d="M32 42 L10 62 M68 42 L90 62" {...L(7)} />
    </g>
  ),
  't-capo': (
    <g>
      <path d="M30 70 L58 70 M80 70 L92 70 L92 56 Q90 48 78 47 L68 32 L46 32 L36 48 L10 54 L8 70" {...L(6)} />
      <path d="M36 48 L14 20" {...L(6)} />
      <circle cx="19" cy="71" r="9" {...L(6)} />
      <circle cx="69" cy="71" r="9" {...L(6)} />
    </g>
  ),
  't-volante': (
    <g>
      <circle cx="40" cy="50" r="33" {...L(7)} />
      <circle cx="40" cy="52" r="8" {...F} />
      <path d="M8 46 Q40 36 72 46 M40 56 L40 82" {...L(7)} />
      {texto('!', 54, 90)}
    </g>
  ),
  't-motor': (
    <path d="M24 38 L38 38 L38 24 M26 22 L62 22 M50 24 L50 38 L62 38 L72 48 L80 48 L80 38 L92 38 L92 76 L80 76 L80 66 L72 66 L62 80 L36 80 L24 68 L24 38 M24 54 L9 54 M9 42 L9 68" {...L(6)} />
  ),
  't-esp': (
    <g>
      <path d="M24 46 L24 34 Q25 28 32 26 L38 13 Q40 10 44 10 L66 10 Q70 10 72 13 L78 26 Q85 28 86 34 L86 46 Z M36 27 L74 27" {...L(6)} />
      <path d="M32 48 L32 55 M78 48 L78 55" {...L(9)} />
      <path d="M34 64 Q46 70 34 78 Q22 86 34 94 M74 64 Q86 70 74 78 Q62 86 74 94" {...L(6)} />
    </g>
  ),
  't-bujias': <path d="M4 70 L20 70 C54 70 52 28 36 28 C20 28 20 70 50 70 C80 70 80 28 64 28 C48 28 46 70 80 70 L96 70" {...L(7)} />,
  't-dpf': (
    <g>
      <path d="M4 50 L16 50 M84 50 L96 50 M28 26 L72 26 Q84 26 84 38 L84 62 Q84 74 72 74 L28 74 Q16 74 16 62 L16 38 Q16 26 28 26 Z" {...L(6)} />
      <g {...F}>
        {[[34, 42], [50, 42], [66, 42], [34, 58], [50, 58], [66, 58]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" />
        ))}
      </g>
    </g>
  ),
  't-agua-diesel': (
    <g>
      <path d="M26 12 L74 12 M32 12 L32 58 L50 70 L68 58 L68 12 M32 30 L68 30" {...L(6)} />
      <path d="M24 72 Q34 86 24 92 Q14 86 24 72 Z M50 78 Q60 92 50 98 Q40 92 50 78 Z M76 72 Q86 86 76 92 Q66 86 76 72 Z" {...F} />
    </g>
  ),
  't-lavaparabrisas': (
    <g>
      <path d="M8 46 Q50 14 92 46 L78 84 Q50 68 22 84 Z" {...L(6)} />
      <path d="M50 92 L50 50 M50 50 Q48 34 34 40 Q26 44 26 56 M50 50 Q52 34 66 40 Q74 44 74 56" {...L(5)} strokeDasharray="9 8" />
    </g>
  ),
  't-neblinero-tras': (
    <g>
      <path d="M42 20 Q8 22 8 50 Q8 78 42 80 Q48 50 42 20 Z" {...L(7)} />
      <path d="M58 30 L94 30 M58 50 L94 50 M58 70 L94 70" {...L(7)} />
      <path d="M76 14 Q66 24 76 34 Q86 44 76 54 Q66 64 76 74 Q84 82 77 88" {...L(6)} />
    </g>
  ),
  't-transmision': (
    <g>
      <circle cx="50" cy="50" r="28" {...L(6)} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <path key={a} d="M50 18 L50 10" {...L(12)} strokeLinecap="butt" transform={`rotate(${a} 50 50)`} />
      ))}
      {texto('!', 42)}
    </g>
  ),
  't-inmovilizador': (
    <g>
      <g transform="translate(4 -14) scale(0.92)">{autoLado}</g>
      <circle cx="26" cy="80" r="11" {...L(6)} />
      <path d="M37 80 L80 80 M68 80 L68 91 M80 80 L80 91" {...L(6)} />
    </g>
  ),
  't-tortuga': (
    <g>
      <path d="M14 62 Q16 28 46 28 Q74 28 78 62 Z M34 32 L40 60 M58 32 L54 60 M20 46 L72 46" {...L(6)} />
      <path d="M78 56 Q80 40 90 42 Q97 46 94 54 Q88 62 78 62" {...F} />
      <path d="M26 66 L24 76 M64 66 L66 76" {...L(10)} />
    </g>
  ),
  't-intermitentes': (
    <g {...F}>
      <polygon points="4,50 34,22 34,38 46,38 46,62 34,62 34,78" />
      <polygon points="96,50 66,22 66,38 54,38 54,62 66,62 66,78" />
    </g>
  ),
  't-crucero': (
    <g>
      <path d="M20 82 A40 40 0 1 1 80 82" {...L(7)} />
      <path d="M50 56 L66 36 M50 22 L50 28 M22 50 L28 50 M78 50 L72 50 M30 30 L34 34" {...L(6)} />
      <circle cx="50" cy="56" r="7" {...F} />
    </g>
  ),
  't-eco': texto('ECO', 46),
  't-ready': texto('READY', 30),
  't-enchufe': (
    <g>
      <path d="M26 36 L74 36 L74 52 Q74 72 50 72 Q26 72 26 52 Z" {...F} />
      <path d="M38 34 L38 14 M62 34 L62 14 M50 72 L50 92" {...L(8)} />
    </g>
  )
};
