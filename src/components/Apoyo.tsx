/** Cierre del inicio: una estrella para decir «me gusta» y el enlace al repositorio en GitHub. */
import { useState } from 'react';
import { motion } from 'motion/react';

const REPO = (import.meta.env.VITE_REPO as string | undefined)?.trim();
const K_ESTRELLA = 'rutab:estrella';

const leerEstrella = () => {
  try {
    return localStorage.getItem(K_ESTRELLA) === '1';
  } catch {
    return false;
  }
};

const LogoGitHub = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

export function Apoyo() {
  const [dorada, setDorada] = useState(leerEstrella);
  const [pronto, setPronto] = useState(false);

  const alternar = () => {
    const nueva = !dorada;
    setDorada(nueva);
    setPronto(false);
    try {
      if (nueva) localStorage.setItem(K_ESTRELLA, '1');
      else localStorage.removeItem(K_ESTRELLA);
    } catch {
      /* sin almacenamiento: queda solo en pantalla */
    }
  };

  return (
    <section className="apoyo tarjeta" aria-labelledby="t-apoyo">
      <div className="apoyo-texto">
        <h2 id="t-apoyo">{dorada ? '¡Gracias por la buena onda!' : '¿Te está sirviendo Ruta B?'}</h2>
        <p className="atenuado" role="status">
          {pronto
            ? 'El repositorio todavía no está publicado. Vuelve pronto.'
            : dorada
              ? 'Si tienes GitHub, toca el logo y deja tu estrella también allá.'
              : 'Enciende la estrella. El código del proyecto está en GitHub.'}
        </p>
      </div>
      <div className="apoyo-botones">
        <motion.button
          type="button"
          className="apoyo-boton apoyo-estrella"
          aria-label="Me gusta Ruta B"
          aria-pressed={dorada}
          onClick={alternar}
          whileTap={{ scale: 0.85 }}
        >
          <motion.svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            initial={false}
            animate={{ rotate: dorada ? 72 : 0, scale: dorada ? [1, 1.35, 1] : 1 }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <path d="M12 2.2 15 8.6l7 .9-5.1 4.8 1.3 6.9L12 17.8l-6.2 3.4 1.3-6.9L2 9.5l7-.9Z" />
          </motion.svg>
        </motion.button>
        {REPO ? (
          <a className="apoyo-boton" href={REPO} target="_blank" rel="noopener noreferrer" aria-label="Ver Ruta B en GitHub (se abre en otra pestaña)">
            <LogoGitHub />
          </a>
        ) : (
          <button type="button" className="apoyo-boton" aria-label="Ver Ruta B en GitHub" onClick={() => setPronto(true)}>
            <LogoGitHub />
          </button>
        )}
      </div>
    </section>
  );
}
