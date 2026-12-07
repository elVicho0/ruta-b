/** Buscador de toda la app: materia, preguntas y señales. Sin tildes ni mayúsculas. */
import { Fragment, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CAPITULOS, capituloPorId } from '../data/capitulos';
import { PREGUNTAS, type Pregunta } from '../data/preguntas';
import { SENALES, categoriaPorId, type Senal } from '../data/senales';
import { SignArt } from '../components/senal/SignArt';
import { TarjetaPregunta } from '../components/TarjetaPregunta';
import { IcBuscar, IcFlecha, IcX } from '../components/Iconos';

/** Letra por letra, para que las posiciones calcen con el texto original al resaltar. */
const plano = (t: string) => [...t].map((c) => c.normalize('NFD')[0].toLowerCase()).join('');

interface Parrafo {
  cap: string;
  seccion: number | null;
  titulo: string;
  texto: string;
}
interface Entrada<T> {
  item: T;
  principal: string;
  todo: string;
}

const entrada = <T,>(item: T, principal: string, resto: string): Entrada<T> => ({
  item,
  principal: plano(principal),
  todo: plano(`${principal} ${resto}`)
});

const MATERIA: Entrada<Parrafo>[] = CAPITULOS.flatMap((c) => [
  ...c.datos.map((d) => entrada({ cap: c.id, seccion: null, titulo: 'Dato clave', texto: `${d.valor}: ${d.dato}` }, `${d.valor} ${d.dato}`, c.titulo)),
  ...c.secciones.flatMap((s, i) =>
    [...s.puntos, ...(s.nota ? [s.nota] : [])].map((p) => {
      const texto = p.replace(/\*\*/g, '');
      return entrada({ cap: c.id, seccion: i, titulo: s.titulo, texto }, texto, `${s.titulo} ${c.titulo}`);
    })
  )
]);
const BANCO: Entrada<Pregunta>[] = PREGUNTAS.map((q) => entrada(q, q.texto, `${q.opciones.join(' ')} ${q.explicacion}`));
const CATALOGO: Entrada<Senal>[] = SENALES.map((s) => entrada(s, s.nombre, `${s.grupo} ${s.significado} ${s.accion}`));

/** Todas las palabras deben aparecer; primero lo que calza en el texto principal. */
function buscarEn<T>(lista: Entrada<T>[], palabras: string[]): T[] {
  const a: T[] = [];
  const b: T[] = [];
  for (const e of lista) {
    if (!palabras.every((p) => e.todo.includes(p))) continue;
    (palabras.every((p) => e.principal.includes(p)) ? a : b).push(e.item);
  }
  return [...a, ...b];
}

type Filtro = 'todo' | 'materia' | 'preguntas' | 'senales';
const SUGERENCIAS = ['adelantar', 'alcohol', 'ceda el paso', 'distancia de frenado', 'neblina', 'estacionar', 'ciclista', 'multa'];

export default function Buscar() {
  const [params, setParams] = useSearchParams();
  const [texto, setTexto] = useState(params.get('q') ?? '');
  const [filtro, setFiltro] = useState<Filtro>('todo');
  const diferido = useDeferredValue(texto);
  const campo = useRef<HTMLInputElement>(null);

  // La búsqueda queda en la dirección: al volver atrás desde un resultado sigue ahí.
  useEffect(() => {
    const t = setTimeout(() => setParams(diferido.trim() ? { q: diferido.trim() } : {}, { replace: true }), 250);
    return () => clearTimeout(t);
  }, [diferido, setParams]);

  const palabras = useMemo(() => plano(diferido).split(/\s+/).filter((p) => p.length > 1 || /\d/.test(p)), [diferido]);
  const r = useMemo(
    () =>
      palabras.length
        ? { materia: buscarEn(MATERIA, palabras), preguntas: buscarEn(BANCO, palabras), senales: buscarEn(CATALOGO, palabras) }
        : { materia: [], preguntas: [], senales: [] },
    [palabras]
  );
  const total = r.materia.length + r.preguntas.length + r.senales.length;
  const clave = palabras.join(' ');
  const ver = (f: Filtro) => filtro === 'todo' || filtro === f;
  const corto = filtro === 'todo' ? 6 : 20;

  return (
    <div className="pagina">
      <header className="encabezado">
        <h1>Buscar</h1>
      </header>

      <form
        role="search"
        className="buscador"
        onSubmit={(e) => {
          e.preventDefault();
          campo.current?.blur(); // cierra el teclado del celular
        }}
      >
        <IcBuscar />
        <input
          ref={campo}
          type="search"
          enterKeyHint="search"
          aria-label="Buscar en la materia, las preguntas y las señales"
          placeholder="Materia, preguntas o señales"
          autoComplete="off"
          autoFocus
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        {texto && (
          <button
            type="button"
            aria-label="Borrar búsqueda"
            onClick={() => {
              setTexto('');
              campo.current?.focus();
            }}
          >
            <IcX />
          </button>
        )}
      </form>

      {palabras.length === 0 ? (
        <div className="chips" role="group" aria-label="Búsquedas sugeridas">
          {SUGERENCIAS.map((s) => (
            <button key={s} type="button" className="chip" onClick={() => setTexto(s)}>
              {s}
            </button>
          ))}
        </div>
      ) : (
        <>
          <div className="chips" role="group" aria-label="Filtrar resultados">
            {(
              [
                ['todo', 'Todo', total],
                ['senales', 'Señales', r.senales.length],
                ['materia', 'Materia', r.materia.length],
                ['preguntas', 'Preguntas', r.preguntas.length]
              ] as const
            ).map(([v, t, n]) => (
              <button key={v} type="button" className="chip" aria-pressed={filtro === v} onClick={() => setFiltro(v)}>
                {t} <span className="n">{n}</span>
              </button>
            ))}
          </div>
          <p className="sr-only" role="status">
            {total} resultados
          </p>

          {total === 0 && (
            <div className="vacio tarjeta">
              <h3>No encontramos «{diferido.trim()}»</h3>
              <p>Prueba con menos palabras o con otra forma de decirlo.</p>
            </div>
          )}

          {ver('senales') && (
            <Grupo key={`s-${clave}-${filtro}`} titulo="Señales" items={r.senales} corto={corto}>
              {(s) => (
                <Link key={s.id} to={`/senales/${s.cat}?ver=${s.id}`} className="resultado-fila">
                  <SignArt arte={s.arte} size={52} />
                  <span>
                    <strong><Marcado texto={s.nombre} palabras={palabras} /></strong>
                    <span className="atenuado"><Marcado texto={s.significado} palabras={palabras} /></span>
                    <small>{categoriaPorId(s.cat)?.nombre}</small>
                  </span>
                  <IcFlecha />
                </Link>
              )}
            </Grupo>
          )}

          {ver('materia') && (
            <Grupo key={`m-${clave}-${filtro}`} titulo="Materia" items={r.materia} corto={corto}>
              {(m, i) => (
                <Link key={`${m.cap}${m.seccion}${i}`} to={`/contenido/${m.cap}${m.seccion === null ? '' : `?s=${m.seccion}`}`} className="resultado-fila sin-icono">
                  <span>
                    <span><Marcado texto={m.texto} palabras={palabras} /></span>
                    <small>
                      {capituloPorId(m.cap)?.titulo} · {m.titulo}
                    </small>
                  </span>
                  <IcFlecha />
                </Link>
              )}
            </Grupo>
          )}

          {ver('preguntas') && (
            <Grupo key={`p-${clave}-${filtro}`} titulo="Preguntas" items={r.preguntas} corto={corto}>
              {(q) => <ResultadoPregunta key={q.id} q={q} palabras={palabras} />}
            </Grupo>
          )}
        </>
      )}
    </div>
  );
}

function Grupo<T>({ titulo, items, corto, children }: { titulo: string; items: T[]; corto: number; children: (x: T, i: number) => React.ReactNode }) {
  const [n, setN] = useState(corto);
  if (!items.length) return null;
  return (
    <section className="grid resultados" aria-label={titulo}>
      <div className="seccion-titulo">
        <h2>{titulo}</h2>
      </div>
      <div className="tarjeta resultados-lista">{items.slice(0, n).map(children)}</div>
      {items.length > n && (
        <button type="button" className="btn btn-fantasma" onClick={() => setN(n + 20)}>
          Ver más ({items.length - n})
        </button>
      )}
    </section>
  );
}

function ResultadoPregunta({ q, palabras }: { q: Pregunta; palabras: string[] }) {
  const [abierta, setAbierta] = useState(false);
  return (
    <div className="resultado-pregunta">
      <button type="button" className="resultado-fila sin-icono" aria-expanded={abierta} onClick={() => setAbierta(!abierta)}>
        <span>
          <strong><Marcado texto={q.texto} palabras={palabras} /></strong>
          <small>
            {capituloPorId(q.cap)?.titulo} · {abierta ? 'Ocultar respuesta' : 'Ver respuesta'}
          </small>
        </span>
        <IcFlecha className={abierta ? 'girada' : undefined} />
      </button>
      {abierta && (
        <div className="resultado-detalle">
          <TarjetaPregunta pregunta={q} orden={q.opciones.map((_, i) => i)} modo="revision" tituloRevision="Respuesta correcta" />
        </div>
      )}
    </div>
  );
}

/** Resalta las palabras buscadas sin alterar el texto original. */
function Marcado({ texto, palabras }: { texto: string; palabras: string[] }) {
  const letras = [...texto];
  const base = plano(texto);
  const on = new Array<boolean>(letras.length).fill(false);
  for (const p of palabras) for (let i = base.indexOf(p); i >= 0; i = base.indexOf(p, i + p.length)) on.fill(true, i, i + p.length);
  const trozos: { t: string; m: boolean }[] = [];
  letras.forEach((l, i) => {
    const u = trozos.at(-1);
    if (u && u.m === on[i]) u.t += l;
    else trozos.push({ t: l, m: on[i] });
  });
  return (
    <>
      {trozos.map((x, i) => (x.m ? <mark key={i}>{x.t}</mark> : <Fragment key={i}>{x.t}</Fragment>))}
    </>
  );
}
