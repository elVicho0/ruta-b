/**
 * Lee cómo volvió la persona desde Google o desde un enlace del correo.
 * Se captura al cargar el módulo, antes de que el enrutador cambie la dirección.
 */
const inicial = (() => {
  if (typeof window === 'undefined') return new URLSearchParams();
  const p = new URLSearchParams(window.location.search);
  const hash = window.location.hash.slice(1);
  // Supabase también informa los errores en el hash (#error=…), que no es una ruta de la app.
  if (hash && !hash.startsWith('/')) new URLSearchParams(hash).forEach((v, k) => p.set(k, v));
  return p;
})();

const MENSAJES: Record<string, string> = {
  'Invalid login credentials': 'Correo o contraseña incorrectos.',
  'Email not confirmed': 'Confirma tu correo: te enviamos un enlace al registrarte.',
  'User already registered': 'Ya existe una cuenta con ese correo. Inicia sesión.',
  'Password should be at least 6 characters.': 'La contraseña debe tener al menos 6 caracteres.',
  'New password should be different from the old password.': 'La contraseña nueva debe ser distinta de la anterior.',
  'Token has expired or is invalid': 'El código no es correcto o ya venció. Revísalo o pide uno nuevo.',
  'Auth session missing!': 'La sesión venció. Pide un código nuevo.',
  'Failed to fetch': 'No hay conexión. Inténtalo otra vez cuando tengas internet.',
  'Unsupported provider: provider is not enabled': 'El acceso con Google aún no está activado en el servidor.'
};

export function traducirAuth(m: string) {
  if (/rate limit|only request this after/i.test(m)) return 'Pediste demasiados correos seguidos. Espera un rato e inténtalo de nuevo.';
  if (/error sending .*email/i.test(m)) return 'No pudimos enviar el correo. Inténtalo más tarde o entra con Google.';
  if (/not authorized/i.test(m)) return 'Todavía no podemos enviar correos a esa dirección. Entra con Google.';
  if (/password should|weak|pwned|easy to guess/i.test(m) && !MENSAJES[m]) return 'Esa contraseña es muy débil o conocida. Elige una más larga y distinta.';
  return MENSAJES[m] ?? m;
}

let leido = false;
export const olvidarRetorno = () => void (leido = true);

/** Problema al volver del inicio de sesión, si lo hubo. Se informa una sola vez. */
export function retornoAuth(): { mensaje: string; enlaceVencido: boolean } | null {
  if (leido) return null;
  const error = inicial.get('error_description') ?? inicial.get('error');
  const codigo = inicial.get('code');
  if (!error && !codigo) return null;
  // En desarrollo React monta dos veces: se marca como leído después.
  setTimeout(() => (leido = true), 0);
  window.history.replaceState(window.history.state, '', window.location.pathname + window.location.hash);
  if (inicial.get('error_code') === 'otp_expired' || /email link/i.test(error ?? ''))
    return { mensaje: 'El enlace del correo venció o ya se usó. Pide uno nuevo.', enlaceVencido: true };
  // No se muestra el texto de la dirección: cualquiera podría armar un enlace con un mensaje falso.
  if (error)
    return {
      mensaje: inicial.get('error') === 'access_denied' ? 'Se canceló el inicio de sesión.' : 'No se pudo iniciar sesión. Inténtalo de nuevo.',
      enlaceVencido: false
    };
  // Llegó un código y no hay sesión: el enlace se abrió en un navegador distinto del que lo pidió.
  return {
    mensaje:
      'Este enlace se abrió en un navegador distinto del que lo pidió. Si confirmabas tu cuenta, ya puedes iniciar sesión. Si querías cambiar tu contraseña, pide el enlace desde aquí.',
    enlaceVencido: false
  };
}

/** Largo mínimo al crear o cambiar la contraseña. Las cuentas antiguas con una más corta siguen entrando. */
export const CLAVE_MINIMA = 8;
