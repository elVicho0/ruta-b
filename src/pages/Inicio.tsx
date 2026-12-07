import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useEstado } from '../lib/store';
import {
  actividad,
  checklistAvance,
  dominioCapitulos,
  dominioPreguntas,
  dominioSenales,
  erroresActivos,
  erroresParaHoy,
  etapaActual,
  minutosHoy,
  preparacion,
  racha,
  resumenSimulacros
} from '../lib/metricas';
import { preguntaPorId } from '../data/preguntas';
import { senalPorId } from '../data/senales';
import { capituloPorId } from '../data/capitulos';
import { DIA, diaLocal } from '../lib/util';
import { Apoyo } from '../components/Apoyo';
import { RutaHero } from '../components/RutaHero';
import { Velocimetro } from '../components/Velocimetro';
import { BarrasCapitulos, Calendario, LineaSimulacros, MarcoGrafico, TablaCalendario, TablaCapitulos, TablaSimulacros } from '../components/Graficos';
import { NumeroAnimado, Revelar } from '../components/Revelar';
import { SignArt } from '../components/senal/SignArt';
import { IcCheck, IcCronometro, IcError, IcFlecha, IcFuego, IcLibro, IcSenal, IcVolante } from '../components/Iconos';

function saludo() {
  const h = new Date().getHours();
  return h < 12 ? 'Buenos días' : h < 20 ? 'Buenas tardes' : 'Buenas noches';
}

export default function Inicio() {
  const { datos, usuario } = useEstado();
  const nav = useNavigate();

  const m = useMemo(() => {
    const prep = preparacion(datos);
    return {
      prep,
      caps: dominioCapitulos(datos),
      preg: dominioPreguntas(datos),
      sen: dominioSenales(datos),
      sims: resumenSimulacros(datos),
      racha: racha(datos),
      minutos: minutosHoy(datos),
      paraHoy: erroresParaHoy(datos),
      activos: erroresActivos(datos),
      dias: actividad(datos, 16),
      checklist: checklistAvance(datos),
      etapa: etapaActual(datos)
    };
  }, [datos]);

  const nombre = datos.perfil.nombre || usuario?.email?.split('@')[0] || null;
  const diasRestantes = datos.perfil.fecha_objetivo
    ? // Días de calendario, sin que importe la hora ni el cambio de horario
      Math.round((Date.parse(datos.perfil.fecha_objetivo) - Date.parse(diaLocal(new Date()))) / DIA)
    : null;
  const meta = datos.perfil.meta_diaria_min;

  // Siguiente mejor acción
  const debil = [...m.caps].filter((c) => c.total > 0).sort((a, b) => a.pct - b.pct)[0];
  const accion = m.paraHoy.length
    ? { texto: `Repasar ${m.paraHoy.length} ${m.paraHoy.length === 1 ? 'error' : 'errores'} de hoy`, a: '/errores/repaso', icono: IcError }
    : m.preg.pct < 0.6 && debil
      ? { texto: `Practicar: ${capituloPorId(debil.id)?.titulo.split(/[:,]/)[0]}`, a: `/preguntas/practica?cap=${debil.id}`, icono: IcLibro }
      : m.sen.pct < 0.6
        ? { texto: 'Repasar señales con tarjetas', a: '/senales/estudio?modo=tarjetas', icono: IcSenal }
        : { texto: 'Rendir un simulacro', a: '/simulacro', icono: IcCronometro };

  const errDestacados = m.activos.slice(0, 4);
  const avanceEstudio = m.prep.puntaje / 100;

  return (
    <div className="pagina">
      {/* ---------- HERO ---------- */}
      <section className="hero-inicio">
        <RutaHero etapa={m.etapa} avanceEtapa={avanceEstudio} />
        <div className="hero-contenido">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>
            <span className="antetitulo">{saludo()}{nombre ? `, ${nombre}` : ''}</span>
            <h1 className="hero-titulo">
              {m.prep.listo ? (
                <>Estás listo para <em>rendir</em>.</>
              ) : m.preg.respondidas === 0 ? (
                <>Tu ruta a la licencia <em>empieza aquí</em>.</>
              ) : (
                <>
                  Vas en el kilómetro <em className="num">{m.prep.puntaje}</em> de 100.
                </>
              )}
            </h1>
            <p className="hero-bajada">
              {diasRestantes === null || diasRestantes < 0
                ? ''
                : diasRestantes === 0
                  ? 'Tu examen es hoy. ¡Mucho éxito! '
                  : diasRestantes === 1
                    ? 'Tu examen es mañana. '
                    : `Faltan ${diasRestantes} días para tu examen. `}
              {m.prep.listo
                ? 'Cumples todos los criterios. Mantén el ritmo con un simulacro diario hasta el examen.'
                : 'Cada respuesta mueve tu auto por la ruta. Te dejamos el siguiente paso listo.'}
            </p>
          </motion.div>
          <motion.div
            className="fila-botones"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <Link to={accion.a} className="btn btn-primario">
              <accion.icono />
              {accion.texto}
              <IcFlecha />
            </Link>
            <Link to="/simulacro" className="btn btn-fantasma">
              <IcCronometro />
              Simulacro
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ---------- INDICADORES ---------- */}
      <section className="indicadores" aria-label="Resumen de tu avance">
        <Revelar className="tarjeta indicador indicador-velocimetro">
          <div className="velocimetro-cuerpo">
          <Velocimetro valor={m.prep.puntaje} />
          <ul className="criterios" aria-label="Criterios para estar listo">
            {m.prep.criterios.map((c) => (
              <li key={c.texto} className={c.ok ? 'ok' : ''}>
                <span className="criterio-marca" aria-hidden="true">{c.ok ? <IcCheck /> : null}</span>
                <span>
                  {c.texto}
                  <small>{c.detalle}</small>
                </span>
                <span className="sr-only">{c.ok ? 'cumplido' : 'pendiente'}</span>
              </li>
            ))}
          </ul>
          </div>
        </Revelar>

        <div className="indicadores-mini">
          <Revelar retraso={0.05} className="tarjeta indicador">
            <span className="indicador-icono fuego"><IcFuego /></span>
            <span className="indicador-valor"><NumeroAnimado valor={m.racha} /></span>
            <span className="indicador-nombre">{m.racha === 1 ? 'día seguido' : 'días seguidos'}</span>
            <span className="indicador-pie">
              {m.minutos >= meta ? `Meta cumplida: ${m.minutos} min hoy` : `Hoy ${m.minutos} de ${meta} min`}
            </span>
            <span className="barra" aria-hidden="true">
              <span style={{ width: `${Math.min(100, (m.minutos / meta) * 100)}%`, background: m.minutos >= meta ? 'var(--ok)' : undefined }} />
            </span>
          </Revelar>
          <Revelar retraso={0.1} className="tarjeta indicador">
            <span className="indicador-icono"><IcLibro /></span>
            <span className="indicador-valor"><NumeroAnimado valor={Math.round(m.preg.pct * 100)} sufijo="%" /></span>
            <span className="indicador-nombre">preguntas dominadas</span>
            <span className="indicador-pie">{m.preg.dominadas} de {m.preg.total}</span>
          </Revelar>
          <Revelar retraso={0.15} className="tarjeta indicador">
            <span className="indicador-icono"><IcSenal /></span>
            <span className="indicador-valor"><NumeroAnimado valor={m.sen.dominadas} /></span>
            <span className="indicador-nombre">señales dominadas</span>
            <span className="indicador-pie">de {m.sen.total} · {m.sen.vistas} vistas</span>
          </Revelar>
          <Revelar retraso={0.2} className="tarjeta indicador">
            <span className="indicador-icono"><IcCronometro /></span>
            <span className="indicador-valor">
              {m.sims.ultimo ? <NumeroAnimado valor={m.sims.ultimo.puntaje ?? 0} sufijo="/38" /> : '—'}
            </span>
            <span className="indicador-nombre">último simulacro</span>
            <span className="indicador-pie">
              {m.sims.total ? `${m.sims.aprobados} de ${m.sims.total} aprobados` : 'Aún sin rendir'}
            </span>
          </Revelar>
        </div>
      </section>

      {/* ---------- ERRORES ---------- */}
      <Revelar>
        <section className="tarjeta tarjeta-errores" aria-labelledby="t-errores">
          <div className="tarjeta-cabeza">
            <div>
              <h2 id="t-errores" className="tarjeta-titulo">
                <IcError style={{ width: 20, color: 'var(--mal)' }} /> En lo que te has equivocado
              </h2>
              <p className="tarjeta-sub">
                {m.activos.length
                  ? `${m.activos.length} pendientes · ${m.paraHoy.length} tocan hoy. Salen de la lista con 3 aciertos en días distintos.`
                  : 'Cuando falles una pregunta o señal aparecerá aquí para repasarla.'}
              </p>
            </div>
            {m.activos.length > 0 && (
              <Link to="/errores" className="enlace">
                Ver todos <IcFlecha style={{ width: 16 }} />
              </Link>
            )}
          </div>
          {errDestacados.length ? (
            <>
              <ul className="errores-mini">
                {errDestacados.map((e) => {
                  const q = e.tipo === 'pregunta' ? preguntaPorId(e.item_id) : undefined;
                  const s = e.tipo === 'senal' ? senalPorId(e.item_id) : q?.senal ? senalPorId(q.senal) : undefined;
                  return (
                    <li key={`${e.tipo}${e.item_id}`}>
                      <Link to="/errores" className="error-mini">
                        {s ? <SignArt arte={s.arte} size={40} /> : <span className="error-mini-q">?</span>}
                        <span className="error-mini-texto">{q ? q.texto : s?.nombre}</span>
                        <span className="error-mini-veces etiqueta etiqueta-mal">×{e.veces_fallada}</span>
                        <span className="error-mini-progreso" aria-label={`${e.aciertos_seguidos} de 3 aciertos`}>
                          {[0, 1, 2].map((i) => (
                            <span key={i} className={i < e.aciertos_seguidos ? 'lleno' : ''} />
                          ))}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="fila-botones" style={{ marginTop: 16 }}>
                <Link to="/errores/repaso" className="btn btn-primario" aria-disabled={!m.paraHoy.length}>
                  Repasar ahora {m.paraHoy.length ? `(${m.paraHoy.length})` : ''}
                </Link>
              </div>
            </>
          ) : (
            <div className="vacio" style={{ padding: '18px 0 6px' }}>
              <p>Sin errores pendientes. 🎯</p>
            </div>
          )}
        </section>
      </Revelar>

      {/* ---------- GRÁFICOS ---------- */}
      <div className="grid grid-dash">
        <Revelar>
          <MarcoGrafico
            titulo="Dominio por tema"
            sub="Toca un tema para practicarlo. ×2 = temas de pregunta doble."
            tabla={<TablaCapitulos datos={m.caps} />}
          >
            <BarrasCapitulos datos={m.caps} onElegir={(id) => nav(`/preguntas/practica?cap=${id}`)} />
          </MarcoGrafico>
        </Revelar>
        <div className="grid">
          <Revelar retraso={0.05}>
            <MarcoGrafico
              titulo="Simulacros"
              sub="Tus puntajes contra la línea de aprobación"
              tabla={<TablaSimulacros serie={m.sims.serie} />}
              accion={
                <Link to="/simulacro" className="btn btn-fantasma btn-chico">
                  Rendir
                </Link>
              }
            >
              <LineaSimulacros serie={m.sims.serie} />
            </MarcoGrafico>
          </Revelar>
          <Revelar retraso={0.1}>
            <MarcoGrafico titulo="Constancia" sub="Respuestas por día, últimas 16 semanas" tabla={<TablaCalendario dias={m.dias} />}>
              <Calendario dias={m.dias} />
            </MarcoGrafico>
          </Revelar>
        </div>
      </div>

      {/* ---------- MÓDULOS ---------- */}
      <section className="grid" aria-labelledby="t-modulos">
        <div className="seccion-titulo">
          <h2 id="t-modulos">Tu ruta completa</h2>
        </div>
        <div className="grid grid-3 modulos">
          {[
            { a: '/contenido', icono: IcLibro, titulo: 'Contenido', sub: `${m.caps.length} temas con la materia del libro`, pct: m.preg.pct },
            { a: '/senales', icono: IcSenal, titulo: 'Señales', sub: `${m.sen.total} señales de calle y vehículo`, pct: m.sen.pct },
            {
              a: '/practico',
              icono: IcVolante,
              titulo: 'Examen práctico',
              sub: 'Rutina, maniobras y faltas',
              pct: ((m.checklist.find((c) => c.id === 'rutina')?.pct ?? 0) + (m.checklist.find((c) => c.id === 'maniobras')?.pct ?? 0)) / 2
            }
          ].map((x, i) => (
            <Revelar key={x.a} retraso={i * 0.06}>
              <Link to={x.a} className="tarjeta modulo">
                <span className="modulo-icono"><x.icono /></span>
                <strong>{x.titulo}</strong>
                <span className="atenuado">{x.sub}</span>
                <span className="barra" aria-label={`${Math.round(x.pct * 100)}% completado`}>
                  <span style={{ width: `${Math.round(x.pct * 100)}%` }} />
                </span>
              </Link>
            </Revelar>
          ))}
        </div>
      </section>

      <Revelar>
        <Apoyo />
      </Revelar>
    </div>
  );
}
