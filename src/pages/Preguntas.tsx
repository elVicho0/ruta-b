import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useEstado } from '../lib/store';
import { dominioCapitulos, erroresParaHoy } from '../lib/metricas';
import { PREGUNTAS, PREGUNTAS_CALCULO } from '../data/preguntas';
import { Revelar } from '../components/Revelar';
import { IcCalculo, IcCronometro, IcError, IcFlecha, IcRayo, IcSenal } from '../components/Iconos';

export default function Preguntas() {
  const { datos } = useEstado();
  const caps = useMemo(() => dominioCapitulos(datos), [datos]);
  const paraHoy = erroresParaHoy(datos).filter((e) => e.tipo === 'pregunta').length;
  const dobles = PREGUNTAS.filter((q) => q.doble).length;
  const conSenal = PREGUNTAS.filter((q) => q.senal).length;

  const modos = [
    { a: '/preguntas/practica?modo=mezcla', titulo: 'Práctica mezclada', sub: '10 preguntas de todos los temas, priorizando las nuevas y las falladas', icono: IcRayo, destacado: true },
    { a: '/preguntas/practica?modo=dobles', titulo: 'Preguntas dobles', sub: `${dobles} preguntas de alcohol, velocidad y seguridad: valen 2 puntos`, icono: IcFlecha },
    { a: '/calculo', titulo: 'Cálculo', sub: `${PREGUNTAS_CALCULO.length} preguntas con números, reglas y ejercicios`, icono: IcCalculo },
    { a: '/preguntas/practica?modo=senales', titulo: 'Preguntas con señales', sub: `${conSenal} preguntas que muestran una señal`, icono: IcSenal },
    { a: '/errores/repaso', titulo: 'Repaso de errores', sub: paraHoy ? `${paraHoy} preguntas te tocan hoy` : 'Nada pendiente por ahora', icono: IcError },
    { a: '/simulacro', titulo: 'Simulacro completo', sub: '35 preguntas · 38 puntos · aprueba con 33', icono: IcCronometro }
  ];

  return (
    <div className="pagina">
      <header className="encabezado">
        <span className="antetitulo">Banco de práctica</span>
        <h1>Preguntas</h1>
        <p>
          {PREGUNTAS.length} preguntas propias, redactadas desde el libro y con el formato del examen: alternativas, selección múltiple
          y preguntas con señales. Cada respuesta incorrecta pasa a tu lista de errores.
        </p>
      </header>

      <section className="grid grid-2 modos">
        {modos.map((m, i) => (
          <Revelar key={m.a} retraso={i * 0.04}>
            <Link to={m.a} className={`tarjeta modo${m.destacado ? ' destacado' : ''}`}>
              <span className="modo-icono"><m.icono /></span>
              <span>
                <strong>{m.titulo}</strong>
                <span className="atenuado">{m.sub}</span>
              </span>
              <IcFlecha className="modo-flecha" />
            </Link>
          </Revelar>
        ))}
      </section>

      <section className="grid" aria-labelledby="t-temas">
        <div className="seccion-titulo">
          <h2 id="t-temas">Practicar por tema</h2>
        </div>
        <ul className="lista-temas">
          {caps.map((c, i) => (
            <Revelar como="li" key={c.id} retraso={Math.min(i, 8) * 0.03}>
              <Link to={`/preguntas/practica?cap=${c.id}`} className="tema">
                <span className="hito num">
                  {c.numero}
                  <small>TEMA</small>
                </span>
                <span className="tema-texto">
                  <strong>
                    {c.titulo}
                    {c.doble && <span className="etiqueta etiqueta-doble" style={{ marginLeft: 8 }}>×2</span>}
                  </strong>
                  <span className="atenuado">
                    {c.dominadas}/{c.total} dominadas · {c.respondidas} respondidas
                  </span>
                </span>
                <span className="tema-pct num">{Math.round(c.pct * 100)}%</span>
                <span className="barra tema-barra">
                  <span style={{ width: `${Math.round(c.pct * 100)}%` }} />
                </span>
              </Link>
            </Revelar>
          ))}
        </ul>
      </section>
    </div>
  );
}
