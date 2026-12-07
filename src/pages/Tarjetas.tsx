/**
 * Tarjetas de señales: ve la señal, piensa, voltéala y califícate.
 * Desliza a la derecha si la sabías y a la izquierda si no (o usa los botones / flechas del teclado).
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useTransform, type PanInfo } from 'motion/react';
import { SENALES, categoriaPorId, type Senal } from '../data/senales';
import { leerEstado, registrarRespuesta } from '../lib/store';
import { barajar } from '../lib/util';
import { SignArt } from '../components/senal/SignArt';
import { IcAtras, IcCheck, IcVoltear, IcX } from '../components/Iconos';

const TAM = 15;

function armar(cat: string | null): Senal[] {
  const { datos } = leerEstado();
  const ahora = Date.now();
  const pozo = cat ? SENALES.filter((s) => s.cat === cat) : SENALES;
  const toca = pozo.filter((s) => {
    const p = datos.senales[s.id];
    return p && new Date(p.proximo_repaso).getTime() <= ahora && p.nivel < 5;
  });
  const nuevas = pozo.filter((s) => !datos.senales[s.id]);
  const resto = pozo.filter((s) => !toca.includes(s) && !nuevas.includes(s));
  return [...barajar(toca), ...barajar(nuevas), ...barajar(resto)].slice(0, TAM);
}

export default function Tarjetas() {
  const [params] = useSearchParams();
  const cat = params.get('cat');
  const [ronda, setRonda] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const mazo = useMemo(() => armar(cat), [cat, ronda]);
  const [i, setI] = useState(0);
  const [volteada, setVolteada] = useState(false);
  const [resultado, setResultado] = useState<boolean[]>([]);
  const actual = mazo[i];
  const nombreCat = cat ? categoriaPorId(cat)?.nombre : 'Todas las señales';

  const inicio = useRef(Date.now());
  const [dir, setDir] = useState(0);
  const calificar = (sabia: boolean) => {
    if (!actual) return;
    setDir(sabia ? 1 : -1);
    registrarRespuesta({ tipo: 'senal', item_id: actual.id, capitulo: actual.cat, correcta: sabia, origen: 'senales', respuesta_dada: sabia ? 'sabia' : 'no-sabia', tiempo_ms: Date.now() - inicio.current });
    inicio.current = Date.now();
    setResultado((r) => [...r, sabia]);
    setVolteada(false);
    setI((x) => x + 1);
  };

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (!actual) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setVolteada((v) => !v);
      } else if (e.key === 'ArrowRight' && volteada) calificar(true);
      else if (e.key === 'ArrowLeft' && volteada) calificar(false);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });

  const fin = i >= mazo.length;
  const sabidas = resultado.filter(Boolean).length;

  return (
    <div className="pagina sesion">
      <header className="sesion-cabeza">
        <Link to={cat ? `/senales/${cat}` : '/senales'} className="btn btn-fantasma btn-icono" aria-label="Salir">
          <IcAtras />
        </Link>
        <div className="sesion-progreso">
          <div className="sesion-titulo">
            <strong>Tarjetas · {nombreCat}</strong>
            <span className="num atenuado">
              {Math.min(i + 1, mazo.length)}/{mazo.length}
            </span>
          </div>
          <div className="pista-progreso" aria-hidden="true">
            {mazo.map((_, k) => (
              <span key={k} className={k < resultado.length ? (resultado[k] ? 'ok' : 'mal') : k === i ? 'actual' : ''} />
            ))}
          </div>
        </div>
      </header>

      {!fin && actual ? (
        <>
          <div className="mazo">
            {mazo[i + 1] && (
              <div className="tarjeta-flip detras" aria-hidden="true">
                <div className="cara frente">
                  <SignArt arte={mazo[i + 1].arte} size="62%" />
                </div>
              </div>
            )}
            <AnimatePresence mode="popLayout" custom={dir}>
              <Flip key={actual.id + ronda} senal={actual} volteada={volteada} voltear={() => setVolteada((v) => !v)} calificar={calificar} />
            </AnimatePresence>
          </div>
          <div className="tarjetas-acciones">
            {volteada ? (
              <>
                <button type="button" className="btn btn-peligro" onClick={() => calificar(false)}>
                  <IcX /> No la sabía
                </button>
                <button type="button" className="btn btn-primario" onClick={() => calificar(true)}>
                  <IcCheck /> La sabía
                </button>
              </>
            ) : (
              <button type="button" className="btn btn-primario btn-bloque" onClick={() => setVolteada(true)}>
                <IcVoltear /> Voltear
              </button>
            )}
          </div>
          <p className="atenuado centro sesion-atajo">
            {volteada ? 'Desliza → si la sabías, ← si no · teclas ← →' : 'Toca la tarjeta o pulsa Espacio para voltearla'}
          </p>
        </>
      ) : (
        <motion.section className="tarjeta sesion-fin" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
          <span className="antetitulo">Mazo terminado</span>
          <div className="sesion-fin-puntaje">
            <span className="num">{sabidas}</span>
            <span className="atenuado">/{mazo.length}</span>
          </div>
          <p>Las que no sabías volverán pronto; las que sabías, en unos días.</p>
          <div className="fila-botones" style={{ justifyContent: 'center' }}>
            <button
              type="button"
              className="btn btn-primario"
              onClick={() => {
                inicio.current = Date.now();
                setI(0);
                setResultado([]);
                setRonda((r) => r + 1);
              }}
            >
              Otro mazo
            </button>
            <Link to={`/senales/quiz?modo=quiz${cat ? `&cat=${cat}` : ''}`} className="btn btn-fantasma">
              Hacer el quiz
            </Link>
          </div>
        </motion.section>
      )}
    </div>
  );
}

function Flip({
  senal,
  volteada,
  voltear,
  calificar
}: {
  senal: Senal;
  volteada: boolean;
  voltear: () => void;
  calificar: (sabia: boolean) => void;
}) {
  const x = useMotionValue(0);
  const rot = useTransform(x, [-220, 220], [-14, 14]);
  const okOpacity = useTransform(x, [30, 140], [0, 1]);
  const malOpacity = useTransform(x, [-140, -30], [1, 0]);
  const soltar = (_: unknown, info: PanInfo) => {
    if (!volteada) return;
    if (info.offset.x > 110 || info.velocity.x > 600) calificar(true);
    else if (info.offset.x < -110 || info.velocity.x < -600) calificar(false);
  };

  return (
    <motion.div
      className="tarjeta-flip"
      style={{ x, rotate: rot }}
      drag={volteada ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={soltar}
      variants={{
        entrada: { scale: 0.92, opacity: 0, y: 18 },
        visible: { scale: 1, opacity: 1, y: 0 },
        salida: (d: number) => ({ x: d * 420, opacity: 0, rotate: d * 18, transition: { duration: 0.3 } })
      }}
      initial="entrada"
      animate="visible"
      exit="salida"
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
    >
      <motion.button
        type="button"
        className="tarjeta-flip-interior"
        onClick={voltear}
        animate={{ rotateY: volteada ? 180 : 0 }}
        transition={{ duration: 0.55, ease: [0.3, 0.9, 0.3, 1] }}
        aria-label={volteada ? `${senal.nombre}. ${senal.significado}` : 'Señal oculta: toca para ver la respuesta'}
      >
        <div className="cara frente">
          <SignArt arte={senal.arte} size="62%" titulo="Señal" />
          <span className="cara-pista">¿Qué significa?</span>
        </div>
        <div className="cara reverso">
          <div className="reverso-cabeza">
            <SignArt arte={senal.arte} size={64} />
            <div>
              <span className="etiqueta">{senal.grupo}</span>
              <h2>{senal.nombre}</h2>
            </div>
          </div>
          <p>{senal.significado}</p>
          <p>
            <strong>Qué hacer:</strong> {senal.accion}
          </p>
        </div>
      </motion.button>
      <motion.span className="sello-swipe ok" style={{ opacity: okOpacity }} aria-hidden="true">
        LA SABÍA
      </motion.span>
      <motion.span className="sello-swipe mal" style={{ opacity: malOpacity }} aria-hidden="true">
        NO LA SABÍA
      </motion.span>
    </motion.div>
  );
}
