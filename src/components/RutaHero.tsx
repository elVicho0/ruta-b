/**
 * Elemento distintivo del dashboard: una carretera entre cerros y árboles con un semáforo por etapa
 * (Estudio → Psicotécnico → Teórico → Práctico → Licencia). El auto avanza hasta tu posición real y
 * cada semáforo cambia a verde cuando lo pasas; los que aún no alcanzas quedan en rojo.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { animate, useReducedMotion } from 'motion/react';

const ETAPAS = ['Estudio', 'Psicotécnico', 'Teórico', 'Práctico', 'Licencia'];
const ALTO = 340;
const CAMINO = 'M -20 228 C 90 228, 120 146, 230 152 S 380 240, 500 218 S 650 128, 760 152 S 900 208, 1020 172';
const HITOS = [0.1, 0.3, 0.5, 0.7, 0.9];

/* Generador pseudoaleatorio con semilla: el paisaje es siempre el mismo. */
function azar(semilla: number) {
  let s = semilla;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

type Arbol = { x: number; y: number; escala: number; tipo: 'pino' | 'copa'; tono: number };

function Arbolito({ a }: { a: Arbol }) {
  return (
    <g transform={`translate(${a.x} ${a.y}) scale(${a.escala})`} className={`ruta-arbol tono-${a.tono}`}>
      <ellipse cx="0" cy="1" rx="11" ry="3" className="ruta-arbol-sombra" />
      <rect x="-2" y="-12" width="4" height="13" rx="1.5" className="ruta-arbol-tronco" />
      {a.tipo === 'pino' ? (
        <>
          <polygon points="0,-46 -12,-20 12,-20" className="ruta-arbol-copa" />
          <polygon points="0,-36 -15,-10 15,-10" className="ruta-arbol-copa" />
          <polygon points="0,-46 -5,-36 0,-34" className="ruta-arbol-luz" />
        </>
      ) : (
        <>
          <circle cx="0" cy="-26" r="14" className="ruta-arbol-copa" />
          <circle cx="-8" cy="-18" r="9" className="ruta-arbol-copa" />
          <circle cx="8" cy="-19" r="10" className="ruta-arbol-copa" />
          <circle cx="-4" cy="-31" r="5" className="ruta-arbol-luz" />
        </>
      )}
    </g>
  );
}

function Semaforo({ x, y, verde, actual, numero, nombre }: { x: number; y: number; verde: boolean; actual: boolean; numero: number; nombre: string }) {
  return (
    <g transform={`translate(${x} ${y})`} className={`ruta-semaforo${verde ? ' verde' : ' rojo'}${actual ? ' actual' : ''}`}>
      {/* poste */}
      <rect x="-2" y="-8" width="4" height="40" rx="2" className="ruta-poste" />
      {/* caja */}
      <rect x="-11" y="-56" width="22" height="52" rx="7" className="ruta-caja" />
      <circle cx="0" cy="-45" r="6" className="ruta-luz luz-roja" />
      <circle cx="0" cy="-30" r="6" className="ruta-luz luz-amarilla" />
      <circle cx="0" cy="-15" r="6" className="ruta-luz luz-verde" />
      {/* halo de la luz encendida */}
      <circle cx="0" cy={verde ? -15 : -45} r="14" className="ruta-halo" />
      {/* cartel con el nombre */}
      <g transform="translate(0 -74)">
        <rect x={-(nombre.length * 3.2 + 19)} y="-12" width={nombre.length * 6.4 + 38} height="22" rx="11" className="ruta-cartel" />
        <text x={-(nombre.length * 3.2 + 8)} y="4" fontSize="11" fontWeight="900" className="ruta-cartel-num">
          {verde && !actual ? '✓' : numero}
        </text>
        <text x={-(nombre.length * 3.2) + 6} y="4" fontSize="12" fontWeight="800" className="ruta-cartel-texto">
          {nombre}
        </text>
      </g>
    </g>
  );
}

export function RutaHero({ etapa, avanceEtapa }: { etapa: number; avanceEtapa: number }) {
  const ref = useRef<SVGPathElement>(null);
  const reducir = useReducedMotion();
  const [largo, setLargo] = useState(0);
  const [t, setT] = useState(reducir ? 1 : 0);

  const objetivo = etapa >= 5 ? HITOS[4] : HITOS[etapa - 1] + (HITOS[etapa] - HITOS[etapa - 1]) * Math.min(1, Math.max(0, avanceEtapa));

  // En pantallas angostas se muestra solo un tramo del camino, centrado en tu posición
  const caja = useRef<HTMLDivElement>(null);
  const [aspecto, setAspecto] = useState(4.5);
  useEffect(() => {
    if (ref.current) setLargo(ref.current.getTotalLength());
    const el = caja.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      if (width && height) setAspecto(width / height);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    // Sin animación si el usuario la redujo o si la pestaña está en segundo plano (ahí no corre).
    if (reducir || document.hidden) {
      setT(1);
      return;
    }
    const c = animate(0, 1, { duration: 2.4, ease: [0.25, 0.9, 0.3, 1], delay: 0.3, onUpdate: setT });
    // Respaldo: si el navegador congela los cuadros (ahorro de batería, pestaña oculta), el auto igual llega.
    const respaldo = window.setTimeout(() => {
      c.stop();
      setT(1);
    }, 3200);
    return () => {
      c.stop();
      window.clearTimeout(respaldo);
    };
  }, [reducir, objetivo]);

  const punto = (f: number) => {
    const p = ref.current;
    if (!p || !largo) return { x: 0, y: 0, ang: 0 };
    const a = p.getPointAtLength(f * largo);
    const b = p.getPointAtLength(Math.min(largo, f * largo + 2));
    return { x: a.x, y: a.y, ang: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI };
  };

  // Árboles a ambos lados del camino, sin tocar el asfalto ni los semáforos.
  const arboles = useMemo(() => {
    const p = ref.current;
    if (!p || !largo) return { atras: [] as Arbol[], delante: [] as Arbol[] };
    const muestras: { x: number; y: number }[] = [];
    for (let i = 0; i <= 300; i++) {
      const q = p.getPointAtLength((i / 300) * largo);
      muestras.push({ x: q.x, y: q.y });
    }
    const yCamino = (x: number) => muestras.reduce((m, q) => (Math.abs(q.x - x) < Math.abs(m.x - x) ? q : m)).y;
    const xHitos = HITOS.map((h) => p.getPointAtLength(h * largo).x);
    const r = azar(7);
    const atras: Arbol[] = [];
    const delante: Arbol[] = [];
    for (let x = 8; x < 1000; x += 30 + r() * 26) {
      const yc = yCamino(x);
      const cercaSemaforo = xHitos.some((hx) => Math.abs(hx - x) < 40);
      const tipo = r() > 0.45 ? 'pino' : 'copa';
      const tono = Math.floor(r() * 3);
      // fila de atrás (más lejos, más chicos), con la base sobre la berma
      if (!cercaSemaforo) {
        const y = yc - 40 - r() * 50;
        if (y > 90) atras.push({ x: x + (r() - 0.5) * 10, y, escala: 0.5 + (y / 280) * 0.45, tipo, tono });
      }
      // fila de adelante: solo donde hay espacio bajo el camino para que la copa no tape el asfalto
      const escalaD = 1.05;
      const yd = yc + 36 + 48 * escalaD + r() * 10;
      if (yd < 310 && r() > 0.3) delante.push({ x: x + 14, y: yd, escala: escalaD, tipo: r() > 0.5 ? 'pino' : 'copa', tono: Math.floor(r() * 3) });
    }
    atras.sort((a, b) => a.y - b.y);
    delante.sort((a, b) => a.y - b.y);
    return { atras, delante };
  }, [largo]);

  // Estrellas fijas para el cielo nocturno
  const estrellas = useMemo(() => {
    const r = azar(3);
    return Array.from({ length: 46 }, () => ({ x: r() * 1000, y: r() * 90, r: 0.6 + r() * 1.2, o: 0.3 + r() * 0.6 }));
  }, []);

  const avance = objetivo * t;
  const auto = punto(avance);
  // Si casi cabe el camino completo, se muestra entero (con algo más de cielo) para no cortar el último cartel.
  const completo = ALTO * aspecto > 860;
  const vbAncho = completo ? 1000 : ALTO * aspecto;
  const vbAlto = completo ? 1000 / aspecto : ALTO;
  const vbY = Math.min(0, ALTO - vbAlto);
  const destino = punto(objetivo).x;
  const vbX = Math.max(0, Math.min(1000 - vbAncho, destino - vbAncho * 0.22));
  const meta = punto(0.955);

  return (
    <div className="ruta-hero" aria-hidden="true" ref={caja}>
      <svg viewBox={`${vbX} ${vbY} ${vbAncho} ${vbAlto}`} preserveAspectRatio="xMidYMin slice">
        <defs>
          <pattern id="ruta-meta" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#f4f4f4" />
            <rect width="4" height="4" fill="#15171a" />
            <rect x="4" y="4" width="4" height="4" fill="#15171a" />
          </pattern>
        </defs>

        {/* cielo */}
        <g className="ruta-cielo">
          {estrellas.map((e, i) => (
            <circle key={i} cx={e.x} cy={e.y} r={e.r} opacity={e.o} className="ruta-estrella" />
          ))}
          <g className="ruta-astro" transform="translate(880 44)">
            <circle r="30" className="ruta-astro-halo" />
            <circle r="17" className="ruta-astro-disco" />
          </g>
          <g className="ruta-nubes">
            <path d="M120 56 q8 -16 26 -10 q10 -14 28 -4 q18 -2 18 14 z" className="ruta-nube" />
            <path d="M520 40 q8 -14 24 -9 q10 -12 25 -3 q16 -1 16 12 z" className="ruta-nube" />
            <path d="M760 74 q6 -12 20 -8 q8 -10 21 -3 q14 -1 14 11 z" className="ruta-nube" />
          </g>
        </g>

        {/* cerros al fondo */}
        <path d="M0 150 C 80 90, 150 96, 230 128 S 380 70, 470 104 S 640 60, 740 98 S 900 74, 1000 110 L 1000 340 L 0 340 Z" className="ruta-cerro-lejos" />
        <path d="M0 178 C 100 136, 190 150, 280 170 S 430 128, 560 156 S 760 130, 860 160 S 960 150, 1000 158 L 1000 340 L 0 340 Z" className="ruta-cerro-cerca" />

        {arboles.atras.map((a, i) => (
          <Arbolito key={`a${i}`} a={a} />
        ))}

        <g>
          <path d={CAMINO} fill="none" className="ruta-berma" strokeWidth="64" strokeLinecap="round" />
          <path ref={ref} d={CAMINO} fill="none" stroke="var(--ruta-asfalto)" strokeWidth="52" strokeLinecap="round" />
          <path d={CAMINO} fill="none" stroke="var(--senal)" strokeWidth="3" strokeDasharray="20 18" className="ruta-linea" />
          {largo > 0 && (
            <path d={CAMINO} fill="none" stroke="var(--senal)" strokeWidth="52" strokeOpacity="0.13" strokeDasharray={`${avance * largo} ${largo}`} />
          )}
        </g>

        {/* línea de meta antes de la licencia */}
        {largo > 0 && (
          <rect x="-4" y="-26" width="8" height="52" fill="url(#ruta-meta)" transform={`translate(${meta.x} ${meta.y}) rotate(${meta.ang})`} opacity="0.85" />
        )}

        {largo > 0 &&
          HITOS.map((h, i) => {
            const p = punto(h);
            const verde = avance >= h - 0.004 || (etapa >= 5 && i === 4 && t > 0.98);
            const actual = i === etapa - 1 && etapa < 5;
            return <Semaforo key={i} x={p.x} y={p.y - 60} verde={verde} actual={actual} numero={i + 1} nombre={ETAPAS[i]} />;
          })}

        {largo > 0 && (
          <g transform={`translate(${auto.x} ${auto.y}) rotate(${auto.ang})`} className="ruta-auto">
            <path d="M26 -8 L84 -26 L84 8 Z M26 8 L84 26 L84 -6 Z" className="ruta-focos" />
            <ellipse cx="0" cy="3" rx="26" ry="15" fill="#000" opacity="0.35" />
            <rect x="-24" y="-12" width="48" height="24" rx="9" fill="var(--senal)" />
            <rect x="-8" y="-10" width="16" height="20" rx="4" fill="#15171a" opacity="0.85" />
            <rect x="11" y="-9" width="7" height="18" rx="3" fill="#15171a" opacity="0.55" />
            <rect x="-23" y="-10" width="3" height="6" rx="1" fill="#e5484d" />
            <rect x="-23" y="4" width="3" height="6" rx="1" fill="#e5484d" />
            <circle cx="24" cy="-8" r="2.5" fill="#fff6d6" />
            <circle cx="24" cy="8" r="2.5" fill="#fff6d6" />
          </g>
        )}

        {arboles.delante.map((a, i) => (
          <Arbolito key={`d${i}`} a={a} />
        ))}
      </svg>
    </div>
  );
}
