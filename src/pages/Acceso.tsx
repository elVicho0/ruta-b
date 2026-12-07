import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { accesoConCorreo, supabase, supabaseConfigurado } from '../lib/supabase';
import { CLAVE_MINIMA, retornoAuth, traducirAuth } from '../lib/retorno';
import { Logo, Nombre } from '../components/Logo';
import { RetoSenales, yaJugo } from '../components/RetoSenales';
import { IcFlecha, IcAlerta } from '../components/Iconos';

type Modo = 'entrar' | 'registro' | 'recuperar' | 'codigo';
type Via = 'google' | 'correo';

/** Solo recuerda con qué botón se entró la última vez en este dispositivo, nunca el correo. */
const K_VIA = 'rutab:ultimo-acceso';
const leerVia = (): Via | null => {
  try {
    const v = localStorage.getItem(K_VIA);
    return v === 'google' || v === 'correo' ? v : null;
  } catch {
    return null;
  }
};
const recordarVia = (v: Via) => {
  try {
    localStorage.setItem(K_VIA, v);
  } catch {
    /* sin almacenamiento: no se recuerda */
  }
};

/** Segundos antes de poder pedir otro código: es el mínimo que exige Supabase entre correos. */
const ESPERA_CODIGO = 60;

const TITULOS: Record<Modo, [string, string]> = {
  entrar: ['Hola de nuevo', 'Sigue justo donde quedaste.'],
  registro: ['Empieza tu ruta', 'Tu avance se guarda y te sigue del celular al PC.'],
  recuperar: ['Recupera tu contraseña', 'Escribe tu correo y te enviaremos un código para elegir una nueva.'],
  codigo: ['Escribe el código', 'Cópialo del correo que te llegue.']
};

export default function Acceso() {
  const [via] = useState(leerVia);
  const [jugado] = useState(yaJugo);
  const [modo, setModo] = useState<Modo>(via ? 'entrar' : 'registro');
  const [conCorreo, setConCorreo] = useState(accesoConCorreo && via === 'correo');
  const [ver, setVer] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const campoCorreo = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState('');
  const [clave, setClave] = useState('');
  const [codigo, setCodigo] = useState('');
  const [espera, setEspera] = useState(0);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const nav = useNavigate();
  const [googleActivo, setGoogleActivo] = useState<boolean | null>(null);

  useEffect(() => {
    // Problema al volver desde Google o desde un enlace del correo.
    const retorno = retornoAuth();
    if (retorno) {
      setError(retorno.mensaje);
      if (retorno.enlaceVencido && accesoConCorreo) {
        setModo('recuperar');
        setConCorreo(true);
      }
    }
    if (!supabaseConfigurado) return;
    // Consulta pública: indica si el proveedor Google está habilitado en el proyecto.
    const url = import.meta.env.VITE_SUPABASE_URL as string;
    const key = import.meta.env.VITE_SUPABASE_KEY as string;
    fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } })
      .then((r) => r.json())
      .then((s) => setGoogleActivo(Boolean(s?.external?.google)))
      .catch(() => setGoogleActivo(null));
  }, []);

  useEffect(() => {
    if (!espera) return;
    const t = setTimeout(() => setEspera(espera - 1), 1000);
    return () => clearTimeout(t);
  }, [espera]);

  const cambiarModo = (m: Modo) => {
    setModo(m);
    setCodigo('');
    setError(null);
    setAviso(null);
  };

  // En PC el panel ya está al lado del juego: solo se mueve la página si no cabe.
  const mostrarPanel = () =>
    panel.current?.scrollIntoView({ block: window.matchMedia('(min-width: 900px)').matches ? 'nearest' : 'start', behavior: 'smooth' });

  /** Abre el formulario y lleva a la persona hasta él (en el celular está más abajo). */
  const abrirCorreo = (m: Modo) => {
    cambiarModo(m);
    setConCorreo(true);
    requestAnimationFrame(() => {
      campoCorreo.current?.focus({ preventScroll: true });
      mostrarPanel();
    });
  };
  const irAlPanel = (m: Modo) => {
    cambiarModo(m);
    panel.current?.focus({ preventScroll: true });
    mostrarPanel();
  };

  const entrarConGoogle = async () => {
    setError(null);
    setAviso(null);
    if (googleActivo === false) {
      setError(`El acceso con Google no está disponible en este momento. ${accesoConCorreo ? 'Mientras tanto, usa tu correo.' : 'Inténtalo más tarde.'}`);
      return;
    }
    setCargando(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      // Sin el hash: Supabase devuelve ?code=… y la app lo canjea al cargar (flujo PKCE).
      options: { redirectTo: window.location.origin + window.location.pathname, queryParams: { prompt: 'select_account' } }
    });
    if (!error) recordarVia('google');
    else {
      setCargando(false);
      setError(traducirAuth(error.message));
    }
  };

  const pedirCodigo = async () => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + window.location.pathname
    });
    if (error) throw error;
    cambiarModo('codigo');
    setEspera(ESPERA_CODIGO);
    // El mismo mensaje exista o no la cuenta, para no revelar quién está registrado.
    setAviso(`Si hay una cuenta con ${email}, te llegará un código. Revisa también el correo no deseado.`);
  };

  const reenviar = async () => {
    setError(null);
    setCargando(true);
    try {
      await pedirCodigo();
    } catch (err) {
      setError(traducirAuth(err instanceof Error ? err.message : String(err)));
    } finally {
      setCargando(false);
    }
  };

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setAviso(null);
    setCargando(true);
    try {
      if (modo === 'entrar') {
        const { error } = await supabase.auth.signInWithPassword({ email, password: clave });
        if (error) throw error;
        recordarVia('correo');
        nav('/', { replace: true });
      } else if (modo === 'recuperar') {
        await pedirCodigo();
      } else if (modo === 'codigo') {
        // Con el código correcto, Supabase avisa que es una recuperación y la app muestra «Elige tu contraseña nueva».
        const { error } = await supabase.auth.verifyOtp({ email, token: codigo, type: 'recovery' });
        if (error) throw error;
        recordarVia('correo');
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password: clave,
          options: { emailRedirectTo: window.location.origin }
        });
        if (error) throw error;
        recordarVia('correo');
        if (data.session) nav('/', { replace: true });
        else setAviso('Te enviamos un correo para confirmar tu cuenta. Ábrelo y luego inicia sesión aquí.');
      }
    } catch (err) {
      const m = err instanceof Error ? err.message : String(err);
      setError(traducirAuth(m));
    } finally {
      setCargando(false);
    }
  };

  const [titulo, bajada] = TITULOS[modo];
  const recuperacion = modo === 'recuperar' || modo === 'codigo';

  return (
    <div className={`acceso acceso-doble${via ? ' conocido' : ''}`}>
      <header className="acceso-cabeza">
        <div className="marca" style={{ padding: 0 }}>
          <Logo />
          <Nombre />
        </div>
        {!via && supabaseConfigurado && (
          <button type="button" className="btn btn-fantasma btn-chico acceso-atajo" onClick={() => irAlPanel('entrar')}>
            Ya tengo cuenta
          </button>
        )}
      </header>

      <main className="acceso-contenido">
        <motion.div className="acceso-juego" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}>
          <h1 className="acceso-titulo">
            {jugado ? (
              <>
                Ya diste tu primera vuelta. <em>Ahora viene la ruta completa.</em>
              </>
            ) : (
              <>
                Tres señales, un auto. <em>¿Llegas a la meta?</em>
              </>
            )}
          </h1>
          <RetoSenales conocido={Boolean(via)} onSeguir={supabaseConfigurado ? () => irAlPanel(via ? 'entrar' : 'registro') : undefined} />
        </motion.div>

        <motion.section
          ref={panel}
          tabIndex={-1}
          className="acceso-panel tarjeta"
          aria-labelledby="t-acceso"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="acceso-saludo">
            <h2 id="t-acceso">{titulo}</h2>
            <p className="atenuado">{bajada}</p>
          </div>

          {error && (
            <p className="aviso aviso-mal" role="alert">
              <IcAlerta /> <span>{error}</span>
            </p>
          )}
          {aviso && (
            <p className="aviso aviso-ok" role="status">
              <span>{aviso}</span>
            </p>
          )}

          {supabaseConfigurado ? (
            <>
              {!recuperacion && (
                <button type="button" className="btn btn-google btn-bloque" onClick={entrarConGoogle} disabled={cargando}>
                  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                  <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
                  <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
                  <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
                  <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
                </svg>
                  Continuar con Google
                  {via === 'google' && <span className="acceso-ultima">Última vez</span>}
                </button>
              )}
              {!accesoConCorreo ? (
                !via && <p className="acceso-cambio">Si es tu primera vez, tu cuenta se crea sola.</p>
              ) :!conCorreo ? (
                <button type="button" className="btn btn-bloque" onClick={() => abrirCorreo(modo)}>
                  {modo === 'entrar' ? 'Entrar con mi correo' : 'Usar mi correo'}
                </button>
              ) : (
                <>
                  {!recuperacion && (
                    <div className="separador-o" role="separator">
                      <span>o con tu correo</span>
                    </div>
                  )}
                  <form className="grid" onSubmit={enviar} style={{ gap: 14 }}>
                    {modo === 'codigo' ? (
                      <div className="campo">
                        <label htmlFor="codigo">Código</label>
                        <input
                          key="codigo"
                          id="codigo"
                          className="acceso-codigo"
                          type="text"
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          autoFocus
                          required
                          pattern="[0-9]{6,10}"
                          title="Solo los números del código"
                          value={codigo}
                          onChange={(e) => setCodigo(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        />
                      </div>
                    ) : (
                      <div className="campo">
                        <label htmlFor="email">Correo</label>
                        <input
                          ref={campoCorreo}
                          id="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="nombre@correo.cl"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                    )}
                    {!recuperacion && (
                      <div className="campo">
                        <label htmlFor="clave">Contraseña</label>
                        <input
                          id="clave"
                          type={ver ? 'text' : 'password'}
                          required
                          minLength={modo === 'registro' ? CLAVE_MINIMA : undefined}
                          autoComplete={modo === 'entrar' ? 'current-password' : 'new-password'}
                          aria-describedby={modo === 'registro' ? 'clave-ayuda' : undefined}
                          value={clave}
                          onChange={(e) => setClave(e.target.value)}
                        />
                        {modo === 'registro' && (
                          <span id="clave-ayuda" className={`ayuda${clave.length >= CLAVE_MINIMA ? ' ayuda-ok' : ''}`}>
                            {clave.length >= CLAVE_MINIMA
                              ? 'Largo suficiente.'
                              : clave
                                ? `Te faltan ${CLAVE_MINIMA - clave.length} para llegar a ${CLAVE_MINIMA} caracteres.`
                                : `Mínimo ${CLAVE_MINIMA} caracteres.`}
                          </span>
                        )}
                      </div>
                    )}
                    {!recuperacion && (
                      <div className="acceso-clave-pie">
                        <label className="casilla">
                          <input type="checkbox" checked={ver} onChange={(e) => setVer(e.target.checked)} /> Mostrar
                        </label>
                        {modo === 'entrar' && (
                          <button type="button" className="enlace enlace-boton" onClick={() => cambiarModo('recuperar')}>
                            Olvidé mi contraseña
                          </button>
                        )}
                      </div>
                    )}
                    <button type="submit" className="btn btn-primario btn-bloque" disabled={cargando}>
                      {cargando ? 'Un momento…' : modo === 'entrar' ? 'Entrar' : modo === 'registro' ? 'Crear cuenta' : modo === 'recuperar' ? 'Enviar código' : 'Continuar'} {!cargando && <IcFlecha />}
                    </button>
                    {modo === 'codigo' && (
                      <div className="acceso-clave-pie">
                        <button type="button" className="enlace enlace-boton" onClick={() => cambiarModo('recuperar')}>
                          Usar otro correo
                        </button>
                        <button type="button" className="enlace enlace-boton" onClick={() => void reenviar()} disabled={cargando || espera > 0}>
                          {espera > 0 ? `Reenviar en ${espera} s` : 'Reenviar código'}
                        </button>
                      </div>
                    )}
                  </form>
                </>
              )}
              {accesoConCorreo && (
                <p className="acceso-cambio">
                  {modo === 'registro' ? '¿Ya tienes cuenta?' : modo === 'entrar' ? '¿Primera vez aquí?' : '¿La recordaste?'}{' '}
                  <button type="button" className="enlace enlace-boton" onClick={() => cambiarModo(modo === 'entrar' ? 'registro' : 'entrar')}>
                    {modo === 'registro' ? 'Inicia sesión' : modo === 'entrar' ? 'Crea tu cuenta' : 'Volver a iniciar sesión'}
                  </button>
                </p>
              )}
            </>
          ) : (
            <p className="aviso aviso-senal">
              <IcAlerta />
              <span>Esta copia no está conectada al servidor, así que no se puede iniciar sesión.</span>
            </p>
          )}

          <p className="acceso-legal">
            Al crear una cuenta aceptas la{' '}
            <Link to="/privacidad" className="enlace">
              privacidad y condiciones
            </Link>
            .
          </p>
        </motion.section>
      </main>
    </div>
  );
}
