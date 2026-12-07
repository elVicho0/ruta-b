/**
 * Repaso de los cálculos del examen: simulador de detención, reglas con ejemplo y ejercicios con números nuevos.
 */
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PREGUNTAS_CALCULO } from '../data/preguntas';
import { useEstado } from '../lib/store';
import { dominioDe } from '../lib/metricas';
import { claveError } from '../lib/tipos';
import { EJERCICIOS, nuevoEjercicio, reaccionLibro, type TipoEjercicio } from '../lib/calculo';
import { Prosa } from '../components/Prosa';
import { Revelar } from '../components/Revelar';
import { IcCalculo, IcCheck, IcError, IcFlecha, IcInfo, IcX } from '../components/Iconos';

const num = (n: number) => n.toLocaleString('es-CL', { maximumFractionDigits: 1 });

interface Regla {
  id: TipoEjercicio;
  titulo: string;
  formula: string;
  cuando: string;
  pasos: string[];
  trampa: string;
  fuente: string;
}

const REGLAS: Regla[] = [
  {
    id: 'ms',
    titulo: 'De km/h a metros por segundo',
    formula: 'km/h ÷ 3,6 = m/s',
    cuando: 'Te preguntan cuántos metros avanzas en uno o más segundos.',
    pasos: ['Vas a 72 km/h y miras el celular 3 segundos.', '72 ÷ 3,6 = **20 m/s**', '20 × 3 = **60 metros** sin mirar'],
    trampa: 'Apréndete cuatro: 36 → 10, 72 → 20, 90 → 25 y 108 → 30.',
    fuente: 'Libro, pág. 23 y 24'
  },
  {
    id: 'reaccion',
    titulo: 'Distancia de reacción',
    formula: 'primera cifra × 3',
    cuando: 'Te preguntan cuánto avanzas antes de empezar a frenar, con 1 segundo de reacción.',
    pasos: ['A 50 km/h: 5 × 3 = **15 metros**', 'A 90 km/h: 9 × 3 = **27 metros**', 'A 110 km/h: 11 × 3 = **33 metros**'],
    trampa: 'Desde 100 km/h se usan las dos primeras cifras. Es una aproximación: el valor exacto es algo menor.',
    fuente: 'Libro, pág. 23 y 24'
  },
  {
    id: 'frenado',
    titulo: 'Distancia de frenado',
    formula: 'velocidad × 2 → frenado × 4',
    cuando: 'Te dan el frenado a una velocidad y te lo piden a otra.',
    pasos: ['A 40 km/h frenas en 8 metros. ¿Y a 80?', '80 ÷ 40 = 2 veces la velocidad', '2 × 2 = 4, entonces 8 × 4 = **32 metros**'],
    trampa: 'No se duplica: se multiplica por sí mismo. Al triple de velocidad son 9 veces, no 3.',
    fuente: 'Libro, pág. 23 y 24'
  },
  {
    id: 'detencion',
    titulo: 'Distancia de detención',
    formula: 'reacción + frenado',
    cuando: 'Te preguntan cuántos metros necesitas en total para quedar detenido.',
    pasos: ['Reaccionas en 15 metros y frenas en 10.', 'En seco: 15 + 10 = **25 metros**', 'Mojado: 15 + (10 × 2) = **35 metros**'],
    trampa: 'La calzada mojada alarga el frenado, a lo menos al doble, y el hielo hasta 10 veces. La reacción no cambia.',
    fuente: 'Libro, pág. 23, 121 y 124'
  },
  {
    id: 'seguimiento',
    titulo: 'Regla de los tres segundos',
    formula: 'm/s × 3',
    cuando: 'Te preguntan cuántos metros dejar con el vehículo de adelante.',
    pasos: ['Vas a 90 km/h.', '90 ÷ 3,6 = 25 m/s', '25 × 3 = **75 metros**'],
    trampa: 'En la ruta no mides metros: cuentas «mil uno, mil dos, mil tres» desde un punto fijo.',
    fuente: 'Libro, pág. 88'
  },
  {
    id: 'encuentro',
    titulo: 'Vehículos de frente',
    formula: 'velocidad A + velocidad B',
    cuando: 'Adelantas y otro vehículo viene en sentido contrario.',
    pasos: ['Tú vas a 100 km/h y el otro a 80.', '100 + 80 = **180 km/h**', '180 ÷ 3,6 = **50 metros** menos cada segundo'],
    trampa: 'No se promedian ni se restan: se suman.',
    fuente: 'Libro, pág. 98'
  },
  {
    id: 'tiempo',
    titulo: 'Tiempo de viaje',
    formula: 'km ÷ km/h × 60 = minutos',
    cuando: 'Te preguntan cuánto ganas por ir más rápido.',
    pasos: ['Son 10 km. A 100 km/h: 10 ÷ 100 × 60 = 6 minutos', 'A 120 km/h: 10 ÷ 120 × 60 = 5 minutos', 'Ganas **1 minuto**'],
    trampa: 'La respuesta suele ser menor de lo que parece: se gana muy poco.',
    fuente: 'Libro, pág. 100'
  },
  {
    id: 'alcohol',
    titulo: 'Eliminación del alcohol',
    formula: 'g/l ÷ 0,10 = horas',
    cuando: 'Te preguntan cuánto tarda en bajar una alcoholemia.',
    pasos: ['Hay 0,60 g/l y se eliminan 0,10 por hora.', '0,60 ÷ 0,10 = **6 horas**', 'Con 0,15 por hora: **4 horas**'],
    trampa: 'Es un promedio entre 0,10 y 0,15 g/l por hora. Sirve para el examen, no para decidir si puedes manejar.',
    fuente: 'Libro, pág. 52'
  }
];

const CALZADAS = [
  { id: 'seco', texto: 'Seca', factor: 1 },
  { id: 'mojado', texto: 'Mojada', factor: 2 },
  { id: 'hielo', texto: 'Hielo', factor: 10 }
] as const;

export default function Calculo() {
  const { datos } = useEstado();
  const dom = useMemo(() => dominioDe(datos, PREGUNTAS_CALCULO), [datos]);
  const fallos = PREGUNTAS_CALCULO.filter((q) => {
    const e = datos.errores[claveError('pregunta', q.id)];
    return e && !e.dominada;
  }).length;
  const [tipo, setTipo] = useState<TipoEjercicio | 'todos'>('todos');
  const ejercicios = useRef<HTMLElement>(null);

  return (
    <div className="pagina">
      <header className="encabezado">
        <span className="antetitulo">Preguntas con números</span>
        <h1>Cálculo</h1>
        <p>
          Ocho reglas cortas resuelven las preguntas de distancias, tiempos y velocidades. Repásalas aquí, practica con números nuevos y
          después haz el test.
        </p>
      </header>

      <section className="grid grid-2 modos">
        <Link to="/preguntas/practica?modo=calculo" className="tarjeta modo destacado">
          <span className="modo-icono"><IcCalculo /></span>
          <span>
            <strong>Test de cálculo</strong>
            <span className="atenuado">
              10 de {dom.total} preguntas · {dom.dominadas} dominadas
            </span>
          </span>
          <IcFlecha className="modo-flecha" />
        </Link>
        <Link
          to={fallos ? '/preguntas/practica?modo=calculo-errores' : '/errores'}
          className="tarjeta modo"
        >
          <span className="modo-icono"><IcError /></span>
          <span>
            <strong>Mis errores de cálculo</strong>
            <span className="atenuado">{fallos ? `${fallos} ${fallos === 1 ? 'pregunta' : 'preguntas'} por corregir` : 'Sin errores pendientes'}</span>
          </span>
          <IcFlecha className="modo-flecha" />
        </Link>
      </section>

      <SimuladorDetencion />

      <section className="grid" aria-labelledby="t-reglas">
        <div className="seccion-titulo">
          <h2 id="t-reglas">Las ocho reglas</h2>
        </div>
        <div className="grid grid-2">
          {REGLAS.map((r, i) => (
            <Revelar como="article" key={r.id} retraso={(i % 2) * 0.05} className="tarjeta regla-calculo">
              <h3>{r.titulo}</h3>
              <p className="regla-formula num">{r.formula}</p>
              <p className="atenuado">{r.cuando}</p>
              <ol className="regla-pasos">
                {r.pasos.map((p) => (
                  <li key={p}>
                    <Prosa texto={p} />
                  </li>
                ))}
              </ol>
              <p className="regla-trampa">
                <strong>Ojo:</strong> {r.trampa}
              </p>
              <div className="regla-pie">
                <span className="atenuado">{r.fuente}</span>
                <button
                  type="button"
                  className="btn btn-fantasma btn-chico"
                  aria-label={`Practicar ${r.titulo.toLowerCase()}`}
                  onClick={() => {
                    setTipo(r.id);
                    ejercicios.current?.scrollIntoView({ block: 'start' });
                  }}
                >
                  Practicar
                </button>
              </div>
            </Revelar>
          ))}
        </div>
      </section>

      <section ref={ejercicios} className="grid ejercicios" aria-labelledby="t-ejercicios">
        <div className="seccion-titulo">
          <h2 id="t-ejercicios">Ejercicios con números nuevos</h2>
        </div>
        <div className="chips" role="group" aria-label="Tipo de ejercicio">
          <button type="button" className="chip" aria-pressed={tipo === 'todos'} onClick={() => setTipo('todos')}>
            Todos
          </button>
          {EJERCICIOS.map((e) => (
            <button key={e.id} type="button" className="chip" aria-pressed={tipo === e.id} onClick={() => setTipo(e.id)}>
              {e.nombre}
            </button>
          ))}
        </div>
        <Ejercitador key={tipo} tipo={tipo} />
      </section>

      <p className="aviso">
        <IcInfo />
        <span>
          Las reglas son las del Libro para la Conducción (CONASET). La división por 3,6 es la conversión habitual de unidades. El banco
          oficial es confidencial: estas preguntas son propias y no sabemos cuántas de cálculo te tocarán.
        </span>
      </p>
    </div>
  );
}

/* ---------------- simulador ---------------- */

function SimuladorDetencion() {
  const [v, setV] = useState(50);
  const [calzada, setCalzada] = useState<(typeof CALZADAS)[number]['id']>('seco');
  const factor = CALZADAS.find((c) => c.id === calzada)!.factor;
  const reaccion = reaccionLibro(v);
  // Estimación que calza con los dos datos del libro: cerca de 25 m a 50 km/h y 80 m a 100 km/h, en seco.
  const frenado = Math.round((v * v) / 200) * factor;
  const total = reaccion + frenado;
  const escala = Math.max(120, total);

  return (
    <section className="tarjeta detencion" aria-labelledby="t-sim">
      <div>
        <h2 id="t-sim" className="tarjeta-titulo">¿Cuánto necesitas para detenerte?</h2>
        <p className="tarjeta-sub">Mueve la velocidad y cambia la calzada.</p>
      </div>
      <div className="detencion-controles">
        <div className="campo">
          <label htmlFor="sim-vel">
            Velocidad: <span className="num">{v} km/h</span>
          </label>
          <input id="sim-vel" type="range" className="rango" min={20} max={120} step={10} value={v} onChange={(e) => setV(Number(e.target.value))} />
        </div>
        <div className="segmentado" role="radiogroup" aria-label="Estado de la calzada">
          {CALZADAS.map((c) => (
            <button key={c.id} type="button" role="radio" aria-checked={calzada === c.id} onClick={() => setCalzada(c.id)}>
              {c.texto}
            </button>
          ))}
        </div>
      </div>
      <div className="detencion-pista" aria-hidden="true">
        <span className="tramo-reaccion" style={{ width: `${(reaccion / escala) * 100}%` }} />
        <span className="tramo-frenado" style={{ width: `${(frenado / escala) * 100}%` }} />
      </div>
      <dl className="detencion-datos" aria-live="polite">
        <div>
          <dt><i className="muestra-reaccion" /> Reacción</dt>
          <dd className="num">{num(reaccion)} m</dd>
        </div>
        <div>
          <dt><i className="muestra-frenado" /> Frenado</dt>
          <dd className="num">{num(frenado)} m</dd>
        </div>
        <div className="total">
          <dt>Detención</dt>
          <dd className="num">{num(total)} m</dd>
        </div>
      </dl>
      <p className="atenuado detencion-nota">
        El frenado es una estimación para comparar, ajustada a los datos del libro (cerca de 25 m a 50 km/h y 80 m a 100 km/h en pavimento
        bueno y seco). Mojada: el doble, que es el mínimo. Hielo: 10 veces, que es el máximo que indica el libro.
      </p>
    </section>
  );
}

/* ---------------- ejercicios ---------------- */

function Ejercitador({ tipo }: { tipo: TipoEjercicio | 'todos' }) {
  const [ej, setEj] = useState(() => nuevoEjercicio(tipo));
  const [valor, setValor] = useState('');
  const [estado, setEstado] = useState<'ok' | 'mal' | null>(null);
  const [cuenta, setCuenta] = useState({ ok: 0, total: 0 });
  const campo = useRef<HTMLInputElement>(null);

  const revisar = (e: React.FormEvent) => {
    e.preventDefault();
    if (estado) {
      setEj(nuevoEjercicio(tipo, ej.enunciado));
      setValor('');
      setEstado(null);
      campo.current?.focus({ preventScroll: true });
      return;
    }
    const n = Number(valor.trim().replace(',', '.'));
    if (!valor.trim() || Number.isNaN(n)) return;
    const ok = Math.abs(n - ej.respuesta) < 0.051;
    setEstado(ok ? 'ok' : 'mal');
    setCuenta((c) => ({ ok: c.ok + (ok ? 1 : 0), total: c.total + 1 }));
  };

  return (
    <form className="tarjeta ejercicio" onSubmit={revisar}>
      <div className="pregunta-meta">
        <span className="etiqueta">{EJERCICIOS.find((x) => x.id === ej.tipo)?.nombre}</span>
        {cuenta.total > 0 && (
          <span className="etiqueta num">
            {cuenta.ok} de {cuenta.total}
          </span>
        )}
      </div>
      <label htmlFor="ej-valor" className="pregunta-texto">
        {ej.enunciado}
      </label>
      <div className="ejercicio-fila">
        <span className="campo ejercicio-campo">
          <input
            id="ej-valor"
            ref={campo}
            inputMode="decimal"
            autoComplete="off"
            placeholder="Tu respuesta"
            value={valor}
            readOnly={estado !== null}
            onChange={(e) => setValor(e.target.value.replace(/[^\d.,]/g, ''))}
          />
          <span className="ejercicio-unidad">{ej.unidad}</span>
        </span>
        <button type="submit" className="btn btn-primario" disabled={!estado && !valor.trim()}>
          {estado ? 'Otro ejercicio' : 'Comprobar'}
        </button>
      </div>
      <div role="status">
        {estado && (
          <div className={`explicacion ${estado}`}>
            <div className="explicacion-titulo">
              <span className="explicacion-icono">{estado === 'ok' ? <IcCheck /> : <IcX />}</span>
              {estado === 'ok' ? '¡Correcto!' : `Era ${num(ej.respuesta)} ${ej.unidad}`}
            </div>
            <ol className="regla-pasos">
              {ej.pasos.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </form>
  );
}
