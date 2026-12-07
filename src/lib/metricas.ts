import { CAPITULOS } from '../data/capitulos';
import { PREGUNTAS, type Pregunta } from '../data/preguntas';
import { CATEGORIAS, SENALES } from '../data/senales';
import { BLOQUES_CHECKLIST } from '../data/practico';
import { EXAMEN } from './examen';
import { NIVEL_DOMINADA, errorPendienteHoy } from './srs';
import { claveError, type Datos, type ErrorItem, type Respuesta } from './tipos';
import { DIA, diaLocal } from './util';

export interface DominioCapitulo {
  id: string;
  numero: number;
  titulo: string;
  doble: boolean;
  total: number;
  respondidas: number;
  dominadas: number;
  pct: number;
}

/** Última respuesta por pregunta. */
function ultimasRespuestas(respuestas: Respuesta[]) {
  const m = new Map<string, Respuesta>();
  for (const r of respuestas) if (r.tipo === 'pregunta') m.set(r.item_id, r);
  return m;
}

/** Una pregunta está dominada si su última respuesta fue correcta y no tiene un error pendiente. */
export function dominioCapitulos(d: Datos): DominioCapitulo[] {
  const ult = ultimasRespuestas(d.respuestas);
  return CAPITULOS.map((c) => ({
    id: c.id,
    numero: c.numero,
    titulo: c.titulo,
    doble: Boolean(c.doble),
    ...dominioDe(d, PREGUNTAS.filter((q) => q.cap === c.id), ult)
  }));
}

/** Dominio de un grupo cualquiera de preguntas. */
export function dominioDe(d: Datos, qs: Pregunta[], ult = ultimasRespuestas(d.respuestas)) {
  let respondidas = 0;
  let dominadas = 0;
  for (const q of qs) {
    const r = ult.get(q.id);
    if (!r) continue;
    respondidas++;
    const e = d.errores[claveError('pregunta', q.id)];
    if (r.correcta && (!e || e.dominada)) dominadas++;
  }
  return { total: qs.length, respondidas, dominadas, pct: qs.length ? dominadas / qs.length : 0 };
}

/** Los temas leídos se guardan junto a las listas marcables, así se sincronizan igual. */
export const claveLeido = (cap: string) => `leido-${cap}`;
export const capituloLeido = (d: Datos, cap: string) => Boolean(d.checklist[claveLeido(cap)]?.completado);

export function dominioPreguntas(d: Datos) {
  const caps = dominioCapitulos(d);
  const total = caps.reduce((a, c) => a + c.total, 0);
  const dominadas = caps.reduce((a, c) => a + c.dominadas, 0);
  const respondidas = caps.reduce((a, c) => a + c.respondidas, 0);
  return { total, dominadas, respondidas, pct: total ? dominadas / total : 0 };
}

export function dominioSenales(d: Datos) {
  const total = SENALES.length;
  let dominadas = 0;
  let vistas = 0;
  const porCategoria = CATEGORIAS.map((c) => {
    const ids = SENALES.filter((s) => s.cat === c.id).map((s) => s.id);
    let dom = 0;
    let vis = 0;
    for (const id of ids) {
      const p = d.senales[id];
      if (p) {
        vis++;
        if (p.nivel >= NIVEL_DOMINADA) dom++;
      }
    }
    dominadas += dom;
    vistas += vis;
    return { id: c.id, nombre: c.nombre, total: ids.length, vistas: vis, dominadas: dom, pct: ids.length ? dom / ids.length : 0 };
  });
  return { total, dominadas, vistas, pct: total ? dominadas / total : 0, porCategoria };
}

/** Días seguidos estudiando (cuenta hoy o, si hoy aún no estudias, hasta ayer). */
export function racha(d: Datos) {
  const dias = new Set(d.respuestas.map((r) => diaLocal(r.respondida_en)));
  let cursor = new Date();
  if (!dias.has(diaLocal(cursor))) cursor = new Date(cursor.getTime() - DIA);
  let n = 0;
  while (dias.has(diaLocal(cursor))) {
    n++;
    cursor = new Date(cursor.getTime() - DIA);
  }
  return n;
}

export interface DiaActividad {
  dia: string;
  respuestas: number;
  correctas: number;
}

/** Actividad de los últimos `semanas` × 7 días, terminando hoy y alineada por semanas (lunes a domingo). */
export function actividad(d: Datos, semanas = 16): DiaActividad[] {
  const conteo = new Map<string, { r: number; c: number }>();
  for (const r of d.respuestas) {
    const k = diaLocal(r.respondida_en);
    const v = conteo.get(k) ?? { r: 0, c: 0 };
    v.r++;
    if (r.correcta) v.c++;
    conteo.set(k, v);
  }
  const hoy = new Date();
  hoy.setHours(12, 0, 0, 0);
  const diaSemana = (hoy.getDay() + 6) % 7; // 0 = lunes
  const fin = new Date(hoy.getTime() + (6 - diaSemana) * DIA);
  const inicio = new Date(fin.getTime() - (semanas * 7 - 1) * DIA);
  const out: DiaActividad[] = [];
  for (let t = inicio.getTime(); t <= fin.getTime(); t += DIA) {
    const k = diaLocal(new Date(t));
    const v = conteo.get(k);
    out.push({ dia: k, respuestas: v?.r ?? 0, correctas: v?.c ?? 0 });
  }
  return out;
}

export function respuestasHoy(d: Datos) {
  const hoy = diaLocal(new Date());
  const r = d.respuestas.filter((x) => diaLocal(x.respondida_en) === hoy);
  return { total: r.length, correctas: r.filter((x) => x.correcta).length };
}

/** Minutos de práctica de hoy. Cada respuesta cuenta 2 minutos como máximo, por si dejaste la pantalla abierta. */
export function minutosHoy(d: Datos) {
  const hoy = diaLocal(new Date());
  const ms = d.respuestas
    .filter((r) => !r.simulacro_id && diaLocal(r.respondida_en) === hoy)
    .reduce((a, r) => a + Math.min(r.tiempo_ms ?? 0, 120_000), 0);
  const seg = d.simulacros
    .filter((s) => diaLocal(s.terminado_en ?? s.iniciado_en) === hoy)
    .reduce((a, s) => a + (s.duracion_seg ?? 0), 0);
  return Math.floor(ms / 60_000 + seg / 60);
}

export function simulacrosTerminados(d: Datos) {
  return d.simulacros.filter((s) => s.puntaje !== null).sort((a, b) => a.iniciado_en.localeCompare(b.iniciado_en));
}

export function resumenSimulacros(d: Datos) {
  const sims = simulacrosTerminados(d);
  const puntajes = sims.map((s) => s.puntaje ?? 0);
  const ultimos5 = sims.slice(-5);
  const seguidosAltos = (() => {
    let n = 0;
    for (let i = sims.length - 1; i >= 0; i--) {
      if ((sims[i].puntaje ?? 0) >= 35) n++;
      else break;
    }
    return n;
  })();
  return {
    total: sims.length,
    aprobados: sims.filter((s) => s.aprobado).length,
    mejor: puntajes.length ? Math.max(...puntajes) : null,
    promedioUltimos: ultimos5.length ? ultimos5.reduce((a, s) => a + (s.puntaje ?? 0), 0) / ultimos5.length : null,
    ultimo: sims.at(-1) ?? null,
    seguidosAltos,
    serie: sims.slice(-20)
  };
}

export function erroresActivos(d: Datos): ErrorItem[] {
  return Object.values(d.errores)
    .filter((e) => !e.dominada)
    .sort((a, b) => b.veces_fallada - a.veces_fallada || b.ultima_falla.localeCompare(a.ultima_falla));
}

export const erroresParaHoy = (d: Datos) => erroresActivos(d).filter((e) => errorPendienteHoy(e));

export function checklistAvance(d: Datos) {
  return BLOQUES_CHECKLIST.map((b) => {
    const hechos = b.items.filter((i) => d.checklist[i.id]?.completado).length;
    return { id: b.id, titulo: b.titulo, total: b.items.length, hechos, pct: b.items.length ? hechos / b.items.length : 0 };
  });
}

export interface Criterio {
  texto: string;
  ok: boolean;
  detalle: string;
}

/** Índice de preparación 0–100 y los criterios para decir "estás listo para rendir". */
export function preparacion(d: Datos) {
  const preg = dominioPreguntas(d);
  const sen = dominioSenales(d);
  const sims = resumenSimulacros(d);
  const ultimos3 = sims.serie.slice(-3);
  const simPct = ultimos3.length ? ultimos3.reduce((a, s) => a + (s.puntaje ?? 0), 0) / (ultimos3.length * EXAMEN.puntajeMax) : 0;
  const pendientesDobles = erroresActivos(d).filter((e) => e.tipo === 'pregunta' && ['alcohol', 'velocidad', 'seguridad'].includes(e.capitulo ?? '')).length;

  const puntaje = Math.round(100 * (0.45 * preg.pct + 0.2 * sen.pct + 0.35 * simPct));
  const criterios: Criterio[] = [
    { texto: 'Dominar el 85% de las preguntas', ok: preg.pct >= 0.85, detalle: `${Math.round(preg.pct * 100)}% dominado` },
    { texto: 'Dominar el 80% de las señales', ok: sen.pct >= 0.8, detalle: `${sen.dominadas} de ${sen.total}` },
    { texto: '5 simulacros seguidos con 35 puntos o más', ok: sims.seguidosAltos >= 5, detalle: `${Math.min(sims.seguidosAltos, 5)} de 5` },
    { texto: 'Sin errores pendientes en temas de pregunta doble', ok: pendientesDobles === 0 && preg.respondidas > 0, detalle: pendientesDobles ? `${pendientesDobles} pendientes` : preg.respondidas ? 'Al día' : 'Aún sin responder' }
  ];
  return { puntaje, criterios, listo: criterios.every((c) => c.ok), componentes: { preguntas: preg.pct, senales: sen.pct, simulacros: simPct } };
}

/** Etapas de la "ruta a la licencia" para el hero del dashboard. */
export function etapaActual(d: Datos) {
  const tramite = (id: string) => Boolean(d.checklist[id]?.completado);
  if (tramite('tra-retiro')) return 5;
  if (tramite('tra-practico')) return 4;
  if (tramite('tra-teorico')) return 3;
  if (tramite('tra-psico')) return 2;
  return 1;
}
