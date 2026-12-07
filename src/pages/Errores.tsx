import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useEstado, descartarError } from '../lib/store';
import { erroresActivos, erroresParaHoy } from '../lib/metricas';
import { ACIERTOS_PARA_DOMINAR, errorPendienteHoy } from '../lib/srs';
import { preguntaPorId } from '../data/preguntas';
import { categoriaPorId, senalPorId } from '../data/senales';
import { CAPITULOS, capituloPorId } from '../data/capitulos';
import type { ErrorItem } from '../lib/tipos';
import { fmtFecha } from '../lib/util';
import { SignArt } from '../components/senal/SignArt';
import { TarjetaPregunta } from '../components/TarjetaPregunta';
import { Revelar } from '../components/Revelar';
import { IcCheck, IcError, IcFlecha } from '../components/Iconos';

type Filtro = 'todos' | 'pregunta' | 'senal' | 'hoy';
type Orden = 'veces' | 'reciente';

export default function Errores() {
  const { datos } = useEstado();
  const activos = useMemo(() => erroresActivos(datos), [datos]);
  const paraHoy = useMemo(() => erroresParaHoy(datos), [datos]);
  const dominados = Object.values(datos.errores).filter((e) => e.dominada).length;
  const [filtro, setFiltro] = useState<Filtro>('todos');
  const [tema, setTema] = useState<string | null>(null);
  const [orden, setOrden] = useState<Orden>('veces');
  const [abierto, setAbierto] = useState<string | null>(null);

  const debiles = useMemo(() => {
    const m = new Map<string, number>();
    for (const e of activos) {
      const k = e.tipo === 'pregunta' ? (preguntaPorId(e.item_id)?.cap ?? 'otro') : `senal:${senalPorId(e.item_id)?.cat ?? 'otro'}`;
      m.set(k, (m.get(k) ?? 0) + e.veces_fallada);
    }
    return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  }, [activos]);

  const lista = activos
    .filter((e) => (filtro === 'todos' ? true : filtro === 'hoy' ? errorPendienteHoy(e) : e.tipo === filtro))
    .filter((e) => {
      if (!tema) return true;
      if (tema.startsWith('senal:')) return e.tipo === 'senal' && senalPorId(e.item_id)?.cat === tema.slice(6);
      return e.tipo === 'pregunta' && preguntaPorId(e.item_id)?.cap === tema;
    })
    .sort((a, b) => (orden === 'veces' ? b.veces_fallada - a.veces_fallada : b.ultima_falla.localeCompare(a.ultima_falla)));

  const nombreTema = (k: string) =>
    k.startsWith('senal:') ? `Señales ${categoriaPorId(k.slice(6))?.nombre.toLowerCase() ?? ''}` : (capituloPorId(k)?.titulo.split(/[:,]/)[0] ?? k);

  return (
    <div className="pagina">
      <header className="encabezado">
        <span className="antetitulo">Tu lista de fallos</span>
        <h1>Mis errores</h1>
        <p>
          Todo lo que respondiste mal, en preguntas y señales. Cada error vuelve a aparecer en días espaciados y sale de la lista cuando
          lo aciertas {ACIERTOS_PARA_DOMINAR} veces seguidas en días distintos.
        </p>
      </header>

      <section className="errores-resumen">
        <Revelar className="tarjeta errores-cta">
          <div>
            <span className="errores-cta-num num">{paraHoy.length}</span>
            <span className="errores-cta-texto">{paraHoy.length === 1 ? 'error toca repasar hoy' : 'errores tocan repasar hoy'}</span>
          </div>
          <Link to="/errores/repaso" className={`btn btn-primario${paraHoy.length ? '' : ' deshabilitado'}`} aria-disabled={!paraHoy.length}>
            Repasar ahora <IcFlecha />
          </Link>
        </Revelar>
        <Revelar retraso={0.05} className="tarjeta errores-stat">
          <span className="num">{activos.length}</span>
          <span className="atenuado">pendientes en total</span>
        </Revelar>
        <Revelar retraso={0.1} className="tarjeta errores-stat">
          <span className="num" style={{ color: 'var(--ok-tinta)' }}>{dominados}</span>
          <span className="atenuado">ya superados</span>
        </Revelar>
      </section>

      {debiles.length > 0 && (
        <section className="tarjeta" aria-labelledby="t-debiles">
          <h2 id="t-debiles" className="tarjeta-titulo">Temas débiles</h2>
          <p className="tarjeta-sub" style={{ marginBottom: 14 }}>Donde más te equivocas. Toca uno para filtrar la lista.</p>
          <div className="debiles">
            {debiles.map(([k, n]) => (
              <button
                key={k}
                type="button"
                className={`debil${tema === k ? ' activo' : ''}`}
                onClick={() => setTema(tema === k ? null : k)}
                aria-pressed={tema === k}
              >
                <span>{nombreTema(k)}</span>
                <span className="debil-barra">
                  <span style={{ width: `${(n / debiles[0][1]) * 100}%` }} />
                </span>
                <span className="num atenuado">{n} fallos</span>
              </button>
            ))}
          </div>
          {debiles[0] && !debiles[0][0].startsWith('senal:') && (
            <Link to={`/preguntas/practica?cap=${debiles[0][0]}`} className="enlace" style={{ marginTop: 12 }}>
              Practicar {nombreTema(debiles[0][0]).toLowerCase()} <IcFlecha style={{ width: 16 }} />
            </Link>
          )}
        </section>
      )}

      <section className="grid" aria-labelledby="t-lista">
        <div className="seccion-titulo">
          <h2 id="t-lista">Lista de errores</h2>
          <label className="orden">
            <span className="sr-only">Ordenar por</span>
            <select value={orden} onChange={(e) => setOrden(e.target.value as Orden)} className="select-chico">
              <option value="veces">Más fallados</option>
              <option value="reciente">Más recientes</option>
            </select>
          </label>
        </div>
        <div className="chips" role="group" aria-label="Filtrar errores">
          {(
            [
              ['todos', 'Todos', activos.length],
              ['hoy', 'Para hoy', paraHoy.length],
              ['pregunta', 'Preguntas', activos.filter((e) => e.tipo === 'pregunta').length],
              ['senal', 'Señales', activos.filter((e) => e.tipo === 'senal').length]
            ] as const
          ).map(([v, t, n]) => (
            <button key={v} type="button" className="chip" aria-pressed={filtro === v} onClick={() => setFiltro(v)}>
              {t} <span className="n">{n}</span>
            </button>
          ))}
          {tema && (
            <button type="button" className="chip activo" onClick={() => setTema(null)}>
              {nombreTema(tema)} ✕
            </button>
          )}
        </div>

        {lista.length === 0 ? (
          <div className="vacio tarjeta">
            <IcCheck style={{ width: 36, color: 'var(--ok)' }} />
            <h3>{activos.length ? 'Nada con este filtro' : 'No tienes errores pendientes'}</h3>
            <p>
              {activos.length
                ? 'Prueba otro filtro.'
                : 'Cuando falles una pregunta o una señal aparecerá aquí para repasarla. Empieza practicando un tema.'}
            </p>
            {!activos.length && (
              <Link to="/preguntas" className="btn btn-primario">
                Ir a preguntas
              </Link>
            )}
          </div>
        ) : (
          <motion.ul layout className="lista-errores">
            <AnimatePresence initial={false}>
              {lista.map((e) => (
                <ItemError
                  key={`${e.tipo}:${e.item_id}`}
                  e={e}
                  abierto={abierto === `${e.tipo}:${e.item_id}`}
                  alternar={() => setAbierto(abierto === `${e.tipo}:${e.item_id}` ? null : `${e.tipo}:${e.item_id}`)}
                />
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </section>

      <p className="atenuado" style={{ fontSize: '0.85rem' }}>
        Temas: {CAPITULOS.length} · Los errores también se sincronizan entre tu celular y tu PC.
      </p>
    </div>
  );
}

function ItemError({ e, abierto, alternar }: { e: ErrorItem; abierto: boolean; alternar: () => void }) {
  const q = e.tipo === 'pregunta' ? preguntaPorId(e.item_id) : undefined;
  const s = e.tipo === 'senal' ? senalPorId(e.item_id) : q?.senal ? senalPorId(q.senal) : undefined;
  const hoy = errorPendienteHoy(e);
  if (!q && !s) return null;
  return (
    <motion.li layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -30 }} className="item-error tarjeta">
      <button type="button" className="item-error-cabeza" onClick={alternar} aria-expanded={abierto}>
        {s ? <SignArt arte={s.arte} size={46} /> : <span className="error-mini-q" aria-hidden="true">?</span>}
        <span className="item-error-texto">
          <strong>{q ? q.texto : s!.nombre}</strong>
          <span className="atenuado">
            {e.tipo === 'pregunta' ? capituloPorId(q!.cap)?.titulo.split(/[:,]/)[0] : categoriaPorId(s!.cat)?.nombre} · último fallo{' '}
            {fmtFecha(e.ultima_falla)}
            {hoy ? ' · toca hoy' : ` · próximo repaso ${fmtFecha(e.proximo_repaso)}`}
          </span>
        </span>
        <span className="item-error-lado">
          <span className="etiqueta etiqueta-mal">
            <IcError /> ×{e.veces_fallada}
          </span>
          <span className="error-mini-progreso" aria-label={`${e.aciertos_seguidos} de ${ACIERTOS_PARA_DOMINAR} aciertos seguidos`}>
            {Array.from({ length: ACIERTOS_PARA_DOMINAR }, (_, i) => (
              <span key={i} className={i < e.aciertos_seguidos ? 'lleno' : ''} />
            ))}
          </span>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {abierto && (
          <motion.div
            className="item-error-detalle"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="item-error-interior">
              {q ? (
                <TarjetaPregunta pregunta={q} orden={q.opciones.map((_, i) => i)} modo="revision" elegidasIniciales={[]} tituloRevision="Respuesta correcta" />
              ) : (
                <div className="ficha-mini">
                  <p>{s!.significado}</p>
                  <p>
                    <strong>Qué hacer:</strong> {s!.accion}
                  </p>
                </div>
              )}
              <div className="fila-botones">
                <button type="button" className="btn btn-fantasma btn-chico" onClick={() => descartarError(e.tipo, e.item_id)}>
                  <IcCheck /> Ya la domino
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}
