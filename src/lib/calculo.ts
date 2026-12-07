/** Generador de ejercicios de cálculo. Los números están elegidos para que los resultados sean exactos. */

export type TipoEjercicio = 'ms' | 'reaccion' | 'frenado' | 'detencion' | 'seguimiento' | 'encuentro' | 'tiempo' | 'alcohol';

export const EJERCICIOS: { id: TipoEjercicio; nombre: string }[] = [
  { id: 'ms', nombre: 'Metros por segundo' },
  { id: 'reaccion', nombre: 'Reacción' },
  { id: 'frenado', nombre: 'Frenado' },
  { id: 'detencion', nombre: 'Detención' },
  { id: 'seguimiento', nombre: 'Tres segundos' },
  { id: 'encuentro', nombre: 'De frente' },
  { id: 'tiempo', nombre: 'Tiempo de viaje' },
  { id: 'alcohol', nombre: 'Alcohol' }
];

export interface Ejercicio {
  tipo: TipoEjercicio;
  enunciado: string;
  respuesta: number;
  unidad: string;
  pasos: string[];
}

/** Regla del libro (pág. 24): primera cifra × 3; desde 100 km/h, las dos primeras. */
export const reaccionLibro = (kmh: number) => Math.floor(kmh / 10) * 3;

const al = <T,>(xs: readonly T[]): T => xs[Math.floor(Math.random() * xs.length)];
const f = (n: number) => n.toLocaleString('es-CL', { maximumFractionDigits: 2 });
/** Velocidades que dan metros por segundo exactos. */
const EXACTAS = [18, 36, 54, 72, 90, 108];

const CREAR: Record<TipoEjercicio, () => Omit<Ejercicio, 'tipo'>> = {
  ms: () => {
    const v = al(EXACTAS);
    const s = al([1, 2, 3, 4]);
    const ms = v / 3.6;
    const r = Math.round(ms * s);
    return {
      enunciado: s === 1 ? `Vas a ${v} km/h. ¿Cuántos metros avanzas en un segundo?` : `Vas a ${v} km/h y te distraes ${s} segundos. ¿Cuántos metros avanzas?`,
      respuesta: r,
      unidad: 'metros',
      pasos: [`${v} ÷ 3,6 = ${f(ms)} metros por segundo`, ...(s > 1 ? [`${f(ms)} × ${s} = ${r} metros`] : [])]
    };
  },
  reaccion: () => {
    const v = al([20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120]);
    const c = v / 10;
    return {
      enunciado: `Con la regla del libro, ¿cuál es la distancia de reacción aproximada a ${v} km/h?`,
      respuesta: c * 3,
      unidad: 'metros',
      pasos: [v >= 100 ? `Desde 100 km/h se usan las dos primeras cifras: ${c}` : `La primera cifra de ${v} es ${c}`, `${c} × 3 = ${c * 3} metros`]
    };
  },
  frenado: () => {
    const k = al([2, 3]);
    const v = k === 2 ? al([30, 40, 50, 60]) : al([20, 30, 40]);
    const d = al([2, 3, 4, 5, 6, 8, 10, 12]);
    const baja = Math.random() < 0.3;
    const lejos = d * k * k;
    return baja
      ? {
          enunciado: `A ${v * k} km/h frenas en ${lejos} metros. En las mismas condiciones, ¿en cuántos metros frenas a ${v} km/h?`,
          respuesta: d,
          unidad: 'metros',
          pasos: [`${v * k} ÷ ${v} = ${k} veces menos velocidad`, `${k} × ${k} = ${k * k} veces menos frenado`, `${lejos} ÷ ${k * k} = ${d} metros`]
        }
      : {
          enunciado: `A ${v} km/h frenas en ${d} metros. En las mismas condiciones, ¿en cuántos metros frenas a ${v * k} km/h?`,
          respuesta: lejos,
          unidad: 'metros',
          pasos: [`${v * k} ÷ ${v} = ${k} veces la velocidad`, `${k} × ${k} = ${k * k} veces el frenado`, `${d} × ${k * k} = ${lejos} metros`]
        };
  },
  detencion: () => {
    const v = al([40, 50, 60, 70, 80, 90, 100]);
    const r = reaccionLibro(v);
    const fr = Math.round((v * v) / 200);
    const mojada = Math.random() < 0.5;
    return mojada
      ? {
          enunciado: `A ${v} km/h reaccionas en ${r} metros y en seco frenas en ${fr}. Si la calzada está mojada y el frenado se duplica, ¿cuál es tu distancia de detención?`,
          respuesta: r + fr * 2,
          unidad: 'metros',
          pasos: [`Frenado en mojado: ${fr} × 2 = ${fr * 2} metros`, 'La reacción no cambia', `${r} + ${fr * 2} = ${r + fr * 2} metros`]
        }
      : {
          enunciado: `A ${v} km/h reaccionas en ${r} metros y frenas en ${fr}. ¿Cuál es tu distancia de detención?`,
          respuesta: r + fr,
          unidad: 'metros',
          pasos: ['Detención = reacción + frenado', `${r} + ${fr} = ${r + fr} metros`]
        };
  },
  seguimiento: () => {
    const v = al(EXACTAS);
    const ms = Math.round(v / 3.6);
    return {
      enunciado: `Vas a ${v} km/h y usas la regla de los tres segundos. ¿Cuántos metros dejas con el vehículo de adelante?`,
      respuesta: ms * 3,
      unidad: 'metros',
      pasos: [`${v} ÷ 3,6 = ${ms} metros por segundo`, `${ms} × 3 = ${ms * 3} metros`]
    };
  },
  encuentro: () => {
    const [a, b] = al([[100, 80], [90, 90], [60, 84], [70, 74], [54, 54], [36, 72], [80, 64], [108, 72]] as const);
    const ms = Math.round((a + b) / 3.6);
    if (Math.random() < 0.4)
      return {
        enunciado: `Vas a ${a} km/h y otro vehículo viene de frente a ${b} km/h. ¿A qué velocidad se acercan?`,
        respuesta: a + b,
        unidad: 'km/h',
        pasos: ['De frente, las velocidades se suman', `${a} + ${b} = ${a + b} km/h`]
      };
    const t = al([5, 8, 10, 12]);
    return {
      enunciado: `Vas a ${a} km/h y otro vehículo viene de frente a ${b} km/h. Los separan ${f(ms * t)} metros. ¿En cuántos segundos se encuentran?`,
      respuesta: t,
      unidad: 'segundos',
      pasos: [`${a} + ${b} = ${a + b} km/h`, `${a + b} ÷ 3,6 = ${ms} metros por segundo`, `${f(ms * t)} ÷ ${ms} = ${t} segundos`]
    };
  },
  tiempo: () => {
    const [d, a, b] = al([[10, 100, 120], [20, 60, 80], [20, 100, 120], [30, 60, 90], [40, 80, 100], [60, 100, 120], [10, 50, 60], [60, 90, 120], [40, 60, 80]] as const);
    const ta = Math.round((d / a) * 60);
    const tb = Math.round((d / b) * 60);
    return {
      enunciado: `En un tramo de ${d} km, ¿cuántos minutos ganas si vas a ${b} km/h en vez de ${a} km/h?`,
      respuesta: ta - tb,
      unidad: 'minutos',
      pasos: [`A ${a} km/h: ${d} ÷ ${a} × 60 = ${ta} minutos`, `A ${b} km/h: ${d} ÷ ${b} × 60 = ${tb} minutos`, `${ta} − ${tb} = ${ta - tb} minutos`]
    };
  },
  alcohol: () => {
    const ritmo = al([0.1, 0.15]);
    const h = al([2, 4, 6, 8]);
    const g = f(ritmo * h);
    return {
      enunciado: `Una persona tiene ${g} g/l de alcohol en la sangre y elimina ${f(ritmo)} g/l por hora. ¿Cuántas horas tarda en llegar a cero?`,
      respuesta: h,
      unidad: 'horas',
      pasos: [`${g} ÷ ${f(ritmo)} = ${h} horas`, 'Es un promedio: no sirve para decidir si puedes manejar']
    };
  }
};

/** Crea un ejercicio distinto del anterior. */
export function nuevoEjercicio(tipo: TipoEjercicio | 'todos', anterior?: string): Ejercicio {
  for (let i = 0; ; i++) {
    const t = tipo === 'todos' ? al(EJERCICIOS).id : tipo;
    const e = { tipo: t, ...CREAR[t]() };
    if (e.enunciado !== anterior || i > 10) return e;
  }
}
