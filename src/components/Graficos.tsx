/**
 * Gráficos del dashboard, hechos a mano en SVG/HTML siguiendo la guía de visualización:
 * un solo tono de datos, marcas finas, grilla discreta, tooltip al pasar/enfocar y vista de tabla equivalente.
 */
import { useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import type { DiaActividad, DominioCapitulo } from '../lib/metricas';
import type { Simulacro } from '../lib/tipos';
import { EXAMEN } from '../lib/examen';
import { diaLocal, fmtFecha } from '../lib/util';
import { IcGrafico, IcTabla } from './Iconos';

/* ---------------- contenedor con alternancia gráfico/tabla ---------------- */

export function MarcoGrafico({
  titulo,
  sub,
  tabla,
  children,
  accion
}: {
  titulo: string;
  sub?: string;
  tabla: ReactNode;
  children: ReactNode;
  accion?: ReactNode;
}) {
  const [verTabla, setVerTabla] = useState(false);
  const id = useId();
  return (
    <section className="tarjeta" aria-labelledby={id}>
      <div className="tarjeta-cabeza">
        <div>
          <h2 id={id} className="tarjeta-titulo">
            {titulo}
          </h2>
          {sub && <p className="tarjeta-sub">{sub}</p>}
        </div>
        <div className="fila-botones" style={{ gap: 6 }}>
          {accion}
          <button
            type="button"
            className="btn btn-fantasma btn-chico"
            onClick={() => setVerTabla((v) => !v)}
            aria-pressed={verTabla}
            title={verTabla ? 'Ver gráfico' : 'Ver como tabla'}
          >
            {verTabla ? <IcGrafico /> : <IcTabla />}
            <span className="sr-only">{verTabla ? 'Ver gráfico' : 'Ver como tabla'}</span>
          </button>
        </div>
      </div>
      {verTabla ? <div className="tabla-scroll">{tabla}</div> : children}
    </section>
  );
}

function Tooltip({ x, y, children, visible }: { x: number; y: number; children: ReactNode; visible: boolean }) {
  return (
    <div className="tooltip" role="status" style={{ left: `${x}%`, top: `${y}%`, opacity: visible ? 1 : 0 }}>
      {children}
    </div>
  );
}

/* ---------------- dominio por capítulo: barras horizontales ---------------- */

const tituloCorto = (t: string) => t.split(/[:,(]/)[0].replace('Normas de circulación y preferencia de paso', 'Normas de circulación').trim();

export function BarrasCapitulos({ datos, onElegir }: { datos: DominioCapitulo[]; onElegir?: (id: string) => void }) {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <ul className="barras-cap" role="list">
      {datos.map((c, i) => {
        const pct = Math.round(c.pct * 100);
        return (
          <li key={c.id}>
            <button
              type="button"
              className={`barra-cap${hover === c.id ? ' activa' : ''}`}
              onMouseEnter={() => setHover(c.id)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(c.id)}
              onBlur={() => setHover(null)}
              onClick={() => onElegir?.(c.id)}
              aria-label={`${c.titulo}: ${pct}% dominado, ${c.dominadas} de ${c.total} preguntas. Practicar este tema.`}
            >
              <span className="barra-cap-num num">{String(c.numero).padStart(2, '0')}</span>
              <span className="barra-cap-nombre">
                {tituloCorto(c.titulo)}
                {c.doble && <span className="etiqueta etiqueta-doble">×2</span>}
              </span>
              <span className="barra-cap-pista">
                <motion.span
                  className="barra-cap-relleno"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: c.pct }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.035, ease: [0.2, 0.8, 0.2, 1] }}
                />
              </span>
              <span className="barra-cap-valor num">{pct}%</span>
              {hover === c.id && (
                <span className="barra-cap-detalle" aria-hidden="true">
                  {c.dominadas}/{c.total} dominadas · {c.respondidas} respondidas
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function TablaCapitulos({ datos }: { datos: DominioCapitulo[] }) {
  return (
    <table className="tabla">
      <thead>
        <tr>
          <th scope="col">Tema</th>
          <th scope="col" className="num">Dominadas</th>
          <th scope="col" className="num">Respondidas</th>
          <th scope="col" className="num">Dominio</th>
        </tr>
      </thead>
      <tbody>
        {datos.map((c) => (
          <tr key={c.id}>
            <th scope="row">
              {c.numero}. {c.titulo}
            </th>
            <td className="num">
              {c.dominadas}/{c.total}
            </td>
            <td className="num">{c.respondidas}</td>
            <td className="num">{Math.round(c.pct * 100)}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ---------------- puntajes de simulacros: línea con umbral ---------------- */

export function LineaSimulacros({ serie }: { serie: Simulacro[] }) {
  const W = 560;
  const H = 220;
  const m = { t: 16, r: 18, b: 30, l: 34 };
  const iw = W - m.l - m.r;
  const ih = H - m.t - m.b;
  const ref = useRef<HTMLDivElement>(null);
  const [foco, setFoco] = useState<number | null>(null);

  const yMin = 15;
  const y = (v: number) => m.t + ih - ((Math.max(v, yMin) - yMin) / (EXAMEN.puntajeMax - yMin)) * ih;
  const n = serie.length;
  const x = (i: number) => m.l + (n <= 1 ? iw / 2 : (i / (n - 1)) * iw);
  const puntos = serie.map((s, i) => ({ x: x(i), y: y(s.puntaje ?? 0), s }));
  const d = puntos.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const area = n > 1 ? `${d} L${puntos[n - 1].x} ${m.t + ih} L${puntos[0].x} ${m.t + ih} Z` : '';
  const ticks = [15, 20, 25, 30, 33, 38];

  const mover = (clientX: number) => {
    const caja = ref.current?.getBoundingClientRect();
    if (!caja || !n) return;
    const rel = ((clientX - caja.left) / caja.width) * W;
    let mejor = 0;
    puntos.forEach((p, i) => {
      if (Math.abs(p.x - rel) < Math.abs(puntos[mejor].x - rel)) mejor = i;
    });
    setFoco(mejor);
  };

  if (!n) {
    return (
      <div className="vacio" style={{ padding: '28px 12px' }}>
        <h3>Aún no hay simulacros</h3>
        <p>Rinde tu primer simulacro para ver tu curva de puntajes contra la línea de aprobación (33).</p>
      </div>
    );
  }

  const p = foco !== null ? puntos[foco] : null;
  return (
    <div
      ref={ref}
      className="grafico"
      onPointerMove={(e) => mover(e.clientX)}
      onPointerLeave={() => setFoco(null)}
      tabIndex={0}
      role="img"
      aria-label={`Puntajes de tus últimos ${n} simulacros. Último: ${serie[n - 1].puntaje} de 38.`}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') setFoco((f) => Math.min(n - 1, (f ?? -1) + 1));
        if (e.key === 'ArrowLeft') setFoco((f) => Math.max(0, (f ?? n) - 1));
      }}
      onBlur={() => setFoco(null)}
    >
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" preserveAspectRatio="none" style={{ height: 'auto', aspectRatio: `${W} / ${H}` }}>
        <defs>
          <linearGradient id="area-sim" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--dato)" stopOpacity="0.28" />
            <stop offset="1" stopColor="var(--dato)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} stroke={t === 33 ? 'none' : 'var(--grilla)'} strokeWidth="1" />
            <text x={m.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="var(--tinta-3)" className="num">
              {t}
            </text>
          </g>
        ))}
        <rect x={m.l} y={y(38)} width={iw} height={y(33) - y(38)} fill="var(--ok)" opacity="0.07" />
        <line x1={m.l} x2={W - m.r} y1={y(33)} y2={y(33)} stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="5 5" />
        <text x={W - m.r} y={y(33) - 6} textAnchor="end" fontSize="11" fontWeight="800" fill="var(--ok-tinta)">
          Aprueba · 33
        </text>
        {area && <path d={area} fill="url(#area-sim)" />}
        <motion.path
          d={d}
          fill="none"
          stroke="var(--dato)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
        />
        {p && <line x1={p.x} x2={p.x} y1={m.t} y2={m.t + ih} stroke="var(--eje)" strokeWidth="1" />}
        {puntos.map((q, i) => (
          <circle
            key={q.s.id}
            cx={q.x}
            cy={q.y}
            r={foco === i ? 6 : i === n - 1 ? 5 : 4}
            fill={q.s.aprobado ? 'var(--dato)' : 'var(--superficie)'}
            stroke={q.s.aprobado ? 'var(--superficie)' : 'var(--dato)'}
            strokeWidth="2"
          />
        ))}
        <line x1={m.l} x2={W - m.r} y1={m.t + ih} y2={m.t + ih} stroke="var(--eje)" strokeWidth="1" />
        <text x={puntos[n - 1].x} y={H - 8} textAnchor="end" fontSize="11" fill="var(--tinta-3)">
          Último
        </text>
        {n > 1 && (
          <text x={puntos[0].x} y={H - 8} textAnchor="start" fontSize="11" fill="var(--tinta-3)">
            {n} intentos atrás
          </text>
        )}
      </svg>
      {p && (
        <Tooltip x={(p.x / W) * 100} y={(p.y / H) * 100} visible>
          <strong className="num">{p.s.puntaje}/38</strong>
          <span>{p.s.aprobado ? '✓ Aprobado' : '✕ Reprobado'}</span>
          <span className="atenuado">{fmtFecha(p.s.iniciado_en, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
        </Tooltip>
      )}
      <p className="leyenda-grafico">
        <span className="ley-punto lleno" /> Aprobado <span className="ley-punto" /> Reprobado
      </p>
    </div>
  );
}

export function TablaSimulacros({ serie }: { serie: Simulacro[] }) {
  if (!serie.length) return <p className="atenuado">Sin simulacros todavía.</p>;
  return (
    <table className="tabla">
      <thead>
        <tr>
          <th scope="col">Fecha</th>
          <th scope="col" className="num">Puntaje</th>
          <th scope="col">Resultado</th>
        </tr>
      </thead>
      <tbody>
        {[...serie].reverse().map((s) => (
          <tr key={s.id}>
            <th scope="row">{fmtFecha(s.iniciado_en, { day: 'numeric', month: 'short', year: 'numeric' })}</th>
            <td className="num">{s.puntaje}/38</td>
            <td>{s.aprobado ? '✓ Aprobado' : '✕ Reprobado'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ---------------- constancia: calendario de calor ---------------- */

const NIVELES = [0, 1, 10, 25, 50];
const nivel = (n: number) => (n >= 50 ? 4 : n >= 25 ? 3 : n >= 10 ? 2 : n >= 1 ? 1 : 0);
const DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

export function Calendario({ dias }: { dias: DiaActividad[] }) {
  const [foco, setFoco] = useState<number | null>(null);
  const semanas = useMemo(() => {
    const s: DiaActividad[][] = [];
    for (let i = 0; i < dias.length; i += 7) s.push(dias.slice(i, i + 7));
    return s;
  }, [dias]);
  const hoy = diaLocal(new Date());
  const f = foco !== null ? dias[foco] : null;
  return (
    <div className="calendario">
      <div className="cal-rejilla" role="grid" aria-label="Respuestas por día en las últimas semanas">
        <div className="cal-dias" aria-hidden="true">
          {DIAS.map((d, i) => (
            <span key={d} style={{ visibility: i % 2 ? 'hidden' : 'visible' }}>
              {d}
            </span>
          ))}
        </div>
        {semanas.map((sem, si) => (
          <div className="cal-semana" role="row" key={si}>
            {sem.map((d, di) => {
              const idx = si * 7 + di;
              const futuro = d.dia > hoy;
              return (
                <button
                  type="button"
                  role="gridcell"
                  key={d.dia}
                  className={`cal-celda n${nivel(d.respuestas)}${futuro ? ' futuro' : ''}`}
                  onMouseEnter={() => setFoco(idx)}
                  onMouseLeave={() => setFoco(null)}
                  onFocus={() => setFoco(idx)}
                  onBlur={() => setFoco(null)}
                  aria-label={`${fmtFecha(d.dia + 'T12:00:00', { weekday: 'long', day: 'numeric', month: 'long' })}: ${d.respuestas} respuestas`}
                  tabIndex={futuro ? -1 : 0}
                  disabled={futuro}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="cal-pie">
        <span className="cal-info" aria-hidden="true">
          {f ? (
            <>
              <strong>{fmtFecha(f.dia + 'T12:00:00', { weekday: 'short', day: 'numeric', month: 'short' })}</strong> · {f.respuestas} respuestas
              {f.respuestas > 0 && ` · ${Math.round((f.correctas / f.respuestas) * 100)}% correctas`}
            </>
          ) : (
            'Pasa por un día para ver el detalle'
          )}
        </span>
        <span className="cal-escala" aria-label="Escala: menos a más respuestas">
          Menos
          {NIVELES.map((_, i) => (
            <span key={i} className={`cal-celda n${i}`} />
          ))}
          Más
        </span>
      </div>
    </div>
  );
}

export function TablaCalendario({ dias }: { dias: DiaActividad[] }) {
  const conActividad = dias.filter((d) => d.respuestas > 0).reverse();
  if (!conActividad.length) return <p className="atenuado">Todavía no hay días con actividad.</p>;
  return (
    <table className="tabla">
      <thead>
        <tr>
          <th scope="col">Día</th>
          <th scope="col" className="num">Respuestas</th>
          <th scope="col" className="num">Correctas</th>
        </tr>
      </thead>
      <tbody>
        {conActividad.map((d) => (
          <tr key={d.dia}>
            <th scope="row">{fmtFecha(d.dia + 'T12:00:00', { weekday: 'short', day: 'numeric', month: 'short' })}</th>
            <td className="num">{d.respuestas}</td>
            <td className="num">{d.correctas}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
