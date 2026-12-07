import type { ErrorItem, ProgresoSenal, TipoItem } from './tipos';
import { sumarDias } from './util';

/** Días hasta el próximo repaso según aciertos seguidos (índice = aciertos). */
const INTERVALOS_ERROR = [0, 1, 3, 7];
/** Aciertos seguidos, en días distintos, para que un error salga de la lista. */
export const ACIERTOS_PARA_DOMINAR = 3;

/** Niveles de las tarjetas de señales (0–5) y días hasta volver a mostrarlas. */
const INTERVALOS_SENAL = [0, 1, 2, 4, 8, 16];
export const NIVEL_DOMINADA = 3;

/**
 * Devuelve el nuevo estado del error tras responder, o undefined si no cambia.
 * Fallar: entra (o vuelve) a la lista. Acertar: solo cuenta si ya tocaba repasarla,
 * así los 3 aciertos necesarios caen en días distintos.
 */
export function errorTrasRespuesta(
  prev: ErrorItem | undefined,
  tipo: TipoItem,
  itemId: string,
  capitulo: string | null,
  correcta: boolean,
  ahora: Date
): ErrorItem | undefined {
  const iso = ahora.toISOString();
  if (!correcta) {
    return {
      tipo,
      item_id: itemId,
      capitulo,
      veces_fallada: (prev?.veces_fallada ?? 0) + 1,
      aciertos_seguidos: 0,
      ultima_falla: iso,
      proximo_repaso: iso,
      dominada: false,
      actualizado_en: iso
    };
  }
  if (!prev || prev.dominada) return undefined;
  if (new Date(prev.proximo_repaso).getTime() > ahora.getTime()) return undefined;
  const n = prev.aciertos_seguidos + 1;
  const dominada = n >= ACIERTOS_PARA_DOMINAR;
  return {
    ...prev,
    aciertos_seguidos: n,
    dominada,
    proximo_repaso: sumarDias(ahora, INTERVALOS_ERROR[Math.min(n, INTERVALOS_ERROR.length - 1)]).toISOString(),
    actualizado_en: iso
  };
}

export function senalTrasRespuesta(
  prev: ProgresoSenal | undefined,
  senalId: string,
  categoria: string | null,
  correcta: boolean,
  ahora: Date
): ProgresoSenal {
  const iso = ahora.toISOString();
  const base: ProgresoSenal = prev ?? {
    senal_id: senalId,
    categoria,
    vistas: 0,
    aciertos: 0,
    fallos: 0,
    nivel: 0,
    proximo_repaso: iso,
    actualizado_en: iso
  };
  const tocaba = new Date(base.proximo_repaso).getTime() <= ahora.getTime();
  const nivel = correcta ? (tocaba ? Math.min(5, base.nivel + 1) : base.nivel) : 0;
  return {
    ...base,
    vistas: base.vistas + 1,
    aciertos: base.aciertos + (correcta ? 1 : 0),
    fallos: base.fallos + (correcta ? 0 : 1),
    nivel,
    proximo_repaso: correcta && !tocaba ? base.proximo_repaso : sumarDias(ahora, INTERVALOS_SENAL[nivel]).toISOString(),
    actualizado_en: iso
  };
}

export const errorPendienteHoy = (e: ErrorItem, ahora = new Date()) =>
  !e.dominada && new Date(e.proximo_repaso).getTime() <= ahora.getTime();
