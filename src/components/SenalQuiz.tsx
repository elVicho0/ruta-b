import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SENALES, categoriaPorId, type Senal } from '../data/senales';
import { barajar } from '../lib/util';
import { SignArt } from './senal/SignArt';
import { IcCheck, IcX } from './Iconos';

/** Distractores: preferentemente de la misma categoría y grupo, para que no sea obvio. */
function distractores(s: Senal, n = 3) {
  const mismoGrupo = SENALES.filter((x) => x.id !== s.id && x.cat === s.cat && x.grupo === s.grupo);
  const mismaCat = SENALES.filter((x) => x.id !== s.id && x.cat === s.cat && x.grupo !== s.grupo);
  return [...barajar(mismoGrupo), ...barajar(mismaCat)].slice(0, n);
}

export function SenalQuiz({
  senal,
  inverso = false,
  onResponder
}: {
  senal: Senal;
  /** Inverso: se muestra el nombre y se elige el dibujo. */
  inverso?: boolean;
  onResponder: (correcta: boolean, elegida: string) => void;
}) {
  const opciones = useMemo(() => barajar([senal, ...distractores(senal)]), [senal]);
  const [elegida, setElegida] = useState<string | null>(null);
  const cat = categoriaPorId(senal.cat);

  useEffect(() => setElegida(null), [senal.id]);

  const elegir = (id: string) => {
    if (elegida) return;
    setElegida(id);
    onResponder(id === senal.id, id);
  };

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const i = Number(e.key) - 1;
      if (i >= 0 && i < opciones.length) elegir(opciones[i].id);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });

  return (
    <article className="pregunta" aria-live="polite">
      <div className="pregunta-meta">
        <span className="etiqueta">{cat?.nombre}</span>
        <span className="etiqueta">{senal.grupo}</span>
      </div>

      {inverso ? (
        <>
          <h2 className="pregunta-texto">¿Cuál de estas es «{senal.nombre}»?</h2>
          <ul className="opciones-senal" role="radiogroup" aria-label="Elige la señal">
            {opciones.map((o, i) => {
              const estado = elegida ? (o.id === senal.id ? 'ok' : o.id === elegida ? 'mal' : 'neutra') : '';
              return (
                <li key={o.id}>
                  <motion.button
                    type="button"
                    role="radio"
                    aria-checked={elegida === o.id}
                    className={`opcion-senal ${estado}`}
                    onClick={() => elegir(o.id)}
                    whileTap={elegida ? undefined : { scale: 0.96 }}
                    animate={estado === 'mal' ? { x: [0, -6, 6, -3, 3, 0] } : { x: 0 }}
                    aria-label={`Opción ${i + 1}${elegida ? `: ${o.nombre}` : ''}`}
                  >
                    <SignArt arte={o.arte} size="100%" />
                    {elegida && <span className="opcion-senal-nombre">{o.nombre}</span>}
                  </motion.button>
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <>
          <div className="quiz-senal-grande">
            <motion.div key={senal.id} initial={{ scale: 0.85, opacity: 0, rotate: -4 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}>
              <SignArt arte={senal.arte} size="100%" titulo="Señal a identificar" />
            </motion.div>
          </div>
          <h2 className="pregunta-texto centro">¿Qué significa esta señal?</h2>
          <ul className="opciones" role="radiogroup" aria-label="Alternativas">
            {opciones.map((o, i) => {
              const estado = elegida ? (o.id === senal.id ? 'ok' : o.id === elegida ? 'mal' : 'neutra') : '';
              return (
                <li key={o.id}>
                  <motion.button
                    type="button"
                    role="radio"
                    aria-checked={elegida === o.id}
                    className={`opcion ${estado}`}
                    onClick={() => elegir(o.id)}
                    disabled={Boolean(elegida)}
                    whileTap={elegida ? undefined : { scale: 0.985 }}
                    animate={estado === 'mal' ? { x: [0, -7, 7, -4, 4, 0] } : { x: 0 }}
                  >
                    <span className="opcion-letra" aria-hidden="true">
                      {elegida && o.id === senal.id ? <IcCheck /> : estado === 'mal' ? <IcX /> : i + 1}
                    </span>
                    <span className="opcion-texto">{o.nombre}</span>
                  </motion.button>
                </li>
              );
            })}
          </ul>
        </>
      )}

      <AnimatePresence>
        {elegida && (
          <motion.div
            className={`explicacion ${elegida === senal.id ? 'ok' : 'mal'}`}
            initial={{ opacity: 0, y: 10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            transition={{ duration: 0.35 }}
          >
            <div className="explicacion-titulo">
              <span className="explicacion-icono">{elegida === senal.id ? <IcCheck /> : <IcX />}</span>
              {senal.nombre}
            </div>
            <p>{senal.significado}</p>
            <p style={{ marginTop: 6 }}>
              <strong>Qué hacer:</strong> {senal.accion}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
