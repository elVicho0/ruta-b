import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { actualizarPerfil, borrarCuenta, cerrarSesion, exportarRespaldo, importarRespaldo, sincronizarAhora, useEstado, usarModoInvitado } from '../lib/store';
import { fmtFecha, plural } from '../lib/util';
import { EstadoNube, useTema } from '../components/Shell';
import { IcDescarga, IcLuna, IcSalir, IcSol, IcSync } from '../components/Iconos';

export default function Ajustes() {
  const { datos, usuario, ultimaSync, pendientes } = useEstado();
  const [tema, setTema] = useTema();
  const [nombre, setNombre] = useState(datos.perfil.nombre ?? '');
  const [fecha, setFecha] = useState(datos.perfil.fecha_objetivo ?? '');
  const [meta, setMeta] = useState(datos.perfil.meta_diaria_min);
  const [guardado, setGuardado] = useState(false);

  // Si el perfil llega de la nube con esta página abierta, el formulario se pone al día.
  useEffect(() => {
    setNombre(datos.perfil.nombre ?? '');
    setFecha(datos.perfil.fecha_objetivo ?? '');
    setMeta(datos.perfil.meta_diaria_min);
  }, [datos.perfil.nombre, datos.perfil.fecha_objetivo, datos.perfil.meta_diaria_min]);

  const guardar = (e: React.FormEvent) => {
    e.preventDefault();
    actualizarPerfil({ nombre: nombre.trim() || null, fecha_objetivo: fecha || null, meta_diaria_min: meta });
    setGuardado(true);
    setTimeout(() => setGuardado(false), 2000);
  };

  return (
    <div className="pagina ajustes">
      <header className="encabezado">
        <span className="antetitulo">Tu cuenta</span>
        <h1>Ajustes</h1>
      </header>

      <form className="tarjeta grid" onSubmit={guardar} aria-labelledby="t-perfil">
        <h2 id="t-perfil" className="tarjeta-titulo">Perfil y meta</h2>
        <div className="grid grid-2">
          <div className="campo">
            <label htmlFor="nombre">Cómo te llamamos</label>
            <input id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="given-name" maxLength={40} />
          </div>
          <div className="campo">
            <label htmlFor="fecha">Fecha de tu examen</label>
            <input id="fecha" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
            <span className="ayuda">Activa la cuenta regresiva del inicio.</span>
          </div>
        </div>
        <div className="campo">
          <label htmlFor="meta">Meta diaria: {meta} minutos</label>
          <input id="meta" type="range" min={10} max={120} step={5} value={meta} onChange={(e) => setMeta(Number(e.target.value))} className="rango" />
          <span className="ayuda">Cuenta el tiempo respondiendo preguntas, señales y simulacros. Lo ves en el inicio.</span>
        </div>
        <div className="fila-botones">
          <button type="submit" className="btn btn-primario">
            {guardado ? '✓ Guardado' : 'Guardar'}
          </button>
        </div>
      </form>

      <section className="tarjeta grid" aria-labelledby="t-apariencia">
        <h2 id="t-apariencia" className="tarjeta-titulo">Apariencia</h2>
        <div className="segmentado" role="radiogroup" aria-label="Tema">
          <button type="button" role="radio" aria-checked={tema === 'dark'} onClick={() => setTema('dark')}>
            <IcLuna /> Oscuro
          </button>
          <button type="button" role="radio" aria-checked={tema === 'light'} onClick={() => setTema('light')}>
            <IcSol /> Claro
          </button>
        </div>
      </section>

      <section className="tarjeta grid" aria-labelledby="t-sync">
        <h2 id="t-sync" className="tarjeta-titulo">Progreso y sincronización</h2>
        {usuario ? (
          <>
            <p>
              Sesión iniciada como <strong>{usuario.email}</strong>. Tu progreso se guarda en este dispositivo y se sincroniza con tu
              cuenta, así lo ves igual en el celular y en el PC.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <EstadoNube />
              <span className="atenuado" style={{ fontSize: '0.85rem' }}>
                {ultimaSync ? `Última sincronización: ${fmtFecha(ultimaSync, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}` : ''}
                {pendientes.length ? ` · ${pendientes.length} cambios por subir` : ''}
              </span>
            </div>
            <div className="fila-botones">
              <button type="button" className="btn btn-fantasma" onClick={() => void sincronizarAhora()}>
                <IcSync /> Sincronizar ahora
              </button>
              <button type="button" className="btn btn-fantasma" onClick={exportarRespaldo}>
                <IcDescarga /> Descargar respaldo
              </button>
              <Restaurar />
              <Link to="/clave" className="btn btn-fantasma">
                Cambiar contraseña
              </Link>
              <button type="button" className="btn btn-peligro" onClick={() => void cerrarSesion()}>
                <IcSalir /> Cerrar sesión
              </button>
            </div>
          </>
        ) : (
          <>
            <p>
              Estás usando Ruta B <strong>sin cuenta</strong>: tu progreso solo queda en este dispositivo. Crea una cuenta para
              sincronizarlo con tu celular y tu PC; lo que ya estudiaste se sube automáticamente.
            </p>
            <div className="fila-botones">
              <Link to="/acceso" className="btn btn-primario" onClick={() => usarModoInvitado(false)}>
                Crear cuenta o iniciar sesión
              </Link>
              <button type="button" className="btn btn-fantasma" onClick={exportarRespaldo}>
                <IcDescarga /> Descargar respaldo
              </button>
              <Restaurar />
            </div>
          </>
        )}
      </section>

      {usuario && <BorrarCuenta />}

      <section className="tarjeta grid" aria-labelledby="t-acerca">
        <h2 id="t-acerca" className="tarjeta-titulo">Sobre el contenido</h2>
        <p className="atenuado">
          Ruta B es una herramienta de estudio independiente, no un sitio oficial. Los resúmenes y preguntas son propios, basados en el Libro para la Conducción
          en Chile (CONASET) y la Ley de Tránsito 18.290; el banco oficial del examen es confidencial. Ante cualquier diferencia, manda el
          libro oficial, disponible gratis en conaset.cl.
        </p>
        <Link to="/privacidad" className="enlace">
          Privacidad y condiciones
        </Link>
      </section>
    </div>
  );
}

/** Borrar la cuenta no se puede deshacer: pide escribir una palabra antes. */
function BorrarCuenta() {
  const [abierto, setAbierto] = useState(false);
  const [palabra, setPalabra] = useState('');
  const [borrando, setBorrando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const borrar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (palabra.trim().toUpperCase() !== 'BORRAR') {
      setError('Escribe BORRAR para confirmar.');
      return;
    }
    setError(null);
    setBorrando(true);
    try {
      await borrarCuenta();
    } catch {
      setError('No se pudo borrar la cuenta. Revisa tu conexión e inténtalo de nuevo.');
      setBorrando(false);
    }
  };

  return (
    <section className="tarjeta grid" aria-labelledby="t-borrar">
      <h2 id="t-borrar" className="tarjeta-titulo">Borrar mi cuenta</h2>
      <p className="atenuado">
        Se borran tu cuenta, tu perfil y todo tu avance, en la nube y en este dispositivo. No se puede deshacer. Si quieres conservar una copia,
        descarga antes tu respaldo.
      </p>
      {!abierto ? (
        <div className="fila-botones">
          <button type="button" className="btn btn-peligro" onClick={() => setAbierto(true)}>
            Borrar mi cuenta
          </button>
        </div>
      ) : (
        <form className="grid" style={{ gap: 14 }} onSubmit={(e) => void borrar(e)}>
          <div className="campo">
            <label htmlFor="confirmar-borrado">Escribe BORRAR para confirmar</label>
            <input
              id="confirmar-borrado"
              autoFocus
              autoComplete="off"
              autoCapitalize="characters"
              value={palabra}
              onChange={(e) => setPalabra(e.target.value)}
            />
          </div>
          {error && (
            <p className="aviso aviso-mal" role="alert">
              {error}
            </p>
          )}
          <div className="fila-botones">
            <button type="submit" className="btn btn-peligro" disabled={borrando}>
              {borrando ? 'Borrando…' : 'Borrar para siempre'}
            </button>
            <button
              type="button"
              className="btn btn-fantasma"
              disabled={borrando}
              onClick={() => {
                setAbierto(false);
                setPalabra('');
                setError(null);
              }}
            >
              Cancelar
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

/** Recupera un respaldo descargado antes. Se suma a lo que ya hay: no borra nada. */
function Restaurar() {
  const archivo = useRef<HTMLInputElement>(null);
  const [mensaje, setMensaje] = useState<string | null>(null);
  const elegir = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    try {
      const r = importarRespaldo(await f.text());
      setMensaje(
        r.respuestas || r.simulacros
          ? `Respaldo sumado: ${plural(r.respuestas, 'respuesta nueva', 'respuestas nuevas')} y ${plural(r.simulacros, 'simulacro nuevo', 'simulacros nuevos')}.`
          : 'Respaldo leído: ya tenías todas esas respuestas y simulacros.'
      );
    } catch (err) {
      setMensaje(err instanceof Error ? err.message : 'No se pudo leer el archivo.');
    }
  };
  return (
    <>
      <button type="button" className="btn btn-fantasma" onClick={() => archivo.current?.click()}>
        Restaurar respaldo
      </button>
      <input ref={archivo} type="file" accept="application/json,.json" hidden onChange={(e) => void elegir(e)} />
      {mensaje && (
        <p className="atenuado" role="status" style={{ flexBasis: '100%', fontSize: '0.85rem' }}>
          {mensaje}
        </p>
      )}
    </>
  );
}
