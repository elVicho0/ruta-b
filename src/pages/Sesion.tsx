/**
 * Sesión de práctica genérica: preguntas por tema, mezcla, dobles, repaso de errores y quiz de señales.
 * Cada respuesta se guarda al instante (local + Supabase).
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { PREGUNTAS, PREGUNTAS_CALCULO, preguntaPorId, type Pregunta } from '../data/preguntas';
import { SENALES, senalPorId, categoriaPorId, type Senal } from '../data/senales';
import { capituloPorId } from '../data/capitulos';
import { leerEstado, registrarRespuesta, useEstado } from '../lib/store';
import { ordenAleatorio } from '../lib/examen';
import { erroresParaHoy } from '../lib/metricas';
import { NIVEL_DOMINADA } from '../lib/srs';
import { claveError } from '../lib/tipos';
import { barajar } from '../lib/util';
import { TarjetaPregunta } from '../components/TarjetaPregunta';
import { SenalQuiz } from '../components/SenalQuiz';
import { SignArt } from '../components/senal/SignArt';
import { IcAtras, IcCheck, IcFlecha, IcX } from '../components/Iconos';

type Item = { tipo: 'pregunta'; q: Pregunta; orden: number[] } | { tipo: 'senal'; s: Senal; inverso: boolean };

const TAM = 10;

function armarCola(ruta: string, params: URLSearchParams): { items: Item[]; titulo: string; origen: 'practica' | 'repaso' | 'senales'; volver: string } {
  const { datos } = leerEstado();
  const preg = (q: Pregunta): Item => ({ tipo: 'pregunta', q, orden: ordenAleatorio(q) });
  const sen = (s: Senal, inverso = Math.random() < 0.3): Item => ({ tipo: 'senal', s, inverso });

  /** Prioriza lo nunca respondido y lo fallado, luego al azar. */
  const priorizar = (qs: Pregunta[]) => {
    const resp = new Set(datos.respuestas.filter((r) => r.tipo === 'pregunta').map((r) => r.item_id));
    const fallos = new Set(Object.values(datos.errores).filter((e) => !e.dominada && e.tipo === 'pregunta').map((e) => e.item_id));
    const nuevas = barajar(qs.filter((q) => !resp.has(q.id)));
    const falladas = barajar(qs.filter((q) => fallos.has(q.id) && resp.has(q.id)));
    const resto = barajar(qs.filter((q) => resp.has(q.id) && !fallos.has(q.id)));
    return [...falladas.slice(0, 3), ...nuevas, ...falladas.slice(3), ...resto];
  };

  if (ruta.startsWith('/errores')) {
    const pend = erroresParaHoy(datos).slice(0, 20);
    const items = barajar(
      pend
        .map((e): Item | null => {
          if (e.tipo === 'pregunta') {
            const q = preguntaPorId(e.item_id);
            return q ? preg(q) : null;
          }
          const s = senalPorId(e.item_id);
          return s ? sen(s) : null;
        })
        .filter((x): x is Item => x !== null)
    );
    return { items, titulo: 'Repaso de errores', origen: 'repaso', volver: '/errores' };
  }

  if (ruta.startsWith('/senales')) {
    const cat = params.get('cat');
    const modo = params.get('modo');
    let pozo = cat ? SENALES.filter((s) => s.cat === cat) : SENALES;
    if (modo === 'repaso') {
      const ahora = Date.now();
      pozo = pozo.filter((s) => {
        const p = datos.senales[s.id];
        return !p || p.nivel < NIVEL_DOMINADA || new Date(p.proximo_repaso).getTime() <= ahora;
      });
    }
    const ordenadas = [...barajar(pozo.filter((s) => !datos.senales[s.id])), ...barajar(pozo.filter((s) => datos.senales[s.id])).sort(
      (a, b) => (datos.senales[a.id]?.nivel ?? 0) - (datos.senales[b.id]?.nivel ?? 0)
    )];
    const nombre = cat ? categoriaPorId(cat)?.nombre : 'Todas las señales';
    return {
      items: barajar(ordenadas.slice(0, TAM)).map((s) => sen(s, modo === 'inverso' ? true : modo === 'quiz' ? false : undefined)),
      titulo: `Quiz de señales · ${nombre}`,
      origen: 'senales',
      volver: cat ? `/senales/${cat}` : '/senales'
    };
  }

  const cap = params.get('cap');
  const modo = params.get('modo');
  if (cap) {
    const c = capituloPorId(cap);
    return {
      items: priorizar(PREGUNTAS.filter((q) => q.cap === cap)).slice(0, TAM).map(preg),
      titulo: c ? c.titulo : 'Práctica',
      origen: 'practica',
      volver: '/preguntas'
    };
  }
  if (modo === 'dobles') {
    return { items: priorizar(PREGUNTAS.filter((q) => q.doble)).slice(0, TAM).map(preg), titulo: 'Temas de pregunta doble', origen: 'practica', volver: '/preguntas' };
  }
  if (modo === 'calculo') {
    return { items: priorizar(PREGUNTAS_CALCULO).slice(0, TAM).map(preg), titulo: 'Test de cálculo', origen: 'practica', volver: '/calculo' };
  }
  if (modo === 'calculo-errores') {
    const malas = PREGUNTAS_CALCULO.filter((q) => {
      const e = datos.errores[claveError('pregunta', q.id)];
      return e && !e.dominada;
    });
    return { items: barajar(malas).slice(0, 20).map(preg), titulo: 'Errores de cálculo', origen: 'repaso', volver: '/calculo' };
  }
  if (modo === 'senales') {
    return { items: priorizar(PREGUNTAS.filter((q) => q.senal)).slice(0, TAM).map(preg), titulo: 'Preguntas con señales', origen: 'practica', volver: '/preguntas' };
  }
  return { items: priorizar(PREGUNTAS).slice(0, TAM).map(preg), titulo: 'Práctica mezclada', origen: 'practica', volver: '/preguntas' };
}

function RespuestaCorrecta({ item }: { item: Item }) {
  const textos = item.tipo === 'pregunta' ? item.q.correctas.map((c) => item.q.opciones[c]) : [item.s.significado];
  return (
    <span className="fin-correcta">
      <span className="sr-only">Respuesta correcta: </span>
      {textos.map((t) => (
        <span key={t}>
          <IcCheck /> {t}
        </span>
      ))}
    </span>
  );
}

/** Cada dirección es una sesión nueva: sin la clave, quedaría pegado el resultado de la anterior. */
export default function Sesion() {
  const { pathname, search } = useLocation();
  return <SesionActiva key={pathname + search} />;
}

function SesionActiva() {
  const { pathname, search } = useLocation();
  const [params] = useSearchParams();
  const [semilla, setSemilla] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const sesion = useMemo(() => armarCola(pathname, params), [pathname, search, semilla]);
  const [i, setI] = useState(0);
  const [resultados, setResultados] = useState<{ item: Item; correcta: boolean }[]>([]);
  const [respondida, setRespondida] = useState(false);
  const inicio = useRef(Date.now());
  useEstado(); // re-render con cambios de sync

  // Tras responder, el foco pasa a "Siguiente" para avanzar con Enter.
  const botonSiguiente = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (respondida) botonSiguiente.current?.focus({ preventScroll: true });
  }, [respondida]);

  const total = sesion.items.length;
  const item = sesion.items[i];
  const terminado = i >= total;

  const responder = (correcta: boolean, dada: string) => {
    if (!item) return;
    registrarRespuesta({
      tipo: item.tipo,
      item_id: item.tipo === 'pregunta' ? item.q.id : item.s.id,
      capitulo: item.tipo === 'pregunta' ? item.q.cap : item.s.cat,
      respuesta_dada: dada,
      correcta,
      origen: sesion.origen,
      tiempo_ms: Date.now() - inicio.current
    });
    setResultados((r) => [...r, { item, correcta }]);
    setRespondida(true);
  };

  const siguiente = () => {
    setRespondida(false);
    inicio.current = Date.now();
    setI((x) => x + 1);
  };

  const reiniciar = () => {
    inicio.current = Date.now();
    setI(0);
    setResultados([]);
    setRespondida(false);
    setSemilla((s) => s + 1);
  };

  if (total === 0) {
    return (
      <div className="pagina sesion">
        <div className="vacio tarjeta">
          <IcCheck style={{ width: 40, color: 'var(--ok)' }} />
          <h3>{pathname.startsWith('/errores') ? 'No tienes errores para repasar hoy' : 'No hay nada pendiente aquí'}</h3>
          <p>
            {pathname.startsWith('/errores')
              ? 'Los errores vuelven cuando les toca repaso. Sigue practicando temas nuevos.'
              : 'Ya dominas todo lo de este grupo. Prueba otro tema.'}
          </p>
          <Link to={sesion.volver} className="btn btn-primario">
            Volver
          </Link>
        </div>
      </div>
    );
  }

  const aciertos = resultados.filter((r) => r.correcta).length;

  return (
    <div className="pagina sesion">
      <header className="sesion-cabeza">
        <Link to={sesion.volver} className="btn btn-fantasma btn-icono" aria-label="Salir de la sesión">
          <IcAtras />
        </Link>
        <div className="sesion-progreso">
          <div className="sesion-titulo">
            <h1 style={{ fontSize: 'inherit', fontWeight: 800, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{sesion.titulo}</h1>
            <span className="num atenuado">
              {Math.min(i + 1, total)}/{total}
            </span>
          </div>
          <div className="pista-progreso" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={resultados.length} aria-label="Avance de la sesión">
            {sesion.items.map((_, k) => (
              <span key={k} className={k < resultados.length ? (resultados[k].correcta ? 'ok' : 'mal') : k === i ? 'actual' : ''} />
            ))}
          </div>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {!terminado && item ? (
          <motion.div
            key={`${semilla}-${i}`}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className="tarjeta sesion-tarjeta"
          >
            {item.tipo === 'pregunta' ? (
              <TarjetaPregunta
                pregunta={item.q}
                orden={item.orden}
                modo="practica"
                onResponder={(el, ok) => responder(ok, el.join(','))}
              />
            ) : (
              <SenalQuiz senal={item.s} inverso={item.inverso} onResponder={(ok, el) => responder(ok, el)} />
            )}
          </motion.div>
        ) : (
          <motion.section
            key="fin"
            className="tarjeta sesion-fin"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          >
            <span className="antetitulo">Sesión terminada</span>
            <div className="sesion-fin-puntaje">
              <span className="num">{aciertos}</span>
              <span className="atenuado">/{total}</span>
            </div>
            <p>
              {aciertos === total
                ? 'Perfecto. Todo correcto.'
                : aciertos / total >= 0.8
                  ? 'Muy bien. Lo que fallaste ya quedó en tu lista de errores.'
                  : 'Lo que fallaste quedó en tu lista de errores para repasarlo en los próximos días.'}
            </p>
            {resultados.some((r) => !r.correcta) && (
              <ul className="fin-fallos">
                {resultados
                  .filter((r) => !r.correcta)
                  .map((r, k) => (
                    <li key={k}>
                      {r.item.tipo === 'pregunta' ? (
                        <IcX style={{ width: 16, color: 'var(--mal)' }} />
                      ) : (
                        <SignArt arte={r.item.s.arte} size={40} />
                      )}
                      <span>
                        {r.item.tipo === 'pregunta' ? r.item.q.texto : r.item.s.nombre}
                        <RespuestaCorrecta item={r.item} />
                      </span>
                    </li>
                  ))}
              </ul>
            )}
            <div className="fila-botones" style={{ justifyContent: 'center' }}>
              <button type="button" className="btn btn-primario" onClick={reiniciar}>
                Otra ronda
              </button>
              <Link to={sesion.volver} className="btn btn-fantasma">
                Volver
              </Link>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {!terminado && (
        <div className="sesion-pie">
          <button
            type="button"
            className="btn btn-primario btn-bloque"
            onClick={siguiente}
            disabled={!respondida}
            ref={botonSiguiente}
          >
            {i + 1 === total ? 'Ver resultado' : 'Siguiente'} <IcFlecha />
          </button>
          {!respondida && <p className="atenuado centro sesion-atajo">Atajo: teclas 1–4 para responder, Enter para seguir</p>}
        </div>
      )}
    </div>
  );
}
