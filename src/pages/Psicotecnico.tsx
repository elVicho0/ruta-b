/**
 * Práctica para el psicotécnico: reacción simple, reacción con elección, coordinación de las dos manos y
 * estimación de velocidad. Son ejercicios propios, no los equipos que usan las municipalidades.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { marcarChecklist, leerEstado, useEstado } from '../lib/store';
import type { Datos } from '../lib/tipos';
import { barajar } from '../lib/util';
import { Revelar } from '../components/Revelar';
import { IcAtras, IcAuto, IcFlecha, IcInfo, IcRayo, IcReflejos, IcVolante } from '../components/Iconos';

type Juego = 'reaccion' | 'eleccion' | 'coordinacion' | 'velocidad';

interface Marca {
  mejor: number;
  ultima: number;
  veces: number;
}

const seg = (ms: number) => `${(ms / 1000).toLocaleString('es-CL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} s`;

const JUEGOS: { id: Juego; titulo: string; sub: string; mide: string; icono: typeof IcRayo }[] = [
  { id: 'reaccion', titulo: 'Reacción simple', sub: 'Toca apenas se encienda la luz roja.', mide: 'promedio', icono: IcRayo },
  { id: 'eleccion', titulo: 'Freno o acelerador', sub: 'Elige el pedal según la luz. Con amarillo, no toques nada.', mide: 'promedio', icono: IcReflejos },
  { id: 'coordinacion', titulo: 'Dos caminos a la vez', sub: 'Mantén cada marcador en su camino con una mano distinta.', mide: 'fuera del camino', icono: IcVolante },
  { id: 'velocidad', titulo: 'Estimación de velocidad', sub: 'El auto entra a un túnel: toca cuando creas que llega a la meta.', mide: 'de error', icono: IcAuto }
];

/* Las marcas se guardan con las listas marcables: se sincronizan entre el celular y el PC. */
const claveMarca = (j: Juego) => `psi-marca-${j}`;
function leerMarca(d: Datos, j: Juego): Marca | null {
  try {
    const m = JSON.parse(d.checklist[claveMarca(j)]?.nota ?? 'null') as Marca | null;
    return m && typeof m.mejor === 'number' ? m : null;
  } catch {
    return null;
  }
}
/** Guarda el resultado (menos es mejor) y dice si es un nuevo récord. */
function guardarMarca(j: Juego, valor: number) {
  const previa = leerMarca(leerEstado().datos, j);
  const v = Math.round(valor);
  marcarChecklist(claveMarca(j), true, JSON.stringify({ mejor: Math.min(v, previa?.mejor ?? v), ultima: v, veces: (previa?.veces ?? 0) + 1 }));
  return previa !== null && v < previa.mejor;
}

export default function Psicotecnico() {
  const { datos } = useEstado();
  const [params] = useSearchParams();
  const juego = JUEGOS.find((j) => j.id === params.get('juego'));

  if (juego) {
    return (
      <div className="pagina sesion">
        <header className="sesion-cabeza">
          <Link to="/psicotecnico" className="btn btn-fantasma btn-icono" aria-label="Volver a los ejercicios">
            <IcAtras />
          </Link>
          <h1 className="juego-titulo">{juego.titulo}</h1>
        </header>
        {juego.id === 'reaccion' && <Reaccion key="r" juego="reaccion" />}
        {juego.id === 'eleccion' && <Reaccion key="e" juego="eleccion" />}
        {juego.id === 'coordinacion' && <Coordinacion />}
        {juego.id === 'velocidad' && <Velocidad />}
      </div>
    );
  }

  return (
    <div className="pagina">
      <header className="encabezado">
        <span className="antetitulo">Reflejos y coordinación</span>
        <h1>Práctica psicotécnica</h1>
        <p>Cuatro ejercicios cortos para llegar con los reflejos despiertos. Tus mejores marcas quedan guardadas.</p>
      </header>

      <section className="grid grid-2 modos">
        {JUEGOS.map((j, i) => {
          const m = leerMarca(datos, j.id);
          return (
            <Revelar key={j.id} retraso={i * 0.04}>
              <Link to={`/psicotecnico?juego=${j.id}`} className="tarjeta modo">
                <span className="modo-icono"><j.icono /></span>
                <span>
                  <strong>{j.titulo}</strong>
                  <span className="atenuado">{j.sub}</span>
                  {m && (
                    <span className="etiqueta etiqueta-ok num juego-marca">
                      Mejor: {seg(m.mejor)} {j.mide}
                    </span>
                  )}
                </span>
                <IcFlecha className="modo-flecha" />
              </Link>
            </Revelar>
          );
        })}
      </section>

      <p className="aviso aviso-senal">
        <IcInfo />
        <span>
          Es un entrenamiento, no el examen oficial: los equipos y la forma de evaluar dependen de cada municipalidad, y la pantalla de tu
          celular agrega un pequeño retraso.
        </span>
      </p>
      <Link to="/tramite" className="enlace">
        Ver todo lo que evalúa el psicotécnico <IcFlecha style={{ width: 16 }} />
      </Link>
    </div>
  );
}

/* ---------------- piezas comunes ---------------- */

function Intro({ children, empezar }: { children: React.ReactNode; empezar: () => void }) {
  return (
    <section className="tarjeta juego-intro">
      {children}
      <button type="button" className="btn btn-primario btn-bloque" onClick={empezar}>
        Empezar
      </button>
    </section>
  );
}

function Final({ valor, texto, detalle, record, repetir }: { valor: string; texto: string; detalle: string[]; record: boolean; repetir: () => void }) {
  return (
    <section className="tarjeta sesion-fin" role="status">
      <span className="antetitulo">{record ? 'Nuevo récord' : 'Resultado'}</span>
      <div className="sesion-fin-puntaje num juego-valor">{valor}</div>
      <p>{texto}</p>
      <ul className="juego-detalle">
        {detalle.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <div className="fila-botones" style={{ justifyContent: 'center' }}>
        <button type="button" className="btn btn-primario" onClick={repetir}>
          Otra vez
        </button>
        <Link to="/psicotecnico" className="btn btn-fantasma">
          Otros ejercicios
        </Link>
      </div>
    </section>
  );
}

/** Atajos de teclado mientras se juega. */
function useTeclas(activo: boolean, alPulsar: (tecla: string) => boolean) {
  const ref = useRef(alPulsar);
  ref.current = alPulsar;
  useEffect(() => {
    if (!activo) return;
    const h = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target instanceof Element && e.target.closest('a')) return;
      if (ref.current(e.key.toLowerCase())) e.preventDefault();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [activo]);
}

/* ---------------- reacción simple y con elección ---------------- */

type Luz = 'rojo' | 'verde' | 'amarillo';
/** Referencia para el reactímetro simple según el resumen del Decreto 170 que publica PracticaTest. */
const REFERENCIA_MS = 430;

function Reaccion({ juego }: { juego: 'reaccion' | 'eleccion' }) {
  const eleccion = juego === 'eleccion';
  const [fase, setFase] = useState<'intro' | 'espera' | 'luz' | 'pausa' | 'fin'>('intro');
  const [serie, setSerie] = useState<Luz[]>([]);
  const [i, setI] = useState(0);
  const [mensaje, setMensaje] = useState('');
  const [final, setFinal] = useState({ promedio: 0, rapida: 0, errores: 0, adelantos: 0, record: false });
  const datos = useRef({ tiempos: [] as number[], errores: 0, adelantos: 0, encendida: 0 });
  const reloj = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(reloj.current), []);

  const esperar = (s: Luz[], n: number) => {
    setI(n);
    setFase('espera');
    clearTimeout(reloj.current);
    reloj.current = setTimeout(() => encender(s, n), 1300 + Math.random() * 2400);
  };

  const encender = (s: Luz[], n: number) => {
    setMensaje('');
    setFase('luz');
    datos.current.encendida = performance.now();
    // El tiempo corre desde que la luz aparece en pantalla, no desde que se pide.
    requestAnimationFrame(() => (datos.current.encendida = performance.now()));
    reloj.current = setTimeout(() => {
      if (s[n] === 'amarillo') seguir(s, n, 'Bien: no tocaste nada');
      else {
        datos.current.errores++;
        seguir(s, n, 'Se pasó el tiempo');
      }
    }, s[n] === 'amarillo' ? 1300 : 2000);
  };

  const seguir = (s: Luz[], n: number, texto: string) => {
    clearTimeout(reloj.current);
    setMensaje(texto);
    setFase('pausa');
    reloj.current = setTimeout(() => {
      if (n + 1 < s.length) esperar(s, n + 1);
      else terminar();
    }, 650);
  };

  const terminar = () => {
    const { tiempos, errores, adelantos } = datos.current;
    const promedio = tiempos.length ? tiempos.reduce((a, b) => a + b, 0) / tiempos.length : 0;
    // Con muchos errores el promedio no dice nada: no se guarda como marca.
    const vale = tiempos.length > 0 && errores + adelantos <= 3;
    setFinal({ promedio, rapida: tiempos.length ? Math.min(...tiempos) : 0, errores, adelantos, record: vale ? guardarMarca(juego, promedio) : false });
    setFase('fin');
  };

  const empezar = () => {
    datos.current = { tiempos: [], errores: 0, adelantos: 0, encendida: 0 };
    const s: Luz[] = eleccion
      ? barajar<Luz>(['rojo', 'rojo', 'rojo', 'rojo', 'rojo', 'verde', 'verde', 'verde', 'verde', 'verde', 'amarillo', 'amarillo'])
      : Array.from({ length: 10 }, () => 'rojo' as const);
    setSerie(s);
    setMensaje('Atento…');
    esperar(s, 0);
  };

  const pulsar = (pedal: 'rojo' | 'verde') => {
    if (fase === 'espera') {
      datos.current.adelantos++;
      setMensaje('Te adelantaste. Espera la luz.');
      esperar(serie, i);
      return;
    }
    if (fase !== 'luz') return;
    const ms = performance.now() - datos.current.encendida;
    const luz = serie[i];
    if (luz === pedal) {
      datos.current.tiempos.push(ms);
      seguir(serie, i, seg(ms));
    } else {
      datos.current.errores++;
      seguir(serie, i, luz === 'amarillo' ? 'Con amarillo no se toca' : 'Era el otro pedal');
    }
  };

  useTeclas(fase === 'espera' || fase === 'luz' || fase === 'pausa', (k) => {
    if (eleccion) {
      if (k === 'arrowleft' || k === 'a') return pulsar('rojo'), true;
      if (k === 'arrowright' || k === 'd') return pulsar('verde'), true;
      return k === ' ' || k === 'enter';
    }
    if (k === ' ' || k === 'enter') return pulsar('rojo'), true;
    return false;
  });

  if (fase === 'intro')
    return (
      <Intro empezar={empezar}>
        {eleccion ? (
          <ul className="prosa">
            <li><strong>Luz roja:</strong> toca el freno, a la izquierda.</li>
            <li><strong>Luz verde:</strong> toca el acelerador, a la derecha.</li>
            <li><strong>Luz amarilla:</strong> no toques nada.</li>
            <li>Son 12 luces. En el PC usa las flechas ← y →.</li>
          </ul>
        ) : (
          <ul className="prosa">
            <li>Toca el panel apenas se encienda la luz roja. En el PC usa la barra espaciadora.</li>
            <li>Son 10 luces y aparecen en momentos distintos.</li>
            <li>Si tocas antes de tiempo, cuenta como adelanto.</li>
          </ul>
        )}
      </Intro>
    );

  if (fase === 'fin') {
    const hay = final.promedio > 0;
    return (
      <Final
        valor={hay ? seg(final.promedio) : '—'}
        texto={
          !hay
            ? 'No hubo respuestas correctas. Inténtalo otra vez.'
            : final.errores + final.adelantos > 3
              ? 'Hubo varios errores, así que no guardamos esta marca. Primero responde bien, después rápido.'
              : eleccion
                ? 'Es tu promedio al elegir el pedal correcto. Elegir siempre toma más que reaccionar a una sola luz.'
                : final.promedio <= REFERENCIA_MS
                  ? 'Buen promedio: estás bajo la referencia de 0,43 s.'
                  : 'La referencia que se publica para esta prueba es 0,43 s de promedio. Descansa la vista y repite.'
        }
        detalle={[
          ...(hay ? [`Más rápida: ${seg(final.rapida)}`] : []),
          `Errores: ${final.errores}`,
          `Adelantos: ${final.adelantos}`
        ]}
        record={final.record}
        repetir={empezar}
      />
    );
  }

  const encendida = fase === 'luz' ? serie[i] : null;
  return (
    <section className="juego">
      <div className="juego-barra">
        <span className="num atenuado">
          {i + 1}/{serie.length}
        </span>
        <span role="status">{mensaje}</span>
      </div>
      <button
        type="button"
        tabIndex={-1}
        className="panel-luz"
        disabled={eleccion}
        aria-label={eleccion ? undefined : 'Tocar al encenderse la luz'}
        onPointerDown={() => !eleccion && pulsar('rojo')}
      >
        <span className={`luz${encendida ? ` luz-${encendida}` : ''}`} />
        <span className="sr-only" aria-live="assertive">
          {encendida ? `Luz: ${encendida}` : ''}
        </span>
      </button>
      {eleccion && (
        <div className="pedales">
          <button type="button" tabIndex={-1} className="pedal pedal-freno" onPointerDown={() => pulsar('rojo')}>
            Freno
          </button>
          <button type="button" tabIndex={-1} className="pedal pedal-acelerador" onPointerDown={() => pulsar('verde')}>
            Acelerador
          </button>
        </div>
      )}
    </section>
  );
}

/* ---------------- coordinación ---------------- */

const DURACION = 60;
const ANCHO_CAMINO = 0.3; // mitad del camino, en unidades de medio carril
const LADOS = [0, 1] as const;

/** Centro del camino (−1 a 1) en el instante t; cada lado se mueve a su ritmo. */
const centro = (lado: number, t: number, semilla: number) => {
  const entrada = Math.min(1, Math.max(0, t - 1) / 3); // parte recto
  return entrada * (0.4 * Math.sin(t * (lado ? 0.8 : 0.95) + semilla) + 0.22 * Math.sin(t * (lado ? 1.7 : 1.45) + semilla * 2 + lado));
};

function Coordinacion() {
  const [fase, setFase] = useState<'intro' | 'juego' | 'fin'>('intro');
  const [tablero, setTablero] = useState({ resta: DURACION, salidas: 0, fuera: 0 });
  const [record, setRecord] = useState(false);
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (fase !== 'juego') return;
    const c = lienzo.current!;
    const g = c.getContext('2d')!;
    const css = getComputedStyle(document.documentElement);
    const color = (n: string) => css.getPropertyValue(n).trim();
    const asfalto = document.documentElement.dataset.theme === 'light' ? '#3a404a' : color('--fondo');
    const semilla = Math.random() * 6;
    const x = [0, 0];
    const meta: (number | null)[] = [null, null];
    const dedos = new Map<number, number>();
    const teclas = new Set<string>();
    const estabaFuera = [false, false];
    let t = 0;
    let salidas = 0;
    let fuera = 0;
    let previo = performance.now();
    let avisado = 0;
    let cuadro = 0;

    const ajustar = () => {
      const k = Math.min(2, window.devicePixelRatio || 1);
      c.width = c.clientWidth * k;
      c.height = c.clientHeight * k;
      g.setTransform(k, 0, 0, k, 0, 0);
    };
    ajustar();

    const apuntar = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const px = e.clientX - r.left;
      const medio = r.width / 2;
      if (e.type === 'pointerdown') {
        dedos.set(e.pointerId, px < medio ? 0 : 1);
        c.setPointerCapture?.(e.pointerId);
      }
      const lado = dedos.get(e.pointerId);
      if (lado === undefined) return;
      meta[lado] = Math.max(-1, Math.min(1, ((px - lado * medio) / medio) * 2 - 1));
    };
    const soltar = (e: PointerEvent) => {
      const lado = dedos.get(e.pointerId);
      dedos.delete(e.pointerId);
      if (lado !== undefined) meta[lado] = null;
    };
    const tecla = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (!['a', 'd', 'arrowleft', 'arrowright'].includes(k)) return;
      e.preventDefault();
      if (e.type === 'keydown') teclas.add(k);
      else teclas.delete(k);
    };
    const limpiarTeclas = () => teclas.clear();

    const dibujar = () => {
      const w = c.clientWidth;
      const h = c.clientHeight;
      const medio = w / 2;
      const yo = h * 0.72;
      g.fillStyle = color('--superficie-2');
      g.fillRect(0, 0, w, h);
      for (const lado of LADOS) {
        const aX = (u: number) => lado * medio + ((u + 1) / 2) * medio;
        // 1 segundo de recorrido = 120 px
        const en = (y: number) => centro(lado, t + (yo - y) / 120, semilla);
        g.beginPath();
        for (let y = -10; y <= h + 10; y += 8) g.lineTo(aX(en(y) - ANCHO_CAMINO), y);
        for (let y = h + 10; y >= -10; y -= 8) g.lineTo(aX(en(y) + ANCHO_CAMINO), y);
        g.closePath();
        g.fillStyle = estabaFuera[lado] ? color('--mal-suave') : asfalto;
        g.fill();
        g.lineWidth = 2;
        g.strokeStyle = estabaFuera[lado] ? color('--mal') : color('--tinta-3');
        g.stroke();
        g.beginPath();
        g.setLineDash([14, 16]);
        g.lineDashOffset = -((t * 120) % 30);
        for (let y = 0; y <= h; y += 8) g.lineTo(aX(en(y)), y);
        g.strokeStyle = color('--senal');
        g.globalAlpha = 0.55;
        g.stroke();
        g.globalAlpha = 1;
        g.setLineDash([]);
        g.beginPath();
        g.arc(aX(x[lado]), yo, 11, 0, 7);
        g.fillStyle = estabaFuera[lado] ? color('--mal') : color('--senal');
        g.fill();
        g.lineWidth = 3;
        g.strokeStyle = color('--fondo');
        g.stroke();
      }
      g.fillStyle = color('--superficie-3');
      g.fillRect(medio - 2, 0, 4, h);
    };

    const paso = (ahora: number) => {
      const dt = Math.min(0.05, Math.max(0, (ahora - previo) / 1000));
      previo = ahora;
      t += dt;
      let alguno = false;
      for (const lado of LADOS) {
        const izq = teclas.has(lado ? 'arrowleft' : 'a');
        const der = teclas.has(lado ? 'arrowright' : 'd');
        const objetivo = meta[lado];
        if (objetivo !== null) x[lado] += Math.max(-4 * dt, Math.min(4 * dt, objetivo - x[lado]));
        else x[lado] += ((der ? 1 : 0) - (izq ? 1 : 0)) * 1.25 * dt;
        x[lado] = Math.max(-1, Math.min(1, x[lado]));
        const esta = Math.abs(x[lado] - centro(lado, t, semilla)) > ANCHO_CAMINO;
        if (esta && !estabaFuera[lado]) salidas++;
        estabaFuera[lado] = esta;
        alguno ||= esta;
      }
      if (alguno) fuera += dt;
      dibujar();
      if (t >= DURACION) {
        setTablero({ resta: 0, salidas, fuera });
        setRecord(guardarMarca('coordinacion', fuera * 1000));
        setFase('fin');
        return;
      }
      if (ahora - avisado > 200) {
        avisado = ahora;
        setTablero({ resta: Math.ceil(DURACION - t), salidas, fuera });
      }
      cuadro = requestAnimationFrame(paso);
    };
    cuadro = requestAnimationFrame(paso);

    window.addEventListener('resize', ajustar);
    window.addEventListener('keydown', tecla);
    window.addEventListener('keyup', tecla);
    window.addEventListener('blur', limpiarTeclas);
    c.addEventListener('pointerdown', apuntar);
    c.addEventListener('pointermove', apuntar);
    c.addEventListener('pointerup', soltar);
    c.addEventListener('pointercancel', soltar);
    return () => {
      cancelAnimationFrame(cuadro);
      window.removeEventListener('resize', ajustar);
      window.removeEventListener('keydown', tecla);
      window.removeEventListener('keyup', tecla);
      window.removeEventListener('blur', limpiarTeclas);
      c.removeEventListener('pointerdown', apuntar);
      c.removeEventListener('pointermove', apuntar);
      c.removeEventListener('pointerup', soltar);
      c.removeEventListener('pointercancel', soltar);
    };
  }, [fase]);

  const empezar = () => {
    setTablero({ resta: DURACION, salidas: 0, fuera: 0 });
    setFase('juego');
  };

  if (fase === 'intro')
    return (
      <Intro empezar={empezar}>
        <ul className="prosa">
          <li><strong>En el celular:</strong> pon un pulgar en cada mitad y deslízalo de lado.</li>
          <li><strong>En el PC:</strong> A y D mueven el izquierdo; ← y → mueven el derecho.</li>
          <li>Dura 60 segundos. Cuenta cuántas veces te sales y cuánto tiempo pasas fuera.</li>
        </ul>
      </Intro>
    );
  if (fase === 'fin')
    return (
      <Final
        valor={seg(tablero.fuera * 1000)}
        texto={
          tablero.fuera <= 5 && tablero.salidas <= 12
            ? 'Muy bien: menos de 5 segundos fuera y 12 salidas como máximo.'
            : 'Tu meta: no más de 5 segundos fuera ni más de 12 salidas. Mira un poco más adelante del marcador.'
        }
        detalle={[`Salidas del camino: ${tablero.salidas}`, `Duración: ${DURACION} s`]}
        record={record}
        repetir={empezar}
      />
    );
  return (
    <section className="juego">
      <div className="juego-barra num">
        <span>{tablero.resta} s</span>
        <span className="atenuado">
          Salidas: {tablero.salidas} · Fuera: {seg(tablero.fuera * 1000)}
        </span>
      </div>
      <canvas ref={lienzo} className="lienzo-coordinacion" role="img" aria-label="Dos caminos en movimiento con un marcador cada uno" />
    </section>
  );
}

/* ---------------- estimación de velocidad ---------------- */

const RONDAS = 8;
/** Posiciones a lo largo de la pista, en fracción del ancho. */
const ENTRADA = 0.42;
const META = 0.9;

function Velocidad() {
  const [fase, setFase] = useState<'intro' | 'rueda' | 'muestra' | 'fin'>('intro');
  const [ronda, setRonda] = useState(0);
  const [mensaje, setMensaje] = useState('');
  const [record, setRecord] = useState(false);
  const errores = useRef<number[]>([]);
  const [resumen, setResumen] = useState({ promedio: 0, antes: 0, despues: 0 });
  const auto = useRef<HTMLSpanElement>(null);
  const viaje = useRef({ inicio: 0, total: 0 });
  const cuadro = useRef(0);
  const reloj = useRef<ReturnType<typeof setTimeout>>(undefined);

  const detener = useCallback(() => {
    cancelAnimationFrame(cuadro.current);
    clearTimeout(reloj.current);
  }, []);
  useEffect(() => detener, [detener]);

  const poner = (p: number) => {
    const a = auto.current;
    if (a?.parentElement) a.style.transform = `translateX(${p * a.parentElement.clientWidth}px)`;
  };

  const partir = (n: number) => {
    detener();
    setRonda(n);
    setMensaje('Mira su velocidad…');
    setFase('rueda');
    poner(0);
    viaje.current = { inicio: performance.now() + 500, total: 2200 + Math.random() * 2800 };
    const paso = () => {
      const p = (performance.now() - viaje.current.inicio) / viaje.current.total;
      poner(Math.max(0, Math.min(1.2, p)) * META);
      if (p * META > ENTRADA) setMensaje('Toca cuando llegue a la meta');
      if (performance.now() - viaje.current.inicio > viaje.current.total + 1500) responder(n);
      else cuadro.current = requestAnimationFrame(paso);
    };
    cuadro.current = requestAnimationFrame(paso);
  };

  const responder = (n: number) => {
    const { inicio, total } = viaje.current;
    const pasado = performance.now() - inicio;
    if ((pasado / total) * META < ENTRADA) return; // todavía está a la vista
    detener();
    const dif = Math.min(1500, pasado - total);
    errores.current.push(dif);
    poner((pasado / total) * META);
    setMensaje(Math.abs(dif) < 60 ? '¡Justo!' : dif < 0 ? `${seg(-dif)} antes` : `${seg(dif)} tarde`);
    setFase('muestra');
    reloj.current = setTimeout(() => {
      if (n + 1 < RONDAS) {
        partir(n + 1);
        return;
      }
      const e = errores.current;
      const promedio = e.reduce((a, b) => a + Math.abs(b), 0) / e.length;
      setResumen({ promedio, antes: e.filter((x) => x < 0).length, despues: e.filter((x) => x >= 0).length });
      setRecord(guardarMarca('velocidad', promedio));
      setFase('fin');
    }, 1500);
  };

  const empezar = () => {
    errores.current = [];
    partir(0);
  };

  useTeclas(fase === 'rueda' || fase === 'muestra', (k) => {
    if (k !== ' ' && k !== 'enter') return false;
    if (fase === 'rueda') responder(ronda);
    return true;
  });

  if (fase === 'intro')
    return (
      <Intro empezar={empezar}>
        <ul className="prosa">
          <li>Un auto avanza siempre a la misma velocidad y entra a un túnel.</li>
          <li>Toca cuando creas que su parte delantera llega a la meta. En el PC usa la barra espaciadora.</li>
          <li>Son {RONDAS} rondas, cada una a una velocidad distinta.</li>
        </ul>
      </Intro>
    );
  if (fase === 'fin')
    return (
      <Final
        valor={seg(resumen.promedio)}
        texto={
          resumen.antes > resumen.despues + 2
            ? 'Es tu error promedio. Sueles tocar antes: espera un poco más.'
            : resumen.despues > resumen.antes + 2
              ? 'Es tu error promedio. Sueles tocar tarde: anticípate un poco.'
              : 'Es tu error promedio. Mientras más cerca de cero, mejor.'
        }
        detalle={[`Antes de tiempo: ${resumen.antes}`, `Tarde: ${resumen.despues}`]}
        record={record}
        repetir={empezar}
      />
    );
  return (
    <section className="juego">
      <div className="juego-barra">
        <span className="num atenuado">
          {ronda + 1}/{RONDAS}
        </span>
        <span role="status">{mensaje}</span>
      </div>
      <button
        type="button"
        tabIndex={-1}
        className={`pista-velocidad${fase === 'muestra' ? ' descubierta' : ''}`}
        aria-label="Tocar cuando el auto llegue a la meta"
        onPointerDown={() => fase === 'rueda' && responder(ronda)}
      >
        <span className="pista-calzada" />
        <span ref={auto} className="pista-auto">
          <svg viewBox="0 0 64 30" aria-hidden="true">
            <path d="M2 22v-8l10-3L20 3h20l10 9 10 2 3 4v4Z" fill="var(--mal)" />
            <path d="M16 11 22 5.5h7V11Zm16 0V5.5h7l6 5.5Z" fill="var(--superficie-3)" />
            <circle cx="15" cy="23" r="6" fill="#15171a" stroke="#c9ced6" strokeWidth="2.4" />
            <circle cx="48" cy="23" r="6" fill="#15171a" stroke="#c9ced6" strokeWidth="2.4" />
          </svg>
        </span>
        <span className="pista-tunel" style={{ left: `${ENTRADA * 100}%` }} />
        <span className="pista-meta" style={{ left: `${META * 100}%` }}>
          <small>META</small>
        </span>
      </button>
    </section>
  );
}
