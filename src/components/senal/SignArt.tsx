import { memo, type ReactNode } from 'react';
import { GLIFOS, punta } from './glifos';
import type { Arte } from '../../data/senales';

/** Colores tomados de los dibujos del libro de CONASET */
const C = {
  rojo: '#e81123',
  amarillo: '#f9b000',
  azul: '#00468c',
  blanco: '#fff',
  asfalto: '#7f7f7f',
  tablero: '#2b302f',
  panel: '#dfe7ec'
};

const COLOR_TABLERO = { rojo: '#e81a1a', ambar: '#f8951d', verde: '#5fe61f', azul: '#3a9bd8' } as const;

function Pavimento({ d }: { d: string }) {
  const W = C.blanco;
  const A = C.amarillo;
  const base = <rect x="4" y="4" width="112" height="112" rx="14" fill={C.asfalto} />;
  let contenido: ReactNode = null;
  const seg = (x: number, color = W) => <path d={`M${x} 8 L${x} 112`} stroke={color} strokeWidth="5" strokeDasharray="16 12" />;
  const cont = (x: number, color = W) => <path d={`M${x} 8 L${x} 112`} stroke={color} strokeWidth="5" />;
  switch (d) {
    case 'doble-continua':
      contenido = <>{cont(55)}{cont(65)}</>;
      break;
    case 'linea-borde':
      contenido = <>{cont(16)}{seg(60)}{cont(104)}</>;
      break;
    case 'linea-pista':
      contenido = (
        <>
          {seg(60)}
          <polygon points={punta(34, 30, -90, 14, 16)} fill={W} />
          <path d="M34 92 L34 42" stroke={W} strokeWidth="5" />
          <polygon points={punta(86, 30, -90, 14, 16)} fill={W} />
          <path d="M86 92 L86 42" stroke={W} strokeWidth="5" />
        </>
      );
      break;
    case 'linea-detencion':
      contenido = (
        <>
          {cont(60)}
          <path d="M60 70 L112 70" stroke={W} strokeWidth="9" />
        </>
      );
      break;
    case 'linea-ceda':
      contenido = (
        <>
          {cont(60)}
          {[66, 78, 90, 102].map((x) => (
            <polygon key={x} points={`${x - 5},64 ${x + 5},64 ${x},78`} fill={W} />
          ))}
        </>
      );
      break;
    case 'cruce-semaforizado':
      contenido = (
        <>
          <path d="M8 38 L112 38 M8 82 L112 82" stroke={W} strokeWidth="5" />
          <path d="M8 92 L112 92" stroke={W} strokeWidth="8" />
        </>
      );
      break;
    case 'flecha-recto':
      contenido = (
        <>
          <path d="M60 106 L60 44" stroke={W} strokeWidth="10" />
          <polygon points={punta(60, 14, -90, 30, 34)} fill={W} />
        </>
      );
      break;
    case 'flecha-viraje':
      contenido = (
        <>
          <path d="M50 108 L50 60 Q50 46 64 46 L72 46" stroke={W} strokeWidth="10" fill="none" />
          <polygon points={punta(104, 46, 0, 30, 34)} fill={W} />
        </>
      );
      break;
    case 'flecha-combinada':
      contenido = (
        <>
          <path d="M44 108 L44 46" stroke={W} strokeWidth="9" />
          <polygon points={punta(44, 14, -90, 26, 30)} fill={W} />
          <path d="M44 84 Q44 64 64 64 L74 64" stroke={W} strokeWidth="9" fill="none" />
          <polygon points={punta(104, 64, 0, 26, 30)} fill={W} />
        </>
      );
      break;
    case 'leyenda-pare':
      contenido = (
        <>
          <text x="60" y="66" fontSize="30" fontWeight="900" textAnchor="middle" fill={W} transform="scale(1 1.4) translate(0 -18)">
            PARE
          </text>
          <path d="M10 98 L110 98" stroke={W} strokeWidth="9" />
        </>
      );
      break;
    case 'ciclovia':
      contenido = (
        <>
          <rect x="4" y="4" width="112" height="112" rx="14" fill="#9e2b25" />
          <path d="M12 8 L12 112 M108 8 L108 112" stroke={W} strokeWidth="4" />
          <g transform="translate(26 26) scale(0.68)" style={{ color: W }}>
            {GLIFOS.bici}
          </g>
        </>
      );
      break;
    case 'solo-bus':
      contenido = (
        <>
          <path d="M14 8 L14 112" stroke={W} strokeWidth="10" />
          <text x="66" y="56" fontSize="26" fontWeight="900" textAnchor="middle" fill={W}>SOLO</text>
          <text x="66" y="86" fontSize="26" fontWeight="900" textAnchor="middle" fill={W}>BUS</text>
        </>
      );
      break;
    case 'estacionamiento-lineas':
      contenido = (
        <>
          <path d="M8 30 L112 30" stroke={W} strokeWidth="4" />
          {[20, 56, 92].map((x) => (
            <path key={x} d={`M${x} 30 L${x} 74`} stroke={W} strokeWidth="4" />
          ))}
          <path d="M8 100 L112 100" stroke={W} strokeWidth="4" strokeDasharray="14 10" />
        </>
      );
      break;
    case 'solera-amarilla':
      contenido = (
        <>
          <rect x="4" y="4" width="34" height="112" fill="#a9a9a9" />
          <path d="M38 8 L38 112" stroke={A} strokeWidth="9" />
          {seg(84)}
        </>
      );
      break;
    case 'tachas-rojas':
      contenido = (
        <>
          {cont(60)}
          {[20, 50, 80, 110].map((y) => (
            <rect key={y} x="66" y={y - 6} width="7" height="9" rx="1.5" fill={C.rojo} />
          ))}
        </>
      );
      break;
    default:
      contenido = cont(60);
  }
  return (
    <>
      {base}
      {contenido}
    </>
  );
}

/** Cabezal con orla blanca y poste, igual que los semáforos del libro */
function Semaforo({ arte }: { arte: Extract<Arte, { t: 'semaforo' }> }) {
  const { modo = 'vehicular', on = [], parpadea } = arte;
  const cls = parpadea ? 'senal-parpadeo' : undefined;
  const poste = <rect x="56.5" y="84" width="7" height="32" fill="#3b3a36" />;
  if (modo === 'peatonal') {
    const luz = (y: number, color: string, activo: boolean) => (
      <>
        <circle cx="60" cy={y} r="15" fill="#2c2b28" stroke="#4a4945" strokeWidth="1.5" />
        <g transform={`translate(47 ${y - 13}) scale(0.26)`} style={{ color: activo ? color : '#45443f' }} className={activo ? cls : undefined}>
          {GLIFOS[color === '#e8200f' ? 'peaton-quieto' : 'peaton']}
        </g>
      </>
    );
    return (
      <>
        {poste}
        <rect x="40" y="6" width="40" height="78" rx="2" fill="#3b3a36" />
        {luz(25, '#e8200f', on.includes('rojo'))}
        {luz(65, '#5fe61f', on.includes('verde'))}
      </>
    );
  }
  const lente = (y: number, color: string, apagada: string, activo: boolean) => (
    <>
      <circle cx="60" cy={y} r="9.5" fill={apagada} />
      {activo && <circle cx="60" cy={y} r="9.5" fill={color} className={cls} />}
      {/* Rayos fijos: distinguen la intermitente aunque esté en su fase apagada o sin animaciones */}
      {activo && parpadea && (
        <path
          d={`M31 ${y} L20 ${y} M32 ${y - 9} L23 ${y - 15} M32 ${y + 9} L23 ${y + 15} M89 ${y} L100 ${y} M88 ${y - 9} L97 ${y - 15} M88 ${y + 9} L97 ${y + 15}`}
          stroke={color === '#ffee00' ? '#e0a100' : color}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      )}
    </>
  );
  return (
    <>
      {poste}
      <rect x="37" y="4" width="46" height="84" rx="4" fill="#fff" />
      <rect x="38.6" y="5.6" width="42.8" height="80.8" rx="3" fill="#3b3a36" />
      <rect x="48" y="13" width="24" height="66" fill="#2c2b28" />
      {lente(24, '#e8200f', '#4a302c', on.includes('rojo'))}
      {lente(46, '#ffee00', '#45432b', on.includes('amarillo'))}
      {on.includes('flecha') ? (
        <g stroke="#5fe61f" strokeWidth="3.2" fill="none">
          <circle cx="60" cy="68" r="9.5" fill="#2f3f30" stroke="none" />
          <path d="M67 68 L54 68 M59.5 62 L53.5 68 L59.5 74" />
        </g>
      ) : (
        lente(68, '#5fe61f', '#33452f', on.includes('verde'))
      )}
    </>
  );
}

function Cuerpo({ arte }: { arte: Arte }) {
  switch (arte.t) {
    case 'oficial':
      return (
        <>
          {arte.panel && <rect x="4" y="4" width="112" height="112" rx="14" fill={C.panel} />}
          <image
            href={`${import.meta.env.BASE_URL}senales/${arte.src}.webp`}
            x={arte.panel ? 9 : 2}
            y={arte.panel ? 9 : 2}
            width={arte.panel ? 102 : 116}
            height={arte.panel ? 102 : 116}
          />
        </>
      );
    case 'servicio':
      return (
        <>
          <rect x="4" y="4" width="112" height="112" rx="6" fill={C.azul} />
          <rect x="7.5" y="7.5" width="105" height="105" rx="4" fill="none" stroke={C.blanco} strokeWidth="2.5" />
          {arte.g && (
            <g transform="translate(22 22) scale(0.76)" style={{ color: C.blanco }}>
              {GLIFOS[arte.g]}
            </g>
          )}
          {arte.texto && (
            <text x="60" y="94" fontSize="96" fontWeight="900" textAnchor="middle" fill={C.blanco}>
              {arte.texto}
            </text>
          )}
        </>
      );
    case 'pavimento':
      return <Pavimento d={arte.d} />;
    case 'semaforo':
      return (
        <>
          <rect x="4" y="4" width="112" height="112" rx="14" fill={C.panel} />
          <g transform="translate(9 9) scale(0.85)">
            <Semaforo arte={arte} />
          </g>
        </>
      );
    case 'tablero': {
      const color = COLOR_TABLERO[arte.color];
      return (
        <>
          <circle cx="60" cy="60" r="58" fill={C.tablero} />
          <g transform="translate(24 24) scale(0.72)" style={{ color, ['--tablero-fondo' as string]: C.tablero, filter: `drop-shadow(0 0 3px ${color}88)` }}>
            {GLIFOS[arte.g]}
          </g>
        </>
      );
    }
    case 'figura':
      return (
        <>
          <rect x="4" y="4" width="112" height="112" rx="20" fill="var(--superficie-2)" />
          <g transform="translate(14 14) scale(0.92)" style={{ color: 'var(--tinta)' }}>
            {GLIFOS[arte.g]}
          </g>
        </>
      );
    case 'luces':
      return <Luces modo={arte.modo} />;
  }
}

function Luces({ modo }: { modo: string }) {
  // Vista trasera o frontal de un auto con la luz indicada encendida
  const frontal = ['bajas', 'altas', 'posicion', 'neblinero-del', 'destello'].includes(modo);
  const on = (c: string, cls?: string) => ({ fill: c, className: cls, style: { filter: `drop-shadow(0 0 5px ${c})` } });
  const off = { fill: '#123f70' };
  const parp = 'senal-parpadeo';
  return (
    <>
      <rect x="4" y="4" width="112" height="112" rx="14" fill={C.panel} />
      <path d="M18 76 L18 54 Q18 46 26 44 L34 28 Q36 24 42 24 L78 24 Q84 24 86 28 L94 44 Q102 46 102 54 L102 76 Z" fill="#1c62ad" />
      <path d="M38 42 L44 30 L76 30 L82 42 Z" fill="#a9cdee" />
      <rect x="22" y="76" width="14" height="12" rx="3" fill="#1c62ad" />
      <rect x="84" y="76" width="14" height="12" rx="3" fill="#1c62ad" />
      {frontal ? (
        <>
          <rect x="22" y="52" width="18" height="10" rx="3" {...(['bajas', 'altas', 'destello'].includes(modo) ? on('#fff6d6', modo === 'destello' ? parp : undefined) : modo === 'posicion' ? on('#fff0b0') : off)} />
          <rect x="80" y="52" width="18" height="10" rx="3" {...(['bajas', 'altas', 'destello'].includes(modo) ? on('#fff6d6', modo === 'destello' ? parp : undefined) : modo === 'posicion' ? on('#fff0b0') : off)} />
          <rect x="24" y="66" width="10" height="6" rx="2" {...(modo === 'neblinero-del' ? on('#fffbe6') : off)} />
          <rect x="86" y="66" width="10" height="6" rx="2" {...(modo === 'neblinero-del' ? on('#fffbe6') : off)} />
          {modo === 'altas' && (
            <path d="M8 92 L112 92 M14 100 L106 100 M20 108 L100 108" stroke="#e0a100" strokeWidth="3" />
          )}
          {modo === 'bajas' && <path d="M22 96 L50 104 M98 96 L70 104" stroke="#e0a100" strokeWidth="3" />}
        </>
      ) : (
        <>
          <rect x="22" y="52" width="16" height="10" rx="3" {...(modo === 'freno' ? on('#ff2a2a') : modo === 'intermitente-izq' || modo === 'balizas' ? on('#ffa31a', parp) : off)} />
          <rect x="82" y="52" width="16" height="10" rx="3" {...(modo === 'freno' ? on('#ff2a2a') : modo === 'intermitente-der' || modo === 'balizas' ? on('#ffa31a', parp) : off)} />
          <rect x="46" y="20" width="28" height="4" rx="2" {...(modo === 'freno' ? on('#ff2a2a') : off)} />
          <rect x="44" y="66" width="10" height="6" rx="2" {...(modo === 'retroceso' ? on('#ffffff') : off)} />
          <rect x="66" y="66" width="10" height="6" rx="2" {...(modo === 'neblinero-tras' ? on('#ff3030') : off)} />
        </>
      )}
    </>
  );
}

export const SignArt = memo(function SignArt({ arte, size = 96, titulo }: { arte: Arte; size?: number | string; titulo?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role="img"
      aria-label={titulo}
      className="senal-svg"
      style={{ fontFamily: 'Overpass, system-ui, sans-serif', overflow: 'visible' }}
    >
      {titulo && <title>{titulo}</title>}
      <Cuerpo arte={arte} />
    </svg>
  );
});
