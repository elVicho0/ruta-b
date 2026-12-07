import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { Pregunta } from '../data/preguntas';
import { senalPorId } from '../data/senales';
import { capituloPorId } from '../data/capitulos';
import { esCorrecta } from '../lib/examen';
import { SignArt } from './senal/SignArt';
import { IcCheck, IcX } from './Iconos';

const LETRAS = ['A', 'B', 'C', 'D', 'E'];

export type ModoPregunta = 'practica' | 'examen' | 'revision';

export function TarjetaPregunta({
  pregunta,
  orden,
  modo,
  elegidasIniciales = [],
  vale,
  onResponder,
  onCambio,
  tituloRevision
}: {
  tituloRevision?: string;
  pregunta: Pregunta;
  orden: number[];
  modo: ModoPregunta;
  elegidasIniciales?: number[];
  vale?: 1 | 2;
  onResponder?: (elegidas: number[], correcta: boolean) => void;
  onCambio?: (elegidas: number[]) => void;
}) {
  const multiple = pregunta.correctas.length > 1;
  const [elegidas, setElegidas] = useState<number[]>(elegidasIniciales);
  const [respondida, setRespondida] = useState(modo === 'revision');
  const senal = pregunta.senal ? senalPorId(pregunta.senal) : undefined;
  const cap = capituloPorId(pregunta.cap);

  useEffect(() => {
    setElegidas(elegidasIniciales);
    setRespondida(modo === 'revision');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pregunta.id, modo]);

  const confirmar = (sel: number[]) => {
    if (respondida || modo !== 'practica') return;
    setRespondida(true);
    onResponder?.(sel, esCorrecta(pregunta, sel));
  };

  const tocar = (original: number) => {
    if (respondida) return;
    let nuevas: number[];
    if (multiple) {
      nuevas = elegidas.includes(original) ? elegidas.filter((e) => e !== original) : [...elegidas, original];
    } else {
      nuevas = [original];
    }
    setElegidas(nuevas);
    onCambio?.(nuevas);
    if (!multiple && modo === 'practica') confirmar(nuevas);
  };

  // Atajos de teclado: 1–4 o A–D para elegir, Enter para confirmar selección múltiple
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (modo === 'revision' || e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('[aria-modal="true"]')) return; // hay un diálogo encima
      const k = e.key.toUpperCase();
      const idx = '1234'.includes(k) ? Number(k) - 1 : LETRAS.indexOf(k);
      if (idx >= 0 && idx < orden.length) {
        tocar(orden[idx]);
      } else if (e.key === 'Enter' && multiple && elegidas.length && modo === 'practica' && !respondida) {
        // Enter sobre una alternativa la marca; en cualquier otro lado confirma.
        if (e.target instanceof Element && e.target.closest('.opcion, a')) return;
        e.preventDefault();
        confirmar(elegidas);
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });

  const correcta = respondida && esCorrecta(pregunta, elegidas);

  return (
    <article className="pregunta" aria-live="polite">
      <div className="pregunta-meta">
        {cap && <span className="etiqueta">{cap.titulo.split(/[:,]/)[0]}</span>}
        {(vale === 2 || (vale === undefined && pregunta.doble)) && <span className="etiqueta etiqueta-doble">Vale doble</span>}
        {pregunta.calculo && <span className="etiqueta">Cálculo</span>}
        {multiple && <span className="etiqueta">Selecciona todas las correctas</span>}
      </div>

      <div className={`pregunta-cuerpo${senal ? ' con-senal' : ''}`}>
        {senal && (
          <div className="pregunta-senal">
            <SignArt arte={senal.arte} size="100%" titulo={modo === 'revision' || respondida ? senal.nombre : 'Señal de la pregunta'} />
          </div>
        )}
        <h2 className="pregunta-texto">{pregunta.texto}</h2>
      </div>

      <ul className="opciones" role={multiple ? 'group' : 'radiogroup'} aria-label="Alternativas">
        {orden.map((original, i) => {
          const elegida = elegidas.includes(original);
          const esLaCorrecta = pregunta.correctas.includes(original);
          const estado = respondida ? (esLaCorrecta ? 'ok' : elegida ? 'mal' : 'neutra') : elegida ? 'elegida' : '';
          return (
            <li key={original}>
              <motion.button
                type="button"
                role={multiple ? 'checkbox' : 'radio'}
                aria-checked={elegida}
                className={`opcion ${estado}`}
                onClick={() => tocar(original)}
                disabled={respondida && modo !== 'examen'}
                whileTap={respondida ? undefined : { scale: 0.985 }}
                animate={estado === 'mal' && modo === 'practica' ? { x: [0, -7, 7, -4, 4, 0] } : { x: 0 }}
                transition={{ duration: 0.4 }}
              >
                <span className="opcion-letra" aria-hidden="true">
                  {respondida && esLaCorrecta ? <IcCheck /> : respondida && elegida ? <IcX /> : LETRAS[i]}
                </span>
                <span className="opcion-texto">{pregunta.opciones[original]}</span>
              </motion.button>
            </li>
          );
        })}
      </ul>

      {multiple && modo === 'practica' && !respondida && (
        <button type="button" className="btn btn-primario" disabled={!elegidas.length} onClick={() => confirmar(elegidas)}>
          Confirmar respuesta
        </button>
      )}

      <AnimatePresence>
        {respondida && (
          <motion.div
            className={`explicacion ${modo === 'revision' && !elegidas.length && tituloRevision ? 'info' : correcta ? 'ok' : 'mal'}`}
            initial={{ opacity: 0, y: 10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="explicacion-titulo">
              <motion.span
                className="explicacion-icono"
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 18, delay: 0.05 }}
              >
                {correcta ? <IcCheck /> : <IcX />}
              </motion.span>
              {modo === 'revision' && !elegidas.length ? (tituloRevision ?? 'Sin responder') : correcta ? '¡Correcto!' : 'Incorrecto'}
            </div>
            <p>{pregunta.explicacion}</p>
            {senal && (
              <p className="atenuado" style={{ marginTop: 6 }}>
                Señal: <strong>{senal.nombre}</strong>
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
