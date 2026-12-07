import { useState } from 'react';
import { CONSEJOS_PRACTICO, FALTAS, MANIOBRAS, RUTINA_INICIO, type Falta } from '../data/practico';
import { Checklist } from '../components/Checklist';
import { Revelar } from '../components/Revelar';
import { IcAlerta, IcInfo } from '../components/Iconos';

const NIVELES: { id: Falta['nivel']; nombre: string; desc: string }[] = [
  { id: 'reprobatoria', nombre: 'Reprobatorias', desc: 'Una sola basta para reprobar.' },
  { id: 'grave', nombre: 'Graves', desc: 'Acumular varias puede reprobarte.' },
  { id: 'leve', nombre: 'Leves', desc: 'Restan, pero solas no reprueban.' }
];

export default function Practico() {
  const [nivel, setNivel] = useState<Falta['nivel']>('reprobatoria');
  return (
    <div className="pagina">
      <header className="encabezado">
        <span className="antetitulo">Último examen</span>
        <h1>Examen práctico</h1>
        <p>
          Lo rindes después de aprobar el psicotécnico y el teórico, en un recorrido con un evaluador municipal que anota tus faltas como
          leves, graves o reprobatorias.
        </p>
      </header>

      <div className="grid grid-2">
        <Revelar>
          <Checklist bloque={RUTINA_INICIO} />
        </Revelar>
        <Revelar retraso={0.06}>
          <Checklist bloque={MANIOBRAS} />
        </Revelar>
      </div>

      <section className="tarjeta" aria-labelledby="t-faltas">
        <div className="tarjeta-cabeza">
          <div>
            <h2 id="t-faltas" className="tarjeta-titulo">
              <IcAlerta style={{ width: 20, color: 'var(--mal)' }} /> Faltas que anota el evaluador
            </h2>
            <p className="tarjeta-sub">Referencial: la pauta exacta depende de tu municipalidad.</p>
          </div>
        </div>
        <div className="pestanas" role="tablist" aria-label="Nivel de falta">
          {NIVELES.map((n) => (
            <button
              key={n.id}
              type="button"
              role="tab"
              aria-selected={nivel === n.id}
              className={`pestana nivel-${n.id}`}
              onClick={() => setNivel(n.id)}
            >
              {n.nombre}
              <span className="n">{FALTAS.filter((f) => f.nivel === n.id).length}</span>
            </button>
          ))}
        </div>
        <p className="atenuado" style={{ margin: '12px 0' }}>{NIVELES.find((n) => n.id === nivel)?.desc}</p>
        <ul className="faltas" role="tabpanel">
          {FALTAS.filter((f) => f.nivel === nivel).map((f, i) => (
            <Revelar como="li" key={f.texto} retraso={i * 0.03} className={`falta nivel-${f.nivel}`}>
              <span className="falta-marca" aria-hidden="true" />
              {f.texto}
            </Revelar>
          ))}
        </ul>
      </section>

      <section className="tarjeta" aria-labelledby="t-consejos">
        <h2 id="t-consejos" className="tarjeta-titulo" style={{ marginBottom: 14 }}>
          <IcInfo style={{ width: 20, color: 'var(--senal)' }} /> Consejos para el día del examen
        </h2>
        <ol className="consejos">
          {CONSEJOS_PRACTICO.map((c, i) => (
            <Revelar como="li" key={c} retraso={i * 0.04}>
              <span className="hito num">{i + 1}</span>
              <span>{c}</span>
            </Revelar>
          ))}
        </ol>
      </section>
    </div>
  );
}
