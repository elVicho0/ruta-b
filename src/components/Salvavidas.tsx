/** Si una pantalla falla (o no se pudo descargar tras una actualización), muestra una salida en vez de una página vacía. */
import { Component, type ReactNode } from 'react';

export class Salvavidas extends Component<{ children: ReactNode }, { fallo: boolean }> {
  state = { fallo: false };

  static getDerivedStateFromError() {
    return { fallo: true };
  }

  render() {
    if (!this.state.fallo) return this.props.children;
    return (
      <div className="acceso">
        <main className="acceso-panel tarjeta" role="alert">
          <h1 className="acceso-titulo">Esta pantalla no cargó</h1>
          <p className="atenuado">Tu avance sigue guardado. Recarga la app para continuar.</p>
          <button type="button" className="btn btn-primario btn-bloque" onClick={() => window.location.reload()}>
            Recargar
          </button>
          <button
            type="button"
            className="btn btn-fantasma btn-bloque"
            onClick={() => {
              window.location.hash = '#/';
              window.location.reload();
            }}
          >
            Ir al inicio
          </button>
        </main>
      </div>
    );
  }
}
