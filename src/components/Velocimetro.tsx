import { useEffect, useState } from 'react';
import { animate, useReducedMotion } from 'motion/react';

/** Indicador de preparación (0–100) con forma de velocímetro. */
export function Velocimetro({ valor, etiqueta = 'Preparación' }: { valor: number; etiqueta?: string }) {
  const reducir = useReducedMotion();
  const [v, setV] = useState(reducir ? valor : 0);
  useEffect(() => {
    if (reducir) {
      setV(valor);
      return;
    }
    const c = animate(0, valor, { duration: 1.6, ease: [0.25, 1, 0.3, 1], delay: 0.2, onUpdate: setV });
    return () => c.stop();
  }, [valor, reducir]);

  const R = 80;
  const C = Math.PI * R; // semicircunferencia
  const ang = -90 + (v / 100) * 180;
  const ticks = Array.from({ length: 11 }, (_, i) => i * 10);

  return (
    <figure className="velocimetro" aria-label={`${etiqueta}: ${Math.round(valor)} de 100`}>
      <svg viewBox="0 0 200 124" role="img" aria-hidden="true">
        <path d="M 20 108 A 80 80 0 0 1 180 108" fill="none" stroke="var(--superficie-3)" strokeWidth="14" strokeLinecap="round" />
        {v > 0.5 && (
          <path
            d="M 20 108 A 80 80 0 0 1 180 108"
            fill="none"
            stroke="var(--dato)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={`${(v / 100) * C} ${C}`}
          />
        )}
        {ticks.map((t) => {
          const a = ((-180 + t * 1.8) * Math.PI) / 180;
          const largo = t % 50 === 0 ? 10 : 5;
          return (
            <line
              key={t}
              x1={100 + Math.cos(a) * 62}
              y1={108 + Math.sin(a) * 62}
              x2={100 + Math.cos(a) * (62 - largo)}
              y2={108 + Math.sin(a) * (62 - largo)}
              stroke="var(--tinta-3)"
              strokeWidth={t % 50 === 0 ? 2 : 1}
            />
          );
        })}
        <g transform={`rotate(${ang} 100 108)`}>
          <path d="M 97 108 L 100 46 L 103 108 Z" fill="var(--senal)" />
        </g>
        <circle cx="100" cy="108" r="9" fill="var(--superficie)" stroke="var(--senal)" strokeWidth="3" />
      </svg>
      <figcaption>
        <span className="velocimetro-valor">{Math.round(v)}</span>
        <span className="velocimetro-etiqueta">{etiqueta}</span>
      </figcaption>
    </figure>
  );
}
