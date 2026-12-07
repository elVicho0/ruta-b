/** Página pública: se puede leer sin cuenta. Si cambia qué datos guarda la app, hay que cambiarla también. */
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Logo, Nombre } from '../components/Logo';
import { IcAtras } from '../components/Iconos';
import { useEstado } from '../lib/store';

const CONTACTO = (import.meta.env.VITE_CONTACTO as string | undefined)?.trim();
const RESPONSABLE = (import.meta.env.VITE_RESPONSABLE as string | undefined)?.trim();

export default function Privacidad() {
  const { usuario } = useEstado();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="legal">
      <header className="acceso-cabeza">
        <Link to="/" className="marca" style={{ padding: 0 }} aria-label="Ruta B, ir al inicio">
          <Logo />
          <Nombre />
        </Link>
        <Link to={usuario ? '/ajustes' : '/acceso'} className="btn btn-fantasma btn-chico">
          <IcAtras /> Volver
        </Link>
      </header>

      <main className="legal-texto">
        <h1>Privacidad y condiciones</h1>
        <p className="atenuado">Vigente desde el 6 de diciembre de 2026.</p>
        <p className="legal-resumen">
          Guardamos solo lo necesario para que sigas tu estudio en todos tus dispositivos. No hay publicidad, no usamos herramientas de
          seguimiento y no vendemos tus datos. Puedes borrar tu cuenta cuando quieras.
        </p>

        <h2>Qué datos guardamos</h2>
        <ul>
          <li>
            <strong>Tu cuenta:</strong> tu correo. Si usas contraseña, se guarda cifrada de forma que nadie puede leerla. Si entras con
            Google, Google nos entrega también tu nombre y tu foto de perfil; nunca tu contraseña.
          </li>
          <li>
            <strong>Tu perfil, si lo llenas:</strong> cómo te llamamos, la fecha de tu examen y tu meta diaria.
          </li>
          <li>
            <strong>Tu estudio:</strong> respuestas, tiempos, simulacros, errores por repasar, señales vistas, listas marcadas y resultados de
            los juegos de práctica psicotécnica. Estos juegos no son una evaluación médica.
          </li>
          <li>
            <strong>Registros técnicos:</strong> los servicios que hacen funcionar la app registran datos como la dirección IP y la hora de
            cada conexión, por seguridad.
          </li>
        </ul>
        <p>Para estudiar necesitas una cuenta. Si antes usaste la app sin una, ese avance sigue en tu dispositivo y se suma a tu cuenta al entrar.</p>

        <h2>Para qué los usamos</h2>
        <p>
          Para que puedas entrar, guardar tu avance, sincronizarlo entre tus dispositivos y proteger el servicio. Al crear una cuenta aceptas
          este uso. No tomamos decisiones sobre ti con esos datos.
        </p>

        <h2>Dónde están y quién los procesa</h2>
        <ul>
          <li>
            <strong>Supabase</strong> guarda las cuentas y el avance, en servidores ubicados en São Paulo, Brasil.
          </li>
          <li>
            <strong>El servicio de alojamiento web</strong> entrega las páginas de la app.
          </li>
          <li>
            <strong>Google</strong> participa si eliges entrar con tu cuenta de Google y al enviarte los correos de confirmación o recuperación, que salen desde Gmail.
          </li>
        </ul>
        <p>La conexión va cifrada, y las reglas de la base de datos impiden que una cuenta vea los datos de otra.</p>

        <h2>Qué queda en tu dispositivo</h2>
        <p>
          La app guarda en tu navegador tu sesión, tu avance, el tema elegido, el resultado del juego de bienvenida y copias de sus páginas para funcionar sin internet. No usamos
          cookies de publicidad ni de análisis. Al cerrar sesión se borra de ese dispositivo el avance que ya esté sincronizado.
        </p>

        <h2>Tus derechos</h2>
        <p>Desde Ajustes, sin pedir permiso a nadie, puedes:</p>
        <ul>
          <li>ver y corregir tu perfil, y</li>
          <li>borrar para siempre tu cuenta y tu avance, en la nube y en el dispositivo que uses para hacerlo.</li>
        </ul>
        {CONTACTO && <p>Si quieres una copia de tus datos, pídela al correo de contacto que está más abajo.</p>}
        <p>
          Guardamos tus datos mientras tengas la cuenta. Después de borrarla, pueden quedar por un tiempo limitado en las copias de seguridad y
          los registros técnicos de los proveedores.
        </p>

        <h2>Condiciones de uso</h2>
        <ul>
          <li>
            Ruta B es una herramienta de estudio independiente. No es un sitio oficial ni está asociada a CONASET, a las municipalidades ni a
            otro organismo público.
          </li>
          <li>
            Las preguntas son de práctica: no son las del examen oficial y usar la app no garantiza aprobarlo. Si algo difiere, manda el libro
            oficial de CONASET y la ley vigente.
          </li>
          <li>Cuida tu contraseña y no intentes acceder a datos de otras personas ni interrumpir el servicio.</li>
          <li>No uses la app mientras conduces.</li>
        </ul>

        {(CONTACTO || RESPONSABLE) && (
          <>
            <h2>Contacto</h2>
            <p>
              {RESPONSABLE && <>Responsable de los datos: {RESPONSABLE}. </>}
              {CONTACTO && (
                <>
                  Para consultas, peticiones, reclamos o solicitudes sobre tus datos, escribe a{' '}
                  <a className="enlace" href={`mailto:${CONTACTO}`}>
                    {CONTACTO}
                  </a>
                  .
                </>
              )}
            </p>
          </>
        )}

        <h2>Cambios</h2>
        <p>Si cambiamos algo importante, actualizaremos la fecha de arriba y lo avisaremos en la app.</p>
      </main>
    </div>
  );
}
