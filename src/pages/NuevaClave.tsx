/** Elegir una contraseña nueva: desde el enlace del correo o desde Ajustes. */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { terminarRecuperacion, useEstado } from '../lib/store';
import { CLAVE_MINIMA, traducirAuth } from '../lib/retorno';
import { IcAlerta, IcCheck } from '../components/Iconos';

export default function NuevaClave() {
  const { usuario, recuperando } = useEstado();
  const nav = useNavigate();
  const [clave, setClave] = useState('');
  const [repetida, setRepetida] = useState('');
  const [ver, setVer] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lista, setLista] = useState(false);

  const salir = () => {
    // Primero la ruta: si no, al terminar la recuperación se vería un instante otra página.
    nav(recuperando ? '/' : '/ajustes', { replace: true });
    terminarRecuperacion();
  };

  const guardar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (clave !== repetida) {
      setError('Las dos contraseñas no son iguales.');
      return;
    }
    setError(null);
    setCargando(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: clave });
      if (error) throw error;
      setLista(true);
    } catch (err) {
      setError(traducirAuth(err instanceof Error ? err.message : String(err)));
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="acceso">
      <main className="acceso-panel tarjeta">
        {lista ? (
          <>
            <IcCheck style={{ width: 44, color: 'var(--ok)' }} />
            <h1 className="acceso-titulo">Contraseña cambiada</h1>
            <p className="atenuado" role="status">
              Desde ahora entra con la nueva en todos tus dispositivos.
            </p>
            <button type="button" className="btn btn-primario btn-bloque" onClick={salir} autoFocus>
              Seguir
            </button>
          </>
        ) : (
          <>
            <h1 className="acceso-titulo">Elige tu contraseña nueva</h1>
            <p className="atenuado" style={{ overflowWrap: 'anywhere' }}>
              Cuenta: {usuario?.email}
            </p>
            <form className="grid" style={{ gap: 14 }} onSubmit={guardar}>
              <input type="text" name="username" autoComplete="username" value={usuario?.email ?? ''} readOnly hidden />
              <div className="campo">
                <label htmlFor="clave-nueva">Contraseña nueva</label>
                <input
                  id="clave-nueva"
                  type={ver ? 'text' : 'password'}
                  required
                  minLength={CLAVE_MINIMA}
                  autoComplete="new-password"
                  value={clave}
                  onChange={(e) => setClave(e.target.value)}
                />
                <span className="ayuda">Mínimo {CLAVE_MINIMA} caracteres.</span>
              </div>
              <div className="campo">
                <label htmlFor="clave-repetida">Repítela</label>
                <input
                  id="clave-repetida"
                  type={ver ? 'text' : 'password'}
                  required
                  minLength={CLAVE_MINIMA}
                  autoComplete="new-password"
                  value={repetida}
                  onChange={(e) => setRepetida(e.target.value)}
                />
              </div>
              <label className="casilla">
                <input type="checkbox" checked={ver} onChange={(e) => setVer(e.target.checked)} /> Mostrar contraseña
              </label>
              {error && (
                <p className="aviso aviso-mal" role="alert">
                  <IcAlerta /> <span>{error}</span>
                </p>
              )}
              <button type="submit" className="btn btn-primario btn-bloque" disabled={cargando}>
                {cargando ? 'Un momento…' : 'Guardar contraseña'}
              </button>
              <button type="button" className="enlace enlace-boton centrado" onClick={salir}>
                {recuperando ? 'Ahora no' : 'Volver a Ajustes'}
              </button>
            </form>
          </>
        )}
      </main>
    </div>
  );
}
