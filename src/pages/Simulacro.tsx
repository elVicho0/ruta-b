/**
 * Simulacro del examen teórico con el formato real: 35 preguntas, 3 dobles, 38 puntos, aprueba con 33, tiempo límite.
 * El examen en curso se guarda en el dispositivo para no perderlo si recargas la página.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { EXAMEN, esCorrecta, generarExamen, type PreguntaExamen } from '../lib/examen';
import { preguntaPorId } from '../data/preguntas';
import { CAPITULOS, capituloPorId } from '../data/capitulos';
import { registrarRespuestas, useEstado } from '../lib/store';
import { resumenSimulacros, simulacrosTerminados } from '../lib/metricas';
import type { Simulacro as TSimulacro } from '../lib/tipos';
import { fmtDuracion, fmtFecha, uuid } from '../lib/util';
import { TarjetaPregunta } from '../components/TarjetaPregunta';
import { useDialogo } from '../lib/useDialogo';
import { Revelar } from '../components/Revelar';
import { IcAtras, IcBandera, IcCheck, IcCronometro, IcFlecha, IcX } from '../components/Iconos';

const K_CURSO = 'rutab:simulacro-en-curso';

interface EnCurso {
  id: string;
  iniciado: number;
  preguntas: { id: string; vale: 1 | 2; orden: number[] }[];
  respuestas: Record<number, number[]>;
  marcadas: number[];
  actual: number;
}

function cargarEnCurso(): EnCurso | null {
  try {
    const raw = localStorage.getItem(K_CURSO);
    return raw ? (JSON.parse(raw) as EnCurso) : null;
  } catch {
    return null;
  }
}
const guardarEnCurso = (e: EnCurso | null) => {
  try {
    if (e) localStorage.setItem(K_CURSO, JSON.stringify(e));
    else localStorage.removeItem(K_CURSO);
  } catch {
    /* sin almacenamiento */
  }
};

export default function Simulacro() {
  const { id } = useParams();
  const [curso, setCurso] = useState<EnCurso | null>(() => cargarEnCurso());
  const nav = useNavigate();

  if (id) return <Resultado id={id} />;
  if (curso) {
    return (
      <Examen
        curso={curso}
        cambiar={(f) =>
          setCurso((previo) => {
            if (!previo) return previo;
            const nuevo = f(previo);
            guardarEnCurso(nuevo);
            return nuevo;
          })
        }
        descartar={() => {
          setCurso(null);
          guardarEnCurso(null);
        }}
        alTerminar={(simId) => {
          setCurso(null);
          guardarEnCurso(null);
          nav(`/simulacro/${simId}`, { replace: true });
        }}
      />
    );
  }
  return (
    <Inicio
      empezar={() => {
        const ex = generarExamen();
        const nuevo: EnCurso = {
          id: uuid(),
          iniciado: Date.now(),
          preguntas: ex.map((p) => ({ id: p.pregunta.id, vale: p.vale, orden: p.orden })),
          respuestas: {},
          marcadas: [],
          actual: 0
        };
        guardarEnCurso(nuevo);
        setCurso(nuevo);
      }}
    />
  );
}

/* ---------------- portada ---------------- */

function Inicio({ empezar }: { empezar: () => void }) {
  const { datos } = useEstado();
  const r = resumenSimulacros(datos);
  const historial = simulacrosTerminados(datos).slice().reverse();
  return (
    <div className="pagina">
      <header className="encabezado">
        <span className="antetitulo">Examen teórico</span>
        <h1>Simulacro</h1>
        <p>Mismo formato que el examen municipal. Responde todo, revisa las marcadas y termina cuando estés seguro.</p>
      </header>

      <section className="simulacro-portada tarjeta">
        <div className="reglas">
          {[
            { v: '35', t: 'preguntas al azar' },
            { v: '38', t: 'puntos en total' },
            { v: '3', t: 'preguntas valen doble' },
            { v: '33', t: 'puntos para aprobar' },
            { v: `${EXAMEN.minutos}'`, t: 'minutos de tiempo' }
          ].map((x, i) => (
            <motion.div
              key={x.t}
              className="regla"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i, duration: 0.45 }}
            >
              <span className="regla-valor num">{x.v}</span>
              <span className="regla-texto">{x.t}</span>
            </motion.div>
          ))}
        </div>
        <p className="atenuado" style={{ fontSize: '0.88rem' }}>
          Puedes perder como máximo 5 puntos. Una pregunta doble mal respondida te quita 2. El tiempo de 45 minutos es referencial:
          confirma el de tu municipalidad.
        </p>
        <button type="button" className="btn btn-primario simulacro-empezar" onClick={empezar}>
          <IcCronometro /> Comenzar simulacro
        </button>
      </section>

      {historial.length > 0 && (
        <section className="grid" aria-labelledby="t-hist">
          <div className="seccion-titulo">
            <h2 id="t-hist">Historial</h2>
            <span className="atenuado">
              {r.aprobados} de {r.total} aprobados · mejor {r.mejor}/38
            </span>
          </div>
          <ul className="historial">
            {historial.map((s, i) => (
              <Revelar como="li" key={s.id} retraso={Math.min(i, 6) * 0.03}>
                <Link to={`/simulacro/${s.id}`} className="historial-item">
                  <span className={`historial-estado ${s.aprobado ? 'ok' : 'mal'}`}>{s.aprobado ? <IcCheck /> : <IcX />}</span>
                  <span>
                    <strong className="num">{s.puntaje}/38</strong>
                    <span className="atenuado">
                      {fmtFecha(s.iniciado_en, { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}
                      {s.duracion_seg ? ` · ${fmtDuracion(s.duracion_seg)} min` : ''}
                    </span>
                  </span>
                  <span className="barra historial-barra">
                    <span style={{ width: `${((s.puntaje ?? 0) / 38) * 100}%`, background: s.aprobado ? 'var(--ok)' : 'var(--mal)' }} />
                  </span>
                  <IcFlecha style={{ width: 18 }} />
                </Link>
              </Revelar>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

/* ---------------- examen en curso ---------------- */

function Examen({
  curso,
  cambiar,
  descartar,
  alTerminar
}: {
  curso: EnCurso;
  cambiar: (f: (c: EnCurso) => EnCurso) => void;
  descartar: () => void;
  alTerminar: (id: string) => void;
}) {
  const preguntas: PreguntaExamen[] = useMemo(
    () => curso.preguntas.map((p) => ({ pregunta: preguntaPorId(p.id)!, vale: p.vale, orden: p.orden })).filter((p) => p.pregunta),
    [curso.preguntas]
  );
  const [ahora, setAhora] = useState(Date.now());
  const [confirmar, setConfirmar] = useState(false);
  const [mostrarMapa, setMostrarMapa] = useState(false);
  const limite = curso.iniciado + EXAMEN.minutos * 60_000;
  const restante = Math.max(0, Math.round((limite - ahora) / 1000));
  // El tiempo se acabó con la app cerrada: se pregunta qué hacer en vez de corregirlo solo.
  const [vencidoAlAbrir] = useState(() => Date.now() >= limite);
  const terminado = useRef(false);

  const terminar = useCallback(() => {
    if (terminado.current) return;
    terminado.current = true;
    const fin = Math.min(Date.now(), limite);
    const detalle = preguntas.map((p, i) => {
      const el = curso.respuestas[i] ?? [];
      const ok = el.length > 0 && esCorrecta(p.pregunta, el);
      return { pregunta_id: p.pregunta.id, elegidas: el, correcta: ok, puntos: ok ? p.vale : 0, vale: p.vale };
    });
    const puntaje = detalle.reduce((a, d) => a + d.puntos, 0);
    const sim: TSimulacro = {
      id: curso.id,
      iniciado_en: new Date(curso.iniciado).toISOString(),
      terminado_en: new Date(fin).toISOString(),
      duracion_seg: Math.round((fin - curso.iniciado) / 1000),
      puntaje,
      puntaje_max: EXAMEN.puntajeMax,
      aprobado: puntaje >= EXAMEN.aprobacion,
      detalle
    };
    // Lo no respondido baja el puntaje, pero no entra a "Mis errores": no es algo que hayas contestado mal.
    registrarRespuestas(
      preguntas.flatMap((p, i) =>
        detalle[i].elegidas.length
          ? [
              {
                tipo: 'pregunta' as const,
                item_id: p.pregunta.id,
                capitulo: p.pregunta.cap,
                respuesta_dada: detalle[i].elegidas.join(','),
                correcta: detalle[i].correcta,
                origen: 'simulacro' as const,
                simulacro_id: sim.id
              }
            ]
          : []
      ),
      sim
    );
    alTerminar(sim.id);
  }, [curso, preguntas, limite, alTerminar]);

  useEffect(() => {
    const t = setInterval(() => setAhora(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (restante === 0 && !vencidoAlAbrir) terminar();
  }, [restante, vencidoAlAbrir, terminar]);

  const i = curso.actual;
  const p = preguntas[i];
  const respondidas = Object.values(curso.respuestas).filter((r) => r.length).length;
  const ir = (n: number) => {
    cambiar((c) => ({ ...c, actual: Math.max(0, Math.min(preguntas.length - 1, n)) }));
    setMostrarMapa(false);
  };
  const marcada = curso.marcadas.includes(i);
  const estadoTiempo = restante < 180 ? 'rojo' : restante < 600 ? 'amarillo' : 'verde';

  if (vencidoAlAbrir) {
    return (
      <div className="pagina">
        <section className="vacio tarjeta">
          <IcCronometro style={{ width: 40 }} />
          <h1 style={{ fontSize: '1.4rem' }}>Dejaste un simulacro sin terminar</h1>
          <p>
            Lo empezaste el {fmtFecha(new Date(curso.iniciado).toISOString(), { day: 'numeric', month: 'long' })} y se acabó el tiempo.
            Respondiste {respondidas} de {preguntas.length}.
          </p>
          <div className="fila-botones" style={{ justifyContent: 'center' }}>
            <button type="button" className="btn btn-primario" onClick={descartar}>
              Descartarlo
            </button>
            {respondidas > 0 && (
              <button type="button" className="btn btn-fantasma" onClick={terminar}>
                Corregirlo así
              </button>
            )}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="examen">
      <header className="examen-barra">
        <button type="button" className="btn btn-fantasma btn-chico" onClick={() => setMostrarMapa((v) => !v)} aria-expanded={mostrarMapa}>
          <span className="num">
            {i + 1}/{preguntas.length}
          </span>
        </button>
        <div className={`examen-reloj ${estadoTiempo}`} role="timer" aria-live="off" aria-label={`Tiempo restante ${fmtDuracion(restante)}`}>
          <span className="semaforo-mini" aria-hidden="true">
            <i className={estadoTiempo === 'rojo' ? 'on' : ''} />
            <i className={estadoTiempo === 'amarillo' ? 'on' : ''} />
            <i className={estadoTiempo === 'verde' ? 'on' : ''} />
          </span>
          <span className="num">{fmtDuracion(restante)}</span>
        </div>
        <button type="button" className="btn btn-primario btn-chico" onClick={() => setConfirmar(true)}>
          Terminar
        </button>
      </header>

      <div className="examen-avance" aria-hidden="true">
        <span style={{ width: `${(respondidas / preguntas.length) * 100}%` }} />
      </div>

      <div className="examen-cuerpo">
        <nav className={`examen-mapa${mostrarMapa ? ' abierto' : ''}`} aria-label="Ir a pregunta">
          <p className="examen-mapa-titulo">
            {respondidas} de {preguntas.length} respondidas
          </p>
          <div className="examen-mapa-grilla">
            {preguntas.map((q, k) => (
              <button
                key={k}
                type="button"
                className={`mapa-celda${curso.respuestas[k]?.length ? ' respondida' : ''}${curso.marcadas.includes(k) ? ' marcada' : ''}${k === i ? ' actual' : ''}${q.vale === 2 ? ' doble' : ''}`}
                onClick={() => ir(k)}
                aria-label={`Pregunta ${k + 1}${curso.respuestas[k]?.length ? ', respondida' : ''}${curso.marcadas.includes(k) ? ', marcada' : ''}${q.vale === 2 ? ', vale doble' : ''}`}
                aria-current={k === i ? 'step' : undefined}
              >
                {k + 1}
              </button>
            ))}
          </div>
          <p className="examen-mapa-leyenda">
            <span className="mapa-celda respondida" /> Respondida <span className="mapa-celda marcada" /> Marcada
            <span className="mapa-celda doble" /> Doble
          </p>
        </nav>

        <div className="examen-pregunta">
          {/* Sin animación de salida: la pregunta anterior no debe seguir recibiendo toques ni teclas. */}
          <motion.div key={i} className="tarjeta" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.22 }}>
            {p && (
              <TarjetaPregunta
                pregunta={p.pregunta}
                orden={p.orden}
                modo="examen"
                vale={p.vale}
                elegidasIniciales={curso.respuestas[i] ?? []}
                onCambio={(el) => cambiar((c) => ({ ...c, respuestas: { ...c.respuestas, [i]: el } }))}
              />
            )}
          </motion.div>
          <div className="examen-controles">
            <button type="button" className="btn btn-fantasma" onClick={() => ir(i - 1)} disabled={i === 0}>
              <IcAtras /> <span className="ocultar-movil">Anterior</span>
            </button>
            <button
              type="button"
              className={`btn btn-fantasma${marcada ? ' marcada' : ''}`}
              aria-pressed={marcada}
              onClick={() =>
                cambiar((c) => ({ ...c, marcadas: c.marcadas.includes(i) ? c.marcadas.filter((x) => x !== i) : [...c.marcadas, i] }))
              }
            >
              <IcBandera /> {marcada ? 'Marcada' : 'Marcar'}
            </button>
            {i < preguntas.length - 1 ? (
              <button type="button" className="btn btn-primario" onClick={() => ir(i + 1)}>
                <span className="ocultar-movil">Siguiente</span> <IcFlecha />
              </button>
            ) : (
              <button type="button" className="btn btn-primario" onClick={() => setConfirmar(true)}>
                Terminar
              </button>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {confirmar && (
          <ModalConfirmar
            cerrar={() => setConfirmar(false)}
            terminar={terminar}
            descartar={descartar}
            sinResponder={preguntas.length - respondidas}
            marcadas={curso.marcadas.length}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- resultado ---------------- */

function Resultado({ id }: { id: string }) {
  const { datos } = useEstado();
  const sim = datos.simulacros.find((s) => s.id === id);
  const [filtro, setFiltro] = useState<'todas' | 'malas'>('malas');

  if (!sim) {
    return (
      <div className="vacio tarjeta">
        <h3>Simulacro no encontrado</h3>
        <Link to="/simulacro" className="btn">
          Volver
        </Link>
      </div>
    );
  }

  const malas = sim.detalle.filter((d) => !d.correcta);
  const puntosPerdidos = sim.puntaje_max - (sim.puntaje ?? 0);
  const porCap = CAPITULOS.map((c) => {
    const ds = sim.detalle.filter((d) => preguntaPorId(d.pregunta_id)?.cap === c.id);
    return { c, total: ds.length, bien: ds.filter((d) => d.correcta).length };
  }).filter((x) => x.total > 0);

  const lista = filtro === 'malas' ? malas : sim.detalle;

  return (
    <div className="pagina">
      <Link to="/simulacro" className="enlace">
        <IcAtras style={{ width: 16 }} /> Simulacros
      </Link>

      <motion.section
        className={`resultado tarjeta ${sim.aprobado ? 'ok' : 'mal'}`}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="resultado-sello"
          initial={{ scale: 2.2, rotate: -18, opacity: 0 }}
          animate={{ scale: 1, rotate: -8, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.25 }}
        >
          {sim.aprobado ? 'APROBADO' : 'REPROBADO'}
        </motion.div>
        <div className="resultado-puntaje">
          <span className="num">{sim.puntaje}</span>
          <span className="resultado-de">/ 38</span>
        </div>
        <p className="resultado-texto">
          {sim.aprobado
            ? puntosPerdidos === 0
              ? 'Puntaje perfecto.'
              : `Perdiste ${puntosPerdidos} ${puntosPerdidos === 1 ? 'punto' : 'puntos'}; el máximo permitido es 5.`
            : `Te faltaron ${EXAMEN.aprobacion - (sim.puntaje ?? 0)} puntos para aprobar.`}{' '}
          {sim.duracion_seg ? `Tiempo: ${fmtDuracion(sim.duracion_seg)} min.` : ''}
        </p>
        <div className="resultado-escala" aria-hidden="true">
          <span className="resultado-escala-relleno" style={{ width: `${((sim.puntaje ?? 0) / 38) * 100}%` }} />
          <span className="resultado-escala-umbral" style={{ left: `${(33 / 38) * 100}%` }}>
            33
          </span>
        </div>
        {malas.length > 0 && (
          <div className="fila-botones" style={{ justifyContent: 'center' }}>
            <Link to="/errores/repaso" className="btn btn-primario">
              Repasar mis errores
            </Link>
            <Link to="/simulacro" className="btn btn-fantasma">
              Otro simulacro
            </Link>
          </div>
        )}
      </motion.section>

      <section className="tarjeta" aria-labelledby="t-por-tema">
        <h2 id="t-por-tema" className="tarjeta-titulo" style={{ marginBottom: 14 }}>
          Resultado por tema
        </h2>
        <ul className="por-tema">
          {porCap.map(({ c, total, bien }) => (
            <li key={c.id}>
              <span>{c.titulo.split(/[:,]/)[0]}</span>
              <span className="por-tema-puntos" aria-label={`${bien} de ${total} correctas`}>
                {Array.from({ length: total }, (_, k) => (
                  <i key={k} className={k < bien ? 'ok' : 'mal'} />
                ))}
              </span>
              <span className="num atenuado">
                {bien}/{total}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid" aria-labelledby="t-revision">
        <div className="seccion-titulo">
          <h2 id="t-revision">Revisión</h2>
          <div className="chips" role="group" aria-label="Filtrar revisión">
            <button type="button" className="chip" aria-pressed={filtro === 'malas'} onClick={() => setFiltro('malas')}>
              Incorrectas <span className="n">{malas.length}</span>
            </button>
            <button type="button" className="chip" aria-pressed={filtro === 'todas'} onClick={() => setFiltro('todas')}>
              Todas <span className="n">{sim.detalle.length}</span>
            </button>
          </div>
        </div>
        {lista.length === 0 && <p className="atenuado">No hay preguntas incorrectas. 🎉</p>}
        {lista.map((d) => {
          const q = preguntaPorId(d.pregunta_id);
          if (!q) return null;
          return (
            <Revelar key={d.pregunta_id} className="tarjeta">
              <TarjetaPregunta
                pregunta={q}
                orden={q.opciones.map((_, k) => k)}
                modo="revision"
                vale={d.vale === 2 ? 2 : 1}
                elegidasIniciales={d.elegidas}
              />
              <p className="atenuado" style={{ marginTop: 8, fontSize: '0.82rem' }}>
                Tema: {capituloPorId(q.cap)?.titulo}
              </p>
            </Revelar>
          );
        })}
      </section>
    </div>
  );
}

function ModalConfirmar({
  cerrar,
  terminar,
  descartar,
  sinResponder,
  marcadas
}: {
  cerrar: () => void;
  terminar: () => void;
  descartar: () => void;
  sinResponder: number;
  marcadas: number;
}) {
  const ref = useDialogo<HTMLDivElement>(cerrar);
  return (
    <motion.div className="modal-fondo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={cerrar}>
      <motion.div
        ref={ref}
        tabIndex={-1}
        className="modal tarjeta"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="t-confirmar"
        aria-describedby="d-confirmar"
        initial={{ scale: 0.94, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="t-confirmar">¿Terminar el simulacro?</h2>
        <p className="atenuado" id="d-confirmar">
          {sinResponder > 0 ? `Te quedan ${sinResponder} sin responder: contarán como incorrectas.` : 'Respondiste todas las preguntas.'}
          {marcadas > 0 && ` Tienes ${marcadas} marcadas para revisar.`}
        </p>
        <div className="fila-botones">
          <button type="button" className="btn btn-fantasma" onClick={cerrar} autoFocus>
            Seguir revisando
          </button>
          <button type="button" className="btn btn-primario" onClick={terminar}>
            Terminar y corregir
          </button>
          <button type="button" className="btn btn-peligro" onClick={descartar}>
            Abandonar sin guardar
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
