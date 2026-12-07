import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { CATEGORIAS, SENALES, categoriaPorId, senalesDe, type Senal } from '../data/senales';
import { useEstado } from '../lib/store';
import { dominioSenales } from '../lib/metricas';
import { NIVEL_DOMINADA } from '../lib/srs';
import { useDialogo } from '../lib/useDialogo';
import { SignArt } from '../components/senal/SignArt';
import { Revelar } from '../components/Revelar';
import { IcAtras, IcFlecha, IcRayo, IcVoltear } from '../components/Iconos';

/* ---------------- portada del módulo ---------------- */

export function SenalesInicio() {
  const { datos } = useEstado();
  const dom = useMemo(() => dominioSenales(datos), [datos]);
  const muestra = (cat: string) => SENALES.filter((s) => s.cat === cat).slice(0, 3);

  return (
    <div className="pagina">
      <header className="encabezado senales-cabeza">
        <span className="antetitulo">Módulo de señalética</span>
        <h1>Señales</h1>
        <p>
          {SENALES.length} señales de la calle y del vehículo, con su significado y qué hacer al verlas. Apréndelas con tarjetas,
          ponte a prueba con el quiz y repasa las que te cuestan.
        </p>
        <div className="senales-desfile" aria-hidden="true">
          <div className="senales-desfile-pista">
            {[...SENALES.filter((_, i) => i % 6 === 0), ...SENALES.filter((_, i) => i % 6 === 0)].map((s, i) => (
              <SignArt key={i} arte={s.arte} size={56} />
            ))}
          </div>
        </div>
      </header>

      <section className="grid grid-3">
        <Link to="/senales/estudio?modo=tarjetas" className="tarjeta modo destacado">
          <span className="modo-icono"><IcVoltear /></span>
          <span>
            <strong>Tarjetas</strong>
            <span className="atenuado">Ve la señal, piensa la respuesta y voltéala.</span>
          </span>
          <IcFlecha className="modo-flecha" />
        </Link>
        <Link to="/senales/quiz?modo=quiz" className="tarjeta modo">
          <span className="modo-icono"><IcRayo /></span>
          <span>
            <strong>Quiz</strong>
            <span className="atenuado">10 señales, 4 alternativas cada una.</span>
          </span>
          <IcFlecha className="modo-flecha" />
        </Link>
        <Link to="/senales/quiz?modo=repaso" className="tarjeta modo">
          <span className="modo-icono"><IcVoltear /></span>
          <span>
            <strong>Repaso inteligente</strong>
            <span className="atenuado">Solo las que no dominas o te toca repasar.</span>
          </span>
          <IcFlecha className="modo-flecha" />
        </Link>
      </section>

      {(['calle', 'vehiculo'] as const).map((ambito) => (
        <section key={ambito} className="grid" aria-labelledby={`t-${ambito}`}>
          <div className="seccion-titulo">
            <h2 id={`t-${ambito}`}>{ambito === 'calle' ? 'En la calle' : 'En el vehículo'}</h2>
          </div>
          <div className="grid grid-2 categorias">
            {CATEGORIAS.filter((c) => c.ambito === ambito).map((c, i) => {
              const d = dom.porCategoria.find((x) => x.id === c.id)!;
              return (
                <Revelar key={c.id} retraso={i * 0.04}>
                  <Link to={`/senales/${c.id}`} className="tarjeta categoria">
                    <span className="categoria-muestras" aria-hidden="true">
                      {muestra(c.id).map((s, k) => (
                        <span key={s.id} style={{ ['--k' as string]: k }}>
                          <SignArt arte={s.arte} size="100%" />
                        </span>
                      ))}
                    </span>
                    <span className="categoria-texto">
                      <strong>{c.nombre}</strong>
                      <span className="atenuado">{c.pista}</span>
                      <span className="categoria-avance">
                        <span className="barra">
                          <span style={{ width: `${d.pct * 100}%` }} />
                        </span>
                        <span className="num atenuado">
                          {d.dominadas}/{d.total}
                        </span>
                      </span>
                    </span>
                  </Link>
                </Revelar>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

/* ---------------- catálogo de una categoría ---------------- */

export function SenalesCategoria() {
  const { cat = '' } = useParams();
  const c = categoriaPorId(cat);
  const [params] = useSearchParams();
  const { datos } = useEstado();
  const [elegido, setGrupo] = useState<string>('todas');
  // El buscador abre directo la ficha de una señal
  const [abierta, setAbierta] = useState<Senal | null>(() => SENALES.find((s) => s.id === params.get('ver')) ?? null);
  const lista = senalesDe(cat as Senal['cat']);
  const grupos = [...new Set(lista.map((s) => s.grupo))];
  const grupo = grupos.includes(elegido) ? elegido : 'todas';
  const visibles = grupo === 'todas' ? lista : lista.filter((s) => s.grupo === grupo);

  if (!c) {
    return (
      <div className="vacio">
        <h3>Categoría no encontrada</h3>
        <Link to="/senales" className="btn">Volver</Link>
      </div>
    );
  }

  return (
    <div className="pagina">
      <Link to="/senales" className="enlace">
        <IcAtras style={{ width: 16 }} /> Señales
      </Link>
      <header className="encabezado">
        <span className="antetitulo">{c.ambito === 'calle' ? 'En la calle' : 'En el vehículo'}</span>
        <h1>{c.nombre}</h1>
        <p>{c.descripcion}</p>
        <div className="fila-botones" style={{ marginTop: 6 }}>
          <Link to={`/senales/estudio?modo=tarjetas&cat=${c.id}`} className="btn btn-primario">
            <IcVoltear /> Tarjetas
          </Link>
          <Link to={`/senales/quiz?modo=quiz&cat=${c.id}`} className="btn btn-fantasma">
            <IcRayo /> Quiz de esta categoría
          </Link>
        </div>
      </header>

      {grupos.length > 1 && (
        <div className="chips" role="group" aria-label="Filtrar por grupo">
          <button type="button" className="chip" aria-pressed={grupo === 'todas'} onClick={() => setGrupo('todas')}>
            Todas <span className="n">{lista.length}</span>
          </button>
          {grupos.map((g) => (
            <button key={g} type="button" className="chip" aria-pressed={grupo === g} onClick={() => setGrupo(g)}>
              {g} <span className="n">{lista.filter((s) => s.grupo === g).length}</span>
            </button>
          ))}
        </div>
      )}

      <ul key={cat} className="catalogo">
          {visibles.map((s) => {
            const p = datos.senales[s.id];
            return (
              <motion.li
                key={s.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
              >
                <button type="button" className="catalogo-item" onClick={() => setAbierta(s)}>
                  <span className="catalogo-senal">
                    <SignArt arte={s.arte} size="100%" />
                  </span>
                  <span className="catalogo-nombre">{s.nombre}</span>
                  {p && (
                    <span className={`catalogo-nivel${p.nivel >= NIVEL_DOMINADA ? ' ok' : ''}`} aria-label={`Nivel ${p.nivel} de 5`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <i key={n} className={n <= p.nivel ? 'on' : ''} />
                      ))}
                    </span>
                  )}
                </button>
              </motion.li>
            );
          })}
      </ul>

      <AnimatePresence>{abierta && <FichaSenal senal={abierta} cerrar={() => setAbierta(null)} />}</AnimatePresence>
    </div>
  );
}

function FichaSenal({ senal, cerrar }: { senal: Senal; cerrar: () => void }) {
  const { datos } = useEstado();
  const p = datos.senales[senal.id];
  const ref = useDialogo<HTMLDivElement>(cerrar);
  return (
    <motion.div className="modal-fondo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={cerrar}>
      <motion.div
        ref={ref}
        tabIndex={-1}
        className="modal tarjeta ficha"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ficha-titulo"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
        onClick={(e) => e.stopPropagation()}
      >
        <motion.div className="ficha-senal" layoutId={`senal-${senal.id}`} initial={{ rotate: -6, scale: 0.8 }} animate={{ rotate: 0, scale: 1 }}>
          <SignArt arte={senal.arte} size="100%" titulo={senal.nombre} />
        </motion.div>
        <span className="etiqueta">{senal.grupo}</span>
        <h2 id="ficha-titulo">{senal.nombre}</h2>
        <div className="ficha-bloque">
          <h3>Qué significa</h3>
          <p>{senal.significado}</p>
        </div>
        <div className="ficha-bloque">
          <h3>Qué hacer</h3>
          <p>{senal.accion}</p>
        </div>
        {p && (
          <p className="atenuado" style={{ fontSize: '0.85rem' }}>
            Vista {p.vistas} {p.vistas === 1 ? 'vez' : 'veces'} · {p.aciertos} aciertos · {p.fallos} fallos · nivel {p.nivel}/5
          </p>
        )}
        <button type="button" className="btn btn-bloque" onClick={cerrar} autoFocus>
          Cerrar
        </button>
      </motion.div>
    </motion.div>
  );
}
