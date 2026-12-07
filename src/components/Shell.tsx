import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useEstado, sincronizarAhora, type EstadoSync } from '../lib/store';
import { erroresParaHoy } from '../lib/metricas';
import { Logo, Nombre } from './Logo';
import { useDialogo } from '../lib/useDialogo';
import {
  IcAjustes,
  IcBuscar,
  IcCalculo,
  IcCronometro,
  IcDocumento,
  IcError,
  IcInicio,
  IcLibro,
  IcLuna,
  IcMas,
  IcNube,
  IcNubeOff,
  IcPregunta,
  IcReflejos,
  IcSenal,
  IcSol,
  IcSync,
  IcVolante
} from './Iconos';

interface ItemNav {
  a: string;
  texto: string;
  corto?: string;
  icono: (p: { className?: string }) => ReactNode;
  grupo: 'Estudio' | 'Exámenes' | 'Cuenta';
}

const ITEMS: ItemNav[] = [
  { a: '/', texto: 'Inicio', icono: IcInicio, grupo: 'Estudio' },
  { a: '/contenido', texto: 'Contenido', icono: IcLibro, grupo: 'Estudio' },
  { a: '/preguntas', texto: 'Preguntas', icono: IcPregunta, grupo: 'Estudio' },
  { a: '/calculo', texto: 'Cálculo', icono: IcCalculo, grupo: 'Estudio' },
  { a: '/senales', texto: 'Señales', icono: IcSenal, grupo: 'Estudio' },
  { a: '/errores', texto: 'Mis errores', corto: 'Errores', icono: IcError, grupo: 'Estudio' },
  { a: '/simulacro', texto: 'Simulacro teórico', corto: 'Simulacro', icono: IcCronometro, grupo: 'Exámenes' },
  { a: '/practico', texto: 'Examen práctico', corto: 'Práctico', icono: IcVolante, grupo: 'Exámenes' },
  { a: '/psicotecnico', texto: 'Práctica psicotécnica', corto: 'Reflejos', icono: IcReflejos, grupo: 'Exámenes' },
  { a: '/tramite', texto: 'Psicotécnico y trámite', corto: 'Trámite', icono: IcDocumento, grupo: 'Exámenes' },
  { a: '/ajustes', texto: 'Ajustes y cuenta', corto: 'Ajustes', icono: IcAjustes, grupo: 'Cuenta' }
];

const INFERIOR = ['/', '/preguntas', '/senales', '/errores'];

export function Marca({ compacta = false }: { compacta?: boolean }) {
  return (
    <NavLink to="/" className="marca" aria-label="Ruta B, ir al inicio">
      <Logo />
      {!compacta && <Nombre />}
    </NavLink>
  );
}

const TEXTO_SYNC: Record<EstadoSync, string> = {
  local: 'Solo en este dispositivo',
  'al-dia': 'Progreso sincronizado',
  sincronizando: 'Sincronizando…',
  pendiente: 'Cambios por subir',
  'sin-conexion': 'Sin conexión · se subirá luego',
  error: 'Error al sincronizar · reintentando'
};

export function EstadoNube({ compacto = false }: { compacto?: boolean }) {
  const { sync, usuario } = useEstado();
  const nav = useNavigate();
  const Icono = sync === 'sin-conexion' || sync === 'local' ? IcNubeOff : sync === 'sincronizando' ? IcSync : IcNube;
  const color =
    sync === 'al-dia' ? 'var(--ok)' : sync === 'error' ? 'var(--mal)' : sync === 'local' ? 'var(--tinta-3)' : 'var(--senal)';
  return (
    <button
      type="button"
      className="estado-nube"
      onClick={() => (usuario ? void sincronizarAhora() : nav('/ajustes'))}
      title={usuario ? 'Sincronizar ahora' : 'Inicia sesión para sincronizar entre dispositivos'}
      aria-live="polite"
    >
      <Icono className={sync === 'sincronizando' ? 'girando' : undefined} style={{ color }} />
      {!compacto && <span>{TEXTO_SYNC[sync]}</span>}
      {compacto && <span className="sr-only">{TEXTO_SYNC[sync]}</span>}
    </button>
  );
}

type Tema = 'dark' | 'light';
/* Un solo tema compartido: el botón del menú y el de Ajustes siempre coinciden. */
const oyentesTema = new Set<() => void>();
const leerTema = (): Tema => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
const pintarBarra = (tema: Tema) =>
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', tema === 'light' ? '#f1efe8' : '#101215');
const suscribirTema = (f: () => void) => {
  oyentesTema.add(f);
  return () => void oyentesTema.delete(f);
};
function cambiarTema(tema: Tema) {
  document.documentElement.dataset.theme = tema;
  pintarBarra(tema);
  try {
    localStorage.setItem('rutab:tema', tema);
  } catch {
    /* sin almacenamiento */
  }
  oyentesTema.forEach((f) => f());
}

export function useTema() {
  const tema = useSyncExternalStore(suscribirTema, leerTema);
  useEffect(() => {
    pintarBarra(tema);
  }, [tema]);
  return [tema, cambiarTema] as const;
}

export function BotonTema() {
  const [tema, setTema] = useTema();
  return (
    <button
      type="button"
      className="btn btn-fantasma btn-icono"
      onClick={() => setTema(tema === 'dark' ? 'light' : 'dark')}
      aria-label={tema === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
    >
      {tema === 'dark' ? <IcSol /> : <IcLuna />}
    </button>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const { datos } = useEstado();
  const pendientes = erroresParaHoy(datos).length;
  const [hojaAbierta, setHojaAbierta] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setHojaAbierta(false);
    window.scrollTo({ top: 0 });
  }, [pathname]);

  const activo = (a: string) => (a === '/' ? pathname === '/' : pathname.startsWith(a));
  const enMas = ITEMS.some((i) => !INFERIOR.includes(i.a) && activo(i.a));

  return (
    <div className="app">
      <a
        href="#principal"
        className="saltar"
        onClick={(e) => {
          // Con HashRouter un ancla cambiaría la ruta: movemos el foco a mano
          e.preventDefault();
          document.getElementById('principal')?.focus();
        }}
      >
        Saltar al contenido
      </a>

      <aside className="nav-lateral" aria-label="Navegación principal">
        <Marca />
        <NavLink to="/buscar" className={({ isActive }) => `nav-item nav-buscar${isActive ? ' activo' : ''}`}>
          <IcBuscar />
          <span>Buscar</span>
        </NavLink>
        {(['Estudio', 'Exámenes', 'Cuenta'] as const).map((g) => (
          <nav key={g} aria-label={g}>
            <div className="nav-grupo">{g}</div>
            {ITEMS.filter((i) => i.grupo === g).map((i) => (
              <NavLink key={i.a} to={i.a} end={i.a === '/'} className={({ isActive }) => `nav-item${isActive ? ' activo' : ''}`}>
                <i.icono />
                <span>{i.texto}</span>
                {i.a === '/errores' && pendientes > 0 && (
                  <span className="contador" aria-label={`${pendientes} para repasar hoy`}>
                    {pendientes}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        ))}
        <div className="nav-pie">
          <div className="linea-pista" aria-hidden="true" />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <EstadoNube />
            <BotonTema />
          </div>
        </div>
      </aside>

      <div>
        <header className="barra-movil">
          <Marca />
          <span className="barra-movil-acciones">
            <NavLink to="/buscar" className="estado-nube" aria-label="Buscar">
              <IcBuscar />
            </NavLink>
            <EstadoNube compacto />
          </span>
        </header>
        <main id="principal" className="contenido" tabIndex={-1}>
          {children}
        </main>
      </div>

      <nav className="nav-inferior" aria-label="Navegación">
        {INFERIOR.map((a) => {
          const i = ITEMS.find((x) => x.a === a)!;
          const on = activo(a);
          return (
            <NavLink key={a} to={a} end={a === '/'} className={on ? 'activo' : undefined} aria-current={on ? 'page' : undefined}>
              {on && <motion.span layoutId="pildora-nav" className="pildora" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
              <i.icono />
              <span>{i.corto ?? i.texto}</span>
              {a === '/errores' && pendientes > 0 && <span className="punto" aria-hidden="true" />}
            </NavLink>
          );
        })}
        <button type="button" className={enMas ? 'activo' : undefined} onClick={() => setHojaAbierta(true)} aria-haspopup="dialog" aria-expanded={hojaAbierta}>
          {enMas && <motion.span layoutId="pildora-nav" className="pildora" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
          <IcMas />
          <span>Más</span>
        </button>
      </nav>

      <AnimatePresence>
        {hojaAbierta && (
          <>
            <motion.div
              className="hoja-fondo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setHojaAbierta(false)}
            />
            <HojaMas cerrar={() => setHojaAbierta(false)} />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function HojaMas({ cerrar }: { cerrar: () => void }) {
  const ref = useDialogo<HTMLDivElement>(cerrar);
  return (
    <motion.div
      ref={ref}
      tabIndex={-1}
      className="hoja"
      role="dialog"
      aria-modal="true"
      aria-label="Más secciones"
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 420, damping: 40 }}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 0.6 }}
      onDragEnd={(_, info) => info.offset.y > 80 && cerrar()}
    >
      <div className="hoja-asa" aria-hidden="true" />
      {ITEMS.filter((i) => !INFERIOR.includes(i.a)).map((i) => (
        <NavLink key={i.a} to={i.a} className={({ isActive }) => `nav-item${isActive ? ' activo' : ''}`}>
          <i.icono />
          <span>{i.texto}</span>
        </NavLink>
      ))}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10 }}>
        <EstadoNube />
        <BotonTema />
      </div>
    </motion.div>
  );
}
