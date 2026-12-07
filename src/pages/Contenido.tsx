import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CAPITULOS } from '../data/capitulos';
import { useEstado } from '../lib/store';
import { capituloLeido, dominioCapitulos } from '../lib/metricas';
import { Revelar } from '../components/Revelar';
import { IcAlerta, IcCheck, IcFlecha } from '../components/Iconos';

export default function Contenido() {
  const { datos } = useEstado();
  const dom = useMemo(() => new Map(dominioCapitulos(datos).map((d) => [d.id, d])), [datos]);
  const leidos = CAPITULOS.filter((c) => capituloLeido(datos, c.id)).length;
  return (
    <div className="pagina">
      <header className="encabezado">
        <span className="antetitulo">Libro del conductor, resumido</span>
        <h1>Contenido</h1>
        <p>
          {CAPITULOS.length} temas con la materia del libro: datos clave arriba, resumen al medio y el detalle con sus páginas al final. Al final de cada tema puedes practicar sus
          preguntas.
        </p>
      </header>

      <div className="aviso aviso-senal">
        <IcAlerta />
        <span>
          Son apuntes de estudio propios basados en el <strong>Libro para la Conducción en Chile (CONASET)</strong> y la Ley de
          Tránsito. Están cotejados con la edición de febrero de 2026; ante cualquier diferencia, manda el libro oficial.
        </span>
      </div>

      <div className="leidos">
        <span>
          <strong className="num">
            {leidos} de {CAPITULOS.length}
          </strong>{' '}
          temas leídos
        </span>
        <span className="barra" aria-hidden="true">
          <span style={{ width: `${(leidos / CAPITULOS.length) * 100}%` }} />
        </span>
      </div>

      <ol className="indice-capitulos">
        {CAPITULOS.map((c, i) => {
          const d = dom.get(c.id);
          return (
            <Revelar como="li" key={c.id} retraso={Math.min(i, 6) * 0.04}>
              <Link to={`/contenido/${c.id}`} className="capitulo-item">
                <span className="capitulo-num num" aria-hidden="true">
                  {String(c.numero).padStart(2, '0')}
                </span>
                <span className="capitulo-cuerpo">
                  <span className="capitulo-titulo">
                    {c.titulo}
                    {c.doble && <span className="etiqueta etiqueta-doble">Pregunta doble</span>}
                    {capituloLeido(datos, c.id) && (
                      <span className="etiqueta etiqueta-ok">
                        <IcCheck /> Leído
                      </span>
                    )}
                  </span>
                  <span className="capitulo-bajada">{c.bajada}</span>
                  <span className="capitulo-datos">
                    {c.datos.slice(0, 3).map((x) => (
                      <span key={x.dato} className="dato-chip">
                        <strong>{x.valor}</strong>
                      </span>
                    ))}
                  </span>
                </span>
                <span className="capitulo-avance">
                  <span className="num">{Math.round((d?.pct ?? 0) * 100)}%</span>
                  <IcFlecha />
                </span>
              </Link>
            </Revelar>
          );
        })}
      </ol>
    </div>
  );
}
