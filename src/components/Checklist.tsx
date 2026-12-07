import { motion } from 'motion/react';
import type { Bloque } from '../data/practico';
import { marcarChecklist, useEstado } from '../lib/store';
import { IcCheck } from './Iconos';

export function Checklist({ bloque }: { bloque: Bloque }) {
  const { datos } = useEstado();
  const hechos = bloque.items.filter((i) => datos.checklist[i.id]?.completado).length;
  const pct = bloque.items.length ? hechos / bloque.items.length : 0;
  return (
    <section className="tarjeta checklist" aria-labelledby={`t-${bloque.id}`}>
      <div className="tarjeta-cabeza">
        <div>
          <h2 id={`t-${bloque.id}`} className="tarjeta-titulo">
            {bloque.titulo}
          </h2>
          <p className="tarjeta-sub">{bloque.bajada}</p>
        </div>
        <div className="checklist-anillo" aria-label={`${hechos} de ${bloque.items.length} completados`}>
          <svg viewBox="0 0 44 44" aria-hidden="true">
            <circle cx="22" cy="22" r="18" fill="none" stroke="var(--superficie-3)" strokeWidth="5" />
            <motion.circle
              cx="22"
              cy="22"
              r="18"
              fill="none"
              stroke={pct === 1 ? 'var(--ok)' : 'var(--dato)'}
              strokeWidth="5"
              strokeLinecap="round"
              transform="rotate(-90 22 22)"
              initial={false}
              animate={{ pathLength: pct }}
              transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            />
          </svg>
          <span className="num">
            {hechos}/{bloque.items.length}
          </span>
        </div>
      </div>
      <ul className="checklist-lista">
        {bloque.items.map((it) => {
          const ok = Boolean(datos.checklist[it.id]?.completado);
          return (
            <li key={it.id}>
              <button type="button" role="checkbox" aria-checked={ok} className={`check-item${ok ? ' hecho' : ''}`} onClick={() => marcarChecklist(it.id, !ok)}>
                <motion.span className="check-caja" animate={ok ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={{ duration: 0.3 }}>
                  {ok && <IcCheck />}
                </motion.span>
                <span className="check-texto">
                  <span>{it.texto}</span>
                  {it.detalle && <small>{it.detalle}</small>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
