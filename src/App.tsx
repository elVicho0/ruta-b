import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { iniciar, useEstado } from './lib/store';
import { Salvavidas } from './components/Salvavidas';
import { Shell } from './components/Shell';
import Inicio from './pages/Inicio';

const Contenido = lazy(() => import('./pages/Contenido'));
const Capitulo = lazy(() => import('./pages/Capitulo'));
const Preguntas = lazy(() => import('./pages/Preguntas'));
const Sesion = lazy(() => import('./pages/Sesion'));
const Simulacro = lazy(() => import('./pages/Simulacro'));
const SenalesInicio = lazy(() => import('./pages/Senales').then((m) => ({ default: m.SenalesInicio })));
const SenalesCategoria = lazy(() => import('./pages/Senales').then((m) => ({ default: m.SenalesCategoria })));
const Tarjetas = lazy(() => import('./pages/Tarjetas'));
const Errores = lazy(() => import('./pages/Errores'));
const Practico = lazy(() => import('./pages/Practico'));
const Tramite = lazy(() => import('./pages/Tramite'));
const Calculo = lazy(() => import('./pages/Calculo'));
const Psicotecnico = lazy(() => import('./pages/Psicotecnico'));
const Buscar = lazy(() => import('./pages/Buscar'));
const NuevaClave = lazy(() => import('./pages/NuevaClave'));
const Ajustes = lazy(() => import('./pages/Ajustes'));
const Acceso = lazy(() => import('./pages/Acceso'));
const Privacidad = lazy(() => import('./pages/Privacidad'));

function Cargando() {
  return (
    <div className="cargando" role="status" aria-label="Cargando">
      <span className="cargando-linea" />
    </div>
  );
}

function Rutas() {
  const { listo, usuario, modoInvitado, recuperando } = useEstado();
  const { pathname } = useLocation();

  if (!listo) return <Cargando />;

  // Pública: también se lee sin cuenta.
  if (pathname === '/privacidad') {
    return (
      <Suspense fallback={<Cargando />}>
        <Privacidad />
      </Suspense>
    );
  }

  // Llegó desde el correo de recuperación, o quiere cambiar su contraseña desde Ajustes.
  if (usuario && (recuperando || pathname === '/clave')) {
    return (
      <Suspense fallback={<Cargando />}>
        <NuevaClave />
      </Suspense>
    );
  }

  const autenticado = Boolean(usuario) || modoInvitado;
  if (!autenticado && pathname !== '/acceso') return <Navigate to="/acceso" replace />;
  if (pathname === '/acceso') {
    if (usuario) return <Navigate to="/" replace />;
    return (
      <Suspense fallback={<Cargando />}>
        <Acceso />
      </Suspense>
    );
  }

  return (
    <Shell>
      <Suspense fallback={<Cargando />}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/contenido" element={<Contenido />} />
          <Route path="/contenido/:id" element={<Capitulo />} />
          <Route path="/preguntas" element={<Preguntas />} />
          <Route path="/preguntas/practica" element={<Sesion />} />
          <Route path="/calculo" element={<Calculo />} />
          <Route path="/psicotecnico" element={<Psicotecnico />} />
          <Route path="/buscar" element={<Buscar />} />
          <Route path="/simulacro" element={<Simulacro />} />
          <Route path="/simulacro/:id" element={<Simulacro />} />
          <Route path="/senales" element={<SenalesInicio />} />
          <Route path="/senales/estudio" element={<Tarjetas />} />
          <Route path="/senales/quiz" element={<Sesion />} />
          <Route path="/senales/:cat" element={<SenalesCategoria />} />
          <Route path="/errores" element={<Errores />} />
          <Route path="/errores/repaso" element={<Sesion />} />
          <Route path="/practico" element={<Practico />} />
          <Route path="/tramite" element={<Tramite />} />
          <Route path="/ajustes" element={<Ajustes />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Shell>
  );
}

export default function App() {
  useEffect(() => {
    void iniciar();
  }, []);
  return (
    <Salvavidas>
      <MotionConfig reducedMotion="user">
        <HashRouter>
          <Rutas />
        </HashRouter>
      </MotionConfig>
    </Salvavidas>
  );
}
