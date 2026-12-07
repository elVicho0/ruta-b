import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_KEY as string | undefined;

export const supabaseConfigurado = Boolean(url && key);

/** Entrar con correo y contraseña. Necesita el servicio de envío (SMTP) de Supabase: sin él no llegan la confirmación ni el código. */
export const accesoConCorreo = import.meta.env.VITE_ACCESO_CORREO === 'si';

/** La misma clave que usa Supabase por defecto: cambiarla cerraría las sesiones abiertas. */
const CLAVE_SESION = `sb-${new URL(url ?? 'http://localhost').hostname.split('.')[0]}-auth-token`;

/**
 * Cuenta de la sesión guardada en este dispositivo. Sin internet, Supabase no puede renovar una sesión vencida
 * y responde que no hay ninguna, pero la conserva; solo la borra al cerrar sesión o si el servidor la rechaza.
 */
export function cuentaGuardada(): { id: string; email?: string } | null {
  try {
    const u = JSON.parse(localStorage.getItem(CLAVE_SESION) ?? 'null')?.user;
    return typeof u?.id === 'string' ? { id: u.id, email: u.email } : null;
  } catch {
    return null;
  }
}

export const supabase = createClient(url ?? 'http://localhost', key ?? 'sin-clave', {
  auth: { storageKey: CLAVE_SESION, persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' }
});
