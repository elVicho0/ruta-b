export type TipoItem = 'pregunta' | 'senal';
export type Origen = 'practica' | 'simulacro' | 'repaso' | 'senales';

export interface Respuesta {
  id: string;
  tipo: TipoItem;
  item_id: string;
  capitulo: string | null;
  respuesta_dada: string | null;
  correcta: boolean;
  origen: Origen;
  simulacro_id: string | null;
  tiempo_ms: number | null;
  respondida_en: string;
}

export interface ErrorItem {
  tipo: TipoItem;
  item_id: string;
  capitulo: string | null;
  veces_fallada: number;
  aciertos_seguidos: number;
  ultima_falla: string;
  proximo_repaso: string;
  dominada: boolean;
  actualizado_en: string;
}

export interface DetalleSimulacro {
  pregunta_id: string;
  elegidas: number[];
  correcta: boolean;
  puntos: number;
  vale?: number;
}

export interface Simulacro {
  id: string;
  iniciado_en: string;
  terminado_en: string | null;
  duracion_seg: number | null;
  puntaje: number | null;
  puntaje_max: number;
  aprobado: boolean | null;
  detalle: DetalleSimulacro[];
}

export interface ProgresoSenal {
  senal_id: string;
  categoria: string | null;
  vistas: number;
  aciertos: number;
  fallos: number;
  nivel: number;
  proximo_repaso: string;
  actualizado_en: string;
}

export interface ChecklistItem {
  item_id: string;
  completado: boolean;
  nota: string | null;
  actualizado_en: string;
}

export interface Perfil {
  nombre: string | null;
  fecha_objetivo: string | null;
  meta_diaria_min: number;
}

export interface Datos {
  perfil: Perfil;
  respuestas: Respuesta[];
  errores: Record<string, ErrorItem>;
  simulacros: Simulacro[];
  senales: Record<string, ProgresoSenal>;
  checklist: Record<string, ChecklistItem>;
}

export type Tabla = 'perfil' | 'simulacros' | 'respuestas' | 'errores' | 'progreso_senales' | 'checklist_practico';

export interface Operacion {
  tabla: Tabla;
  clave: string;
  fila: Record<string, unknown>;
}

export const claveError = (tipo: TipoItem, id: string) => `${tipo}:${id}`;

export const datosVacios = (): Datos => ({
  perfil: { nombre: null, fecha_objetivo: null, meta_diaria_min: 30 },
  respuestas: [],
  errores: {},
  simulacros: [],
  senales: {},
  checklist: {}
});
