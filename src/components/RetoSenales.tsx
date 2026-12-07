/** Mini juego del login: tres situaciones reales; cada respuesta hace avanzar el auto. Se juega una sola vez por dispositivo. */
import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { SENALES, senalPorId } from '../data/senales';
import { SignArt } from './senal/SignArt';
import { IcCheck, IcFlecha, IcX } from './Iconos';

/** La primera opción es la correcta; al mostrarlas se mezclan. */
const SITUACIONES: { id: string; opciones: [string, string, string] }[] = [
  { id: 'pare', opciones: ['Detenerme por completo, siempre', 'Bajar la velocidad y mirar', 'Detenerme solo si viene alguien'] },
  { id: 'ceda-el-paso', opciones: ['Dejar pasar y parar si hace falta', 'Seguir: tengo la preferencia', 'Parar siempre, aunque no venga nadie'] },
  { id: 'no-entrar', opciones: ['Buscar otra calle', 'Entrar despacio y con luces', 'Entrar si no viene nadie'] },
  { id: 'no-estacionar', opciones: ['Dejar bajar a alguien y seguir', 'Estacionar con las balizas puestas', 'Estacionar, pero solo cinco minutos'] },
  { id: 'resalto', opciones: ['Bajar la velocidad antes de pasarlo', 'Acelerar para pasarlo rápido', 'Frenar justo cuando esté encima'] },
  { id: 'zona-escolar', opciones: ['Bajar la velocidad y mirar si hay niños', 'Tocar la bocina y seguir igual', 'Adelantar para salir luego de ahí'] },
  { id: 'tab-aceite', opciones: ['Parar en un lugar seguro y apagar el motor', 'Seguir hasta el próximo taller', 'Esperar a que la luz se apague sola'] },
  { id: 'tab-temperatura', opciones: ['Parar, apagar el motor y esperar', 'Abrir el depósito de agua al tiro', 'Acelerar para que entre aire'] },
  { id: 'tab-altas', opciones: ['Cambiar a bajas si viene alguien de frente', 'Dejarlas puestas toda la noche', 'Llevar el auto al taller'] }
];

const TOTAL = 3;
/** Dónde espera el auto: antes de cada semáforo y, al final, en la meta. */
const PARADAS = [34, 136, 238, 352];

function mezclar<T>(lista: readonly T[]): T[] {
  const r = [...lista];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

/** La partida se guarda con cada respuesta: al recargar sigue donde quedó, no empieza otra. */
const K_RETO = 'rutab:reto';
interface Partida {
  ids: string[];
  aciertos: boolean[];
}

function leerPartida(): Partida | null {
  try {
    const p = JSON.parse(localStorage.getItem(K_RETO) ?? 'null') as Partida | null;
    const valida =
      p?.ids?.length === TOTAL &&
      p.ids.every((id) => SITUACIONES.some((s) => s.id === id)) &&
      Array.isArray(p.aciertos) &&
      p.aciertos.length <= TOTAL;
    return valida ? p : null;
  } catch {
    return null;
  }
}

function guardarPartida(p: Partida) {
  try {
    localStorage.setItem(K_RETO, JSON.stringify(p));
  } catch {
    /* sin almacenamiento: vale solo para esta visita */
  }
}

/** ¿Ya terminó su única partida en este dispositivo? */
export const yaJugo = () => leerPartida()?.aciertos.length === TOTAL;

const armarRonda = (ids?: string[]) =>
  (ids ? ids.map((id) => SITUACIONES.find((s) => s.id === id)!) : mezclar(SITUACIONES).slice(0, TOTAL)).map((x) => ({
    senal: senalPorId(x.id)!,
    correcta: x.opciones[0],
    opciones: mezclar(x.opciones)
  }));

const CIERRE = ['Para eso está la práctica.', 'Ya tienes por dónde empezar.', 'Vas muy bien encaminado.', '¡Ruta perfecta!'];

export function RetoSenales({ conocido, onSeguir }: { conocido: boolean; onSeguir?: () => void }) {
  const [previa] = useState(leerPartida);
  const [ronda] = useState(() => armarRonda(previa?.ids));
  const [paso, setPaso] = useState(previa?.aciertos.length ?? 0);
  const [elegida, setElegida] = useState<string | null>(null);
  const [aciertos, setAciertos] = useState<boolean[]>(previa?.aciertos ?? []);
  const foco = useRef<HTMLHeadingElement>(null);
  const siguiente = useRef<HTMLButtonElement>(null);
  const jugo = useRef(false);

  const fin = paso === TOTAL;
  const actual = ronda[paso];
  const buenas = aciertos.filter(Boolean).length;

  // Con teclado o lector de pantalla, el foco sigue al juego (no al cargar la página).
  useEffect(() => {
    if (elegida) siguiente.current?.focus({ preventScroll: true });
    else if (jugo.current) foco.current?.focus({ preventScroll: true });
  }, [elegida, paso]);

  const responder = (o: string) => {
    if (elegida) return;
    jugo.current = true;
    setElegida(o);
    const nuevos = [...aciertos, o === actual.correcta];
    setAciertos(nuevos);
    guardarPartida({ ids: ronda.map((r) => r.senal.id), aciertos: nuevos });
  };
  const seguir = () => {
    setElegida(null);
    setPaso((p) => p + 1);
  };

  return (
    <section className="reto tarjeta" aria-label="Prueba rápida de tres señales">
      <svg className="reto-calle" viewBox="0 0 400 92" aria-hidden="true">
        <rect y="46" width="400" height="38" className="reto-asfalto" />
        <path d="M0 65H400" className="reto-linea" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={380 + (i % 2) * 6} y={46 + i * 6.34} width="6" height="6.34" fill="#f4f4f4" />
        ))}
        {[0, 1, 2].map((i) => {
          const r = aciertos[i];
          return (
            <g key={i} transform={`translate(${PARADAS[i] + 50} 0)`}>
              <rect x="-1.5" y="34" width="3" height="12" className="reto-poste" />
              <rect x="-8" y="2" width="16" height="34" rx="5" className="reto-caja" />
              <circle cy="9" r="3.6" fill={r === undefined ? '#f0524f' : '#3a3f48'} />
              <circle cy="19" r="3.6" fill={r === false ? '#ffc61a' : '#3a3f48'} />
              <circle cy="29" r="3.6" fill={r ? '#34c77b' : '#3a3f48'} />
            </g>
          );
        })}
        <motion.g initial={false} animate={{ x: PARADAS[aciertos.length] }} transition={{ duration: 0.9, ease: [0.45, 0, 0.2, 1] }}>
          <g transform="translate(0 65)">
            <rect x="-20" y="-10" width="40" height="20" rx="7.5" fill="#ffc61a" />
            <rect x="-7" y="-8.5" width="13" height="17" rx="3.5" fill="#15171a" opacity="0.85" />
            <rect x="9" y="-7.5" width="5.5" height="15" rx="2.5" fill="#15171a" opacity="0.55" />
            <rect x="-19.5" y="-8.5" width="2.5" height="5" rx="1" fill="#e5484d" />
            <rect x="-19.5" y="3.5" width="2.5" height="5" rx="1" fill="#e5484d" />
          </g>
        </motion.g>
      </svg>

      {fin ? (
        <motion.div key="fin" className="reto-cuerpo" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h2 ref={foco} tabIndex={-1} className="reto-final">
            <strong>
              {buenas} de {TOTAL}
            </strong>
            {CIERRE[buenas]}
          </h2>
          <p className="atenuado">
            Esta era tu vuelta de prueba. {conocido ? 'Inicia sesión' : 'Regístrate gratis'} para seguir con {SENALES.length} señales, preguntas y
            simulacros.
          </p>
          {onSeguir && (
            <div className="reto-botones">
              <button type="button" className="btn btn-primario" onClick={onSeguir}>
                {conocido ? 'Iniciar sesión' : 'Crear mi cuenta'} <IcFlecha />
              </button>
            </div>
          )}
        </motion.div>
      ) : (
        <motion.div key={`${actual.senal.id}-${paso}`} className="reto-cuerpo" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }}>
          <div className="reto-pregunta">
            <span className="reto-senal">
              <SignArt arte={actual.senal.arte} size="100%" />
            </span>
            <div>
              <span className="reto-paso">
                {paso + 1} de {TOTAL}
              </span>
              <h2 ref={foco} tabIndex={-1}>
                {actual.senal.cat === 'tablero' ? 'Se enciende esta luz en el tablero. ¿Qué haces?' : 'Te encuentras con esta señal. ¿Qué haces?'}
              </h2>
            </div>
          </div>
          <div className="reto-opciones">
            {actual.opciones.map((o) => {
              const estado = !elegida ? '' : o === actual.correcta ? ' bien' : o === elegida ? ' mal' : ' apagada';
              return (
                <button key={o} type="button" className={`reto-opcion${estado}`} onClick={() => responder(o)} disabled={Boolean(elegida)}>
                  <span>{o}</span>
                  {estado === ' bien' && <IcCheck aria-label="Correcta" />}
                  {estado === ' mal' && <IcX aria-label="Tu respuesta, incorrecta" />}
                </button>
              );
            })}
          </div>
          <div role="status" className="reto-estado">
            {elegida && (
              <p className="reto-explica">
                <strong>{elegida === actual.correcta ? '¡Eso es!' : 'Casi.'}</strong> {actual.senal.nombre}. {actual.senal.accion}
              </p>
            )}
          </div>
          {elegida && (
            <button ref={siguiente} type="button" className="btn btn-primario btn-bloque" onClick={seguir}>
              {paso + 1 === TOTAL ? 'Ver cómo me fue' : 'Siguiente'} <IcFlecha />
            </button>
          )}
        </motion.div>
      )}
    </section>
  );
}
