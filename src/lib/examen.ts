import { PREGUNTAS, type Pregunta } from '../data/preguntas';
import { barajar } from './util';

export const EXAMEN = {
  preguntas: 35,
  puntajeMax: 38,
  aprobacion: 33,
  dobles: 3,
  minutos: 45
} as const;

export interface PreguntaExamen {
  pregunta: Pregunta;
  vale: 1 | 2;
  /** Orden aleatorio de las alternativas: orden[i] = índice original de la opción mostrada en posición i. */
  orden: number[];
}

export const ordenAleatorio = (q: Pregunta) => barajar(q.opciones.map((_, i) => i));

/** 35 preguntas: 3 que valen doble (alcohol, velocidad, seguridad) y 32 repartidas entre todos los temas. */
export function generarExamen(): PreguntaExamen[] {
  const pozoDoble = barajar(PREGUNTAS.filter((q) => q.doble));
  const dobles: Pregunta[] = [];
  const capsUsados = new Set<string>();
  for (const q of pozoDoble) {
    if (dobles.length === EXAMEN.dobles) break;
    if (!capsUsados.has(q.cap)) {
      dobles.push(q);
      capsUsados.add(q.cap);
    }
  }
  for (const q of pozoDoble) {
    if (dobles.length === EXAMEN.dobles) break;
    if (!dobles.includes(q)) dobles.push(q);
  }

  // Reparto equilibrado: ronda por capítulos tomando una pregunta al azar de cada uno.
  const resto = PREGUNTAS.filter((q) => !dobles.includes(q));
  const porCap = new Map<string, Pregunta[]>();
  for (const q of barajar(resto)) {
    const l = porCap.get(q.cap) ?? [];
    l.push(q);
    porCap.set(q.cap, l);
  }
  const normales: Pregunta[] = [];
  const caps = barajar([...porCap.keys()]);
  const total = EXAMEN.preguntas - dobles.length;
  while (normales.length < total) {
    let agrego = false;
    for (const c of caps) {
      const l = porCap.get(c)!;
      if (l.length && normales.length < total) {
        normales.push(l.pop()!);
        agrego = true;
      }
    }
    if (!agrego) break;
  }

  // El examen trae preguntas de cálculo: si no salió ninguna, una entra en lugar de otra del mismo tema.
  if (![...dobles, ...normales].some((q) => q.calculo)) {
    for (const q of barajar(PREGUNTAS.filter((x) => x.calculo))) {
      const i = normales.findIndex((x) => x.cap === q.cap);
      if (i < 0) continue;
      normales[i] = q;
      break;
    }
  }

  return barajar([
    ...dobles.map((pregunta) => ({ pregunta, vale: 2 as const, orden: ordenAleatorio(pregunta) })),
    ...normales.map((pregunta) => ({ pregunta, vale: 1 as const, orden: ordenAleatorio(pregunta) }))
  ]);
}

export const esCorrecta = (q: Pregunta, elegidas: number[]) =>
  elegidas.length === q.correctas.length && q.correctas.every((c) => elegidas.includes(c));
