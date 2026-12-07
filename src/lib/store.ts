import { useSyncExternalStore } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase, supabaseConfigurado } from './supabase';
import {
  claveError,
  datosVacios,
  type ChecklistItem,
  type Datos,
  type ErrorItem,
  type Operacion,
  type Origen,
  type Perfil,
  type ProgresoSenal,
  type Respuesta,
  type Simulacro,
  type Tabla,
  type TipoItem
} from './tipos';
import { errorTrasRespuesta, senalTrasRespuesta } from './srs';
import { ahora, uuid } from './util';
import { olvidarRetorno } from './retorno';

export type EstadoSync = 'local' | 'al-dia' | 'sincronizando' | 'pendiente' | 'sin-conexion' | 'error';

export interface Estado {
  listo: boolean;
  usuario: { id: string; email: string | null } | null;
  modoInvitado: boolean;
  /** Entró con el enlace de «olvidé mi contraseña»: falta elegir la nueva. */
  recuperando: boolean;
  datos: Datos;
  pendientes: Operacion[];
  sync: EstadoSync;
  ultimaSync: string | null;
}

const INVITADO = 'invitado';
const kDatos = (uid: string) => `rutab:datos:${uid}`;
const kPend = (uid: string) => `rutab:pend:${uid}`;
const K_MODO_INVITADO = 'rutab:modo-invitado';
/** Perfil llenado sin cuenta, a la espera de la primera descarga para completar el de la cuenta. */
const K_PERFIL_INVITADO = 'rutab:perfil-invitado';

const ORDEN_TABLAS: Tabla[] = ['perfil', 'simulacros', 'respuestas', 'errores', 'progreso_senales', 'checklist_practico'];
const CONFLICTO: Record<Tabla, string> = {
  perfil: 'id',
  simulacros: 'id',
  respuestas: 'id',
  errores: 'user_id,tipo,item_id',
  progreso_senales: 'user_id,senal_id',
  checklist_practico: 'user_id,item_id'
};

/* ---------------- almacenamiento local ---------------- */

function leer<T>(clave: string, defecto: T): T {
  try {
    const raw = localStorage.getItem(clave);
    return raw ? (JSON.parse(raw) as T) : defecto;
  } catch {
    return defecto;
  }
}

function cargarDatos(uid: string): Datos {
  return { ...datosVacios(), ...leer<Partial<Datos>>(kDatos(uid), {}) };
}

let estado: Estado = {
  listo: false,
  usuario: null,
  modoInvitado: leer<boolean>(K_MODO_INVITADO, false),
  recuperando: false,
  datos: datosVacios(),
  pendientes: [],
  sync: 'local',
  ultimaSync: null
};

const oyentes = new Set<() => void>();
const suscribir = (f: () => void) => {
  oyentes.add(f);
  return () => oyentes.delete(f);
};
const obtener = () => estado;

function fijar(parcial: Partial<Estado>) {
  estado = { ...estado, ...parcial };
  oyentes.forEach((f) => f());
}

const uidActual = () => estado.usuario?.id ?? INVITADO;

function persistir() {
  try {
    const uid = uidActual();
    localStorage.setItem(kDatos(uid), JSON.stringify(estado.datos));
    localStorage.setItem(kPend(uid), JSON.stringify(estado.pendientes));
  } catch {
    /* almacenamiento lleno o bloqueado: seguimos en memoria */
  }
}

export function useEstado(): Estado {
  return useSyncExternalStore(suscribir, obtener);
}
export const leerEstado = obtener;

/* ---------------- cola de sincronización ---------------- */

function encolar(ops: Operacion[]) {
  if (!estado.usuario) return; // invitado: solo local
  const nuevas = estado.pendientes.filter((p) => !ops.some((o) => o.tabla === p.tabla && o.clave === p.clave));
  fijar({ pendientes: [...nuevas, ...ops], sync: navigator.onLine ? 'pendiente' : 'sin-conexion' });
  programarEnvio();
}

let temporizador: ReturnType<typeof setTimeout> | undefined;
function programarEnvio(ms = 900) {
  clearTimeout(temporizador);
  temporizador = setTimeout(() => void enviar(), ms);
}

let enviando = false;
export async function enviar(): Promise<void> {
  const usuario = estado.usuario;
  if (!usuario || enviando) return;
  if (estado.pendientes.length === 0) {
    fijar({ sync: 'al-dia' });
    return;
  }
  if (!navigator.onLine) {
    fijar({ sync: 'sin-conexion' });
    return;
  }
  enviando = true;
  fijar({ sync: 'sincronizando' });
  const lote = estado.pendientes.slice();
  try {
    for (const tabla of ORDEN_TABLAS) {
      const filas = lote
        .filter((o) => o.tabla === tabla)
        .map((o) => (tabla === 'perfil' ? { ...o.fila, id: usuario.id } : { ...o.fila, user_id: usuario.id }));
      if (filas.length === 0) continue;
      for (let i = 0; i < filas.length; i += 500) {
        const { error } = await supabase.from(tabla).upsert(filas.slice(i, i + 500), { onConflict: CONFLICTO[tabla] });
        if (error) throw error;
      }
    }
    const restantes = estado.pendientes.filter((p) => !lote.includes(p));
    fijar({ pendientes: restantes, sync: restantes.length ? 'pendiente' : 'al-dia', ultimaSync: ahora() });
    persistir();
    if (restantes.length) programarEnvio(300);
  } catch (e) {
    console.warn('[Ruta B] No se pudo sincronizar, se reintentará.', e);
    fijar({ sync: navigator.onLine ? 'error' : 'sin-conexion' });
    programarEnvio(30_000);
  } finally {
    enviando = false;
  }
}

/* ---------------- descarga desde Supabase ---------------- */

async function traerTodo<T>(tabla: Tabla): Promise<T[]> {
  const filas: T[] = [];
  for (let desde = 0; ; desde += 1000) {
    // Orden fijo: sin él, las páginas de 1.000 filas podrían repetir u omitir registros.
    let consulta = supabase.from(tabla).select('*');
    for (const columna of CONFLICTO[tabla].split(',')) consulta = consulta.order(columna);
    const { data, error } = await consulta.range(desde, desde + 999);
    if (error) throw error;
    filas.push(...((data ?? []) as T[]));
    if (!data || data.length < 1000) break;
  }
  return filas;
}

const masNuevo = (a?: string, b?: string) => (a ?? '') >= (b ?? '');

const unirPorId = <T extends { id: string }>(a: T[], b: T[]) => {
  const m = new Map<string, T>();
  [...b, ...a].forEach((x) => m.set(x.id, x));
  return [...m.values()];
};

/** Une dos registros por clave y deja el más reciente de cada una; si empatan, gana `a`. */
function unirRecientes<T extends { actualizado_en: string }>(a: Record<string, T>, b: Record<string, T>) {
  const r = { ...b };
  for (const [k, v] of Object.entries(a)) if (!r[k] || masNuevo(v.actualizado_en, r[k].actualizado_en)) r[k] = v;
  return r;
}

/** Une dos progresos sin perder nada. El perfil es el de `a`. */
function fusionar(a: Datos, b: Datos): Datos {
  return {
    perfil: a.perfil,
    respuestas: unirPorId(a.respuestas, b.respuestas).sort((x, y) => x.respondida_en.localeCompare(y.respondida_en)),
    simulacros: unirPorId(a.simulacros, b.simulacros).sort((x, y) => x.iniciado_en.localeCompare(y.iniciado_en)),
    errores: unirRecientes(a.errores, b.errores),
    senales: unirRecientes(a.senales, b.senales),
    checklist: unirRecientes(a.checklist, b.checklist)
  };
}

/** Rellena solo lo que falta en el perfil. */
function completarPerfil(p: Perfil, extra: Perfil): Perfil {
  const meta = datosVacios().perfil.meta_diaria_min;
  return {
    nombre: p.nombre || extra.nombre,
    fecha_objetivo: p.fecha_objetivo || extra.fecha_objetivo,
    meta_diaria_min: p.meta_diaria_min === meta ? extra.meta_diaria_min : p.meta_diaria_min
  };
}

const mismoPerfil = (a: Perfil, b: Perfil) =>
  a.nombre === b.nombre && a.fecha_objetivo === b.fecha_objetivo && a.meta_diaria_min === b.meta_diaria_min;

async function descargar() {
  const usuario = estado.usuario;
  if (!usuario || !navigator.onLine) return;
  fijar({ sync: 'sincronizando' });
  try {
    const [perfiles, sims, resps, errs, sens, checks] = await Promise.all([
      traerTodo<Perfil & { id: string }>('perfil'),
      traerTodo<Simulacro>('simulacros'),
      traerTodo<Respuesta>('respuestas'),
      traerTodo<ErrorItem>('errores'),
      traerTodo<ProgresoSenal>('progreso_senales'),
      traerTodo<ChecklistItem>('checklist_practico')
    ]);
    if (estado.usuario?.id !== usuario.id) return;
    const local = estado.datos;
    const pend = new Set(estado.pendientes.map((p) => `${p.tabla}|${p.clave}`));

    const perfilServidor = perfiles[0];
    const perfil: Perfil =
      perfilServidor && !pend.has('perfil|perfil')
        ? {
            nombre: perfilServidor.nombre,
            fecha_objetivo: perfilServidor.fecha_objetivo,
            meta_diaria_min: perfilServidor.meta_diaria_min
          }
        : local.perfil;

    const datos = fusionar(
      { ...local, perfil },
      {
        perfil,
        respuestas: resps.map(limpiar),
        simulacros: sims.map(limpiar),
        errores: Object.fromEntries(errs.map(limpiar).map((e) => [claveError(e.tipo, e.item_id), e])),
        senales: Object.fromEntries(sens.map(limpiar).map((s) => [s.senal_id, s])),
        checklist: Object.fromEntries(checks.map(limpiar).map((c) => [c.item_id, c]))
      }
    );
    // Lo que falta subir lleva la versión ya unida: así un dato viejo de este equipo no pisa uno más nuevo de otro.
    const pendientes = estado.pendientes.map((p) => {
      const unido =
        p.tabla === 'errores'
          ? datos.errores[p.clave]
          : p.tabla === 'progreso_senales'
            ? datos.senales[p.clave]
            : p.tabla === 'checklist_practico'
              ? datos.checklist[p.clave]
              : undefined;
      return unido ? { ...p, fila: { ...unido } } : p;
    });

    fijar({ datos, pendientes, sync: pendientes.length ? 'pendiente' : 'al-dia', ultimaSync: ahora() });
    persistir();

    const perfilInvitado = leer<Perfil | null>(K_PERFIL_INVITADO, null);
    if (perfilInvitado) {
      localStorage.removeItem(K_PERFIL_INVITADO);
      const completo = completarPerfil(perfil, perfilInvitado);
      if (!mismoPerfil(completo, perfil)) actualizarPerfil(completo);
    }
  } catch (e) {
    console.warn('[Ruta B] No se pudo descargar el progreso.', e);
    fijar({ sync: 'error' });
  }
}

/** Quita columnas propias del servidor (user_id, creado_en) antes de guardar en local. */
function limpiar<T>(fila: T): T {
  const copia = { ...(fila as Record<string, unknown>) };
  delete copia.user_id;
  delete copia.creado_en;
  return copia as T;
}

/* ---------------- sesión ---------------- */

function tieneDatos(d: Datos) {
  return (
    d.respuestas.length > 0 ||
    d.simulacros.length > 0 ||
    Object.keys(d.senales).length > 0 ||
    Object.keys(d.checklist).length > 0
  );
}

const unirOps = (previas: Operacion[], nuevas: Operacion[]) => [
  ...previas.filter((p) => !nuevas.some((n) => n.tabla === p.tabla && n.clave === p.clave)),
  ...nuevas
];

/** Operaciones para subir todo lo que hay en `d`, con los valores ya unidos de `unido`. */
function opsDe(d: Datos, unido: Datos): Operacion[] {
  return [
    ...d.simulacros.map((s) => ({ tabla: 'simulacros' as const, clave: s.id, fila: { ...s } })),
    ...d.respuestas.map((r) => ({ tabla: 'respuestas' as const, clave: r.id, fila: { ...r } })),
    ...Object.keys(d.errores).map((k) => ({ tabla: 'errores' as const, clave: k, fila: { ...unido.errores[k] } })),
    ...Object.keys(d.senales).map((k) => ({ tabla: 'progreso_senales' as const, clave: k, fila: { ...unido.senales[k] } })),
    ...Object.keys(d.checklist).map((k) => ({ tabla: 'checklist_practico' as const, clave: k, fila: { ...unido.checklist[k] } }))
  ];
}

function aplicarSesion(sesion: Session | null) {
  const id = sesion?.user.id ?? null;
  if (estado.listo && id === (estado.usuario?.id ?? null)) return;

  if (!id) {
    fijar({
      listo: true,
      usuario: null,
      datos: cargarDatos(INVITADO),
      pendientes: [],
      sync: 'local'
    });
    return;
  }

  olvidarRetorno(); // entró bien: lo que traía la dirección ya no importa
  let datos = cargarDatos(id);
  let pendientes = leer<Operacion[]>(kPend(id), []);

  // Si estudiaste sin cuenta en este dispositivo, ese avance pasa a tu cuenta.
  const invitado = cargarDatos(INVITADO);
  const perfilPropio = !mismoPerfil(invitado.perfil, datosVacios().perfil);
  if (perfilPropio) localStorage.setItem(K_PERFIL_INVITADO, JSON.stringify(invitado.perfil));
  if (tieneDatos(invitado)) {
    datos = fusionar(datos, invitado);
    pendientes = unirOps(pendientes, opsDe(invitado, datos));
  }
  if (perfilPropio || tieneDatos(invitado)) localStorage.removeItem(kDatos(INVITADO));

  fijar({
    listo: true,
    usuario: { id, email: sesion?.user.email ?? null },
    datos,
    pendientes,
    sync: pendientes.length ? 'pendiente' : 'al-dia'
  });
  persistir();
  void descargar().then(() => enviar());
}

// Se escucha desde la carga del módulo: el aviso llega apenas se canjea el enlace del correo.
if (supabaseConfigurado) {
  supabase.auth.onAuthStateChange((evento) => {
    if (evento === 'PASSWORD_RECOVERY') fijar({ recuperando: true });
    if (evento === 'SIGNED_OUT') fijar({ recuperando: false });
  });
}
export const terminarRecuperacion = () => fijar({ recuperando: false });

let iniciado = false;
export async function iniciar() {
  if (iniciado) return;
  iniciado = true;
  window.addEventListener('online', () => void descargar().then(() => enviar()));
  // Al volver a la app se trae lo que estudiaste en el otro dispositivo.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || !estado.usuario || estado.sync === 'sincronizando') return;
    if (estado.ultimaSync && Date.now() - new Date(estado.ultimaSync).getTime() < 60_000) return;
    void descargar().then(() => enviar());
  });
  window.addEventListener('offline', () => estado.usuario && fijar({ sync: 'sin-conexion' }));
  if (!supabaseConfigurado) {
    aplicarSesion(null);
    return;
  }
  supabase.auth.onAuthStateChange((_evento, sesion) => {
    // Diferido: la documentación de Supabase recomienda no llamar a la API dentro del callback.
    setTimeout(() => aplicarSesion(sesion), 0);
  });
  const { data } = await supabase.auth.getSession();
  aplicarSesion(data.session);
}

export function usarModoInvitado(activo: boolean) {
  try {
    localStorage.setItem(K_MODO_INVITADO, JSON.stringify(activo));
  } catch {
    /* sin almacenamiento */
  }
  fijar({ modoInvitado: activo });
}

/** Quita de este dispositivo lo guardado de una cuenta. */
function olvidarLocal(uid: string) {
  try {
    [kDatos(uid), kPend(uid), K_PERFIL_INVITADO].forEach((k) => localStorage.removeItem(k));
  } catch {
    /* sin almacenamiento */
  }
}

export async function cerrarSesion() {
  const uid = estado.usuario?.id;
  await enviar();
  // Si quedó algo sin subir (por ejemplo, sin internet), se conserva aquí para no perderlo.
  const todoSubido = estado.pendientes.length === 0;
  const { error } = await supabase.auth.signOut();
  if (uid && todoSubido && !error) olvidarLocal(uid);
  usarModoInvitado(false);
}

/** Borra para siempre la cuenta y su avance, en la nube y en este dispositivo. */
export async function borrarCuenta() {
  const uid = estado.usuario?.id;
  if (!uid) return;
  clearTimeout(temporizador);
  const { error } = await supabase.rpc('borrar_mi_cuenta');
  if (error) throw error;
  // La cuenta ya no existe: basta con cerrar la sesión de este dispositivo.
  await supabase.auth.signOut({ scope: 'local' });
  olvidarLocal(uid);
  try {
    localStorage.removeItem('rutab:ultimo-acceso');
  } catch {
    /* sin almacenamiento */
  }
  usarModoInvitado(false);
}

export const sincronizarAhora = () => descargar().then(() => enviar());

/* ---------------- acciones de estudio ---------------- */

function actualizarDatos(cambio: (d: Datos) => Datos, ops: Operacion[]) {
  fijar({ datos: cambio(estado.datos) });
  encolar(ops);
  persistir();
}

export interface NuevaRespuesta {
  tipo: TipoItem;
  item_id: string;
  capitulo?: string | null;
  respuesta_dada?: string | null;
  correcta: boolean;
  origen: Origen;
  simulacro_id?: string | null;
  tiempo_ms?: number | null;
}

function construirRespuesta(n: NuevaRespuesta, cuando: Date) {
  const r: Respuesta = {
    id: uuid(),
    tipo: n.tipo,
    item_id: n.item_id,
    capitulo: n.capitulo ?? null,
    respuesta_dada: n.respuesta_dada ?? null,
    correcta: n.correcta,
    origen: n.origen,
    simulacro_id: n.simulacro_id ?? null,
    tiempo_ms: n.tiempo_ms ?? null,
    respondida_en: cuando.toISOString()
  };
  return r;
}

/** Registra una o varias respuestas y actualiza errores y tarjetas de señales. */
export function registrarRespuestas(nuevas: NuevaRespuesta[], simulacro?: Simulacro) {
  const cuando = new Date();
  const d = estado.datos;
  const errores = { ...d.errores };
  const senales = { ...d.senales };
  const respuestas: Respuesta[] = [];
  const ops: Operacion[] = [];

  if (simulacro) ops.push({ tabla: 'simulacros', clave: simulacro.id, fila: { ...simulacro } });

  for (const n of nuevas) {
    const r = construirRespuesta(n, cuando);
    respuestas.push(r);
    ops.push({ tabla: 'respuestas', clave: r.id, fila: { ...r } });

    const k = claveError(n.tipo, n.item_id);
    const err = errorTrasRespuesta(errores[k], n.tipo, n.item_id, r.capitulo, n.correcta, cuando);
    if (err) {
      errores[k] = err;
      ops.push({ tabla: 'errores', clave: k, fila: { ...err } });
    }
    if (n.tipo === 'senal') {
      const s = senalTrasRespuesta(senales[n.item_id], n.item_id, r.capitulo, n.correcta, cuando);
      senales[n.item_id] = s;
      ops.push({ tabla: 'progreso_senales', clave: n.item_id, fila: { ...s } });
    }
  }

  actualizarDatos(
    (datos) => ({
      ...datos,
      respuestas: [...datos.respuestas, ...respuestas],
      simulacros: simulacro ? [...datos.simulacros, simulacro] : datos.simulacros,
      errores,
      senales
    }),
    ops
  );
  return respuestas;
}

export const registrarRespuesta = (n: NuevaRespuesta) => registrarRespuestas([n])[0];

export function marcarChecklist(itemId: string, completado: boolean, nota?: string | null) {
  const previo = estado.datos.checklist[itemId];
  const item: ChecklistItem = {
    item_id: itemId,
    completado,
    nota: nota === undefined ? (previo?.nota ?? null) : nota,
    actualizado_en: ahora()
  };
  actualizarDatos((d) => ({ ...d, checklist: { ...d.checklist, [itemId]: item } }), [
    { tabla: 'checklist_practico', clave: itemId, fila: { ...item } }
  ]);
}

export function actualizarPerfil(cambio: Partial<Perfil>) {
  const perfil = { ...estado.datos.perfil, ...cambio };
  actualizarDatos((d) => ({ ...d, perfil }), [{ tabla: 'perfil', clave: 'perfil', fila: { ...perfil } }]);
}

/** Marca un error como dominado a mano (por ejemplo, si la pregunta ya está clara). */
export function descartarError(tipo: TipoItem, itemId: string) {
  const k = claveError(tipo, itemId);
  const e = estado.datos.errores[k];
  if (!e) return;
  const nuevo = { ...e, dominada: true, actualizado_en: ahora() };
  actualizarDatos((d) => ({ ...d, errores: { ...d.errores, [k]: nuevo } }), [
    { tabla: 'errores', clave: k, fila: { ...nuevo } }
  ]);
}

/** Suma un respaldo al progreso actual (no borra nada). Devuelve cuántas respuestas y simulacros nuevos trajo. */
export function importarRespaldo(texto: string) {
  const invalido = () => new Error('El archivo no es un respaldo de Ruta B.');
  let d: Partial<Datos> | undefined;
  try {
    d = (JSON.parse(texto) as { datos?: Partial<Datos> } | null)?.datos;
  } catch {
    throw invalido();
  }
  const esObjeto = (x: unknown) => typeof x === 'object' && x !== null && !Array.isArray(x);
  const filas = (x: unknown) => Array.isArray(x) && x.every((f) => esObjeto(f) && typeof f.id === 'string');
  const registros = (x: unknown) =>
    esObjeto(x) && Object.values(x as object).every((f) => esObjeto(f) && typeof f.actualizado_en === 'string');
  if (
    !d ||
    !esObjeto(d.perfil) ||
    !filas(d.respuestas) ||
    !filas(d.simulacros) ||
    !d.respuestas!.every((r) => typeof r.respondida_en === 'string') ||
    !d.simulacros!.every((s) => typeof s.iniciado_en === 'string' && Array.isArray(s.detalle)) ||
    ![d.errores, d.senales, d.checklist].every(registros)
  )
    throw invalido();
  const respaldo = { ...datosVacios(), ...d } as Datos;
  const antes = estado.datos;
  const unido = fusionar(antes, respaldo);
  unido.perfil = completarPerfil(antes.perfil, { ...datosVacios().perfil, ...respaldo.perfil });
  const ops = opsDe(respaldo, unido);
  if (!mismoPerfil(unido.perfil, antes.perfil)) ops.push({ tabla: 'perfil', clave: 'perfil', fila: { ...unido.perfil } });
  actualizarDatos(() => unido, ops);
  return {
    respuestas: unido.respuestas.length - antes.respuestas.length,
    simulacros: unido.simulacros.length - antes.simulacros.length
  };
}

/** Exporta todo tu progreso como archivo JSON (respaldo manual). */
export function exportarRespaldo() {
  const blob = new Blob([JSON.stringify({ version: 1, exportado: ahora(), datos: estado.datos }, null, 2)], {
    type: 'application/json'
  });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `ruta-b-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}
