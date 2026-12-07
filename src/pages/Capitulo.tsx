import { useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { CAPITULOS, capituloPorId } from '../data/capitulos';
import { preguntasPorCapitulo } from '../data/preguntas';
import { capituloLeido, claveLeido } from '../lib/metricas';
import { marcarChecklist, useEstado } from '../lib/store';
import { Prosa } from '../components/Prosa';
import { Revelar } from '../components/Revelar';
import { IcAtras, IcCalculo, IcCheck, IcFlecha, IcInfo } from '../components/Iconos';

export default function Capitulo() {
  const { id = '' } = useParams();
  const c = capituloPorId(id);
  const { datos } = useEstado();
  const [params] = useSearchParams();
  const seccion = params.get('s');
  // Desde el buscador se llega directo a la sección (después de que el menú sube la página).
  useEffect(() => {
    if (seccion === null) return;
    const t = setTimeout(() => document.getElementById(`seccion-${seccion}`)?.scrollIntoView({ block: 'start', behavior: 'instant' }), 80);
    return () => clearTimeout(t);
  }, [id, seccion]);
  const { scrollYProgress } = useScroll();
  const progreso = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  if (!c) {
    return (
      <div className="vacio">
        <h3>Tema no encontrado</h3>
        <Link to="/contenido" className="btn">
          Volver al contenido
        </Link>
      </div>
    );
  }

  const idx = CAPITULOS.indexOf(c);
  const siguiente = CAPITULOS[idx + 1];
  const anterior = CAPITULOS[idx - 1];
  const leido = capituloLeido(datos, c.id);
  const nPreg = preguntasPorCapitulo(c.id).length;

  return (
    <article className="pagina capitulo">
      <motion.div className="lectura-progreso" style={{ scaleX: progreso }} aria-hidden="true" />

      <header className="capitulo-cabeza">
        <Link to="/contenido" className="enlace">
          <IcAtras style={{ width: 16 }} /> Contenido
        </Link>
        <span className="capitulo-cabeza-num num" aria-hidden="true">
          {String(c.numero).padStart(2, '0')}
        </span>
        <h1>{c.titulo}</h1>
        <p className="capitulo-cabeza-bajada">{c.bajada}</p>
        {c.doble && (
          <p className="aviso aviso-senal" style={{ marginTop: 6 }}>
            <IcInfo />
            <span>En el examen, las preguntas de este tema pueden valer <strong>2 puntos</strong>.</span>
          </p>
        )}
      </header>

      <section aria-label="Datos clave" className="datos-clave">
        {c.datos.map((d, i) => (
          <Revelar key={d.dato} retraso={i * 0.06} className="dato-clave">
            <span className="dato-valor">
              {d.valor}
              {d.verificar && (
                <span className="marca-verificar" title="Pendiente de cotejar con el libro oficial">
                  ⚑
                </span>
              )}
            </span>
            <span className="dato-texto">{d.dato}</span>
          </Revelar>
        ))}
      </section>

      <div className="capitulo-cuerpo-texto">
        {c.secciones.map((s, i) => (
          <Revelar como="section" key={s.titulo} className="capitulo-seccion" retraso={0.02}>
            <h2 id={`seccion-${i}`}>
              <span className="seccion-num num" aria-hidden="true">
                {c.numero}.{i + 1}
              </span>
              {s.titulo}
            </h2>
            {s.paginas && <p className="seccion-paginas">Libro de CONASET, pág. {s.paginas}</p>}
            <ul className="prosa">
              {s.puntos.map((p) => (
                <li key={p}>
                  <Prosa texto={p} />
                </li>
              ))}
            </ul>
            {s.nota && (
              <p className="aviso" style={{ marginTop: 14 }}>
                <IcInfo />
                <span>{s.nota}</span>
              </p>
            )}
          </Revelar>
        ))}
      </div>

      <button
        type="button"
        className={`btn btn-bloque boton-leido${leido ? ' hecho' : ''}`}
        aria-pressed={leido}
        onClick={() => marcarChecklist(claveLeido(c.id), !leido)}
      >
        <IcCheck /> {leido ? 'Tema leído' : 'Marcar como leído'}
      </button>

      {c.id === 'velocidad' && (
        <Link to="/calculo" className="tarjeta modo">
          <span className="modo-icono"><IcCalculo /></span>
          <span>
            <strong>Repasa los cálculos</strong>
            <span className="atenuado">Reacción, frenado y detención paso a paso, con ejercicios.</span>
          </span>
          <IcFlecha className="modo-flecha" />
        </Link>
      )}

      <Revelar className="tarjeta capitulo-cta">
        <div>
          <span className="antetitulo">¿Lo tienes?</span>
          <h2>Pon a prueba este tema</h2>
          <p className="atenuado">{nPreg} preguntas de práctica sobre {c.titulo.toLowerCase()}.</p>
        </div>
        <Link to={`/preguntas/practica?cap=${c.id}`} className="btn btn-primario">
          Practicar <IcFlecha />
        </Link>
      </Revelar>

      <nav className="capitulo-nav" aria-label="Temas">
        {anterior ? (
          <Link to={`/contenido/${anterior.id}`} className="tarjeta capitulo-nav-item">
            <span className="atenuado">← Anterior</span>
            <strong>{anterior.titulo}</strong>
          </Link>
        ) : (
          <span />
        )}
        {siguiente && (
          <Link to={`/contenido/${siguiente.id}`} className="tarjeta capitulo-nav-item derecha">
            <span className="atenuado">Siguiente →</span>
            <strong>{siguiente.titulo}</strong>
          </Link>
        )}
      </nav>
    </article>
  );
}
