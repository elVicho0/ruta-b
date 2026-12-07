import { Link } from 'react-router-dom';
import { PRUEBAS_PSICO, PSICOTECNICO, TRAMITE } from '../data/practico';
import { Checklist } from '../components/Checklist';
import { Revelar } from '../components/Revelar';
import { IcFlecha, IcInfo, IcReflejos } from '../components/Iconos';

export default function Tramite() {
  return (
    <div className="pagina">
      <header className="encabezado">
        <span className="antetitulo">Antes y después de estudiar</span>
        <h1>Psicotécnico y trámite</h1>
        <p>Qué evalúa el examen médico y psicotécnico, cómo prepararte y los pasos del trámite en tu municipalidad.</p>
      </header>

      <Revelar>
        <Checklist bloque={TRAMITE} />
      </Revelar>

      <Link to="/psicotecnico" className="tarjeta modo destacado">
        <span className="modo-icono"><IcReflejos /></span>
        <span>
          <strong>Practica el psicotécnico</strong>
          <span className="atenuado">Reacción, coordinación y estimación de velocidad.</span>
        </span>
        <IcFlecha className="modo-flecha" />
      </Link>

      <section className="grid grid-2">
        <Revelar>
          <Checklist bloque={PSICOTECNICO} />
        </Revelar>
        <Revelar retraso={0.06} className="tarjeta">
          <h2 className="tarjeta-titulo" style={{ marginBottom: 14 }}>
            Qué te van a evaluar
          </h2>
          <ol className="pruebas-psico">
            {PRUEBAS_PSICO.map((p, i) => (
              <li key={p.nombre}>
                <span className="hito num">{i + 1}</span>
                <span>
                  <strong>{p.nombre}</strong>
                  <span className="atenuado">{p.detalle}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="aviso" style={{ marginTop: 16 }}>
            <IcInfo />
            <span>Si te declaran no apto, puedes apelar ante el Servicio Médico Legal más cercano a tu domicilio.</span>
          </p>
        </Revelar>
      </section>

      <p className="aviso aviso-senal">
        <IcInfo />
        <span>
          Al marcar «Rendir y aprobar el examen psicotécnico», «teórico» y «práctico», tu auto avanza en la ruta del inicio hasta la
          licencia.
        </span>
      </p>
    </div>
  );
}
