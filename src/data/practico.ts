/**
 * Examen práctico, psicotécnico y trámite. Las listas marcables se guardan en tu progreso (checklist_practico).
 */

export interface ItemCheck {
  id: string;
  texto: string;
  detalle?: string;
}

export interface Bloque {
  id: string;
  titulo: string;
  bajada: string;
  items: ItemCheck[];
}

export const RUTINA_INICIO: Bloque = {
  id: 'rutina',
  titulo: 'Rutina antes de partir',
  bajada: 'El evaluador observa esto apenas te subes. Hazlo siempre en el mismo orden hasta que salga solo.',
  items: [
    { id: 'rut-alrededor', texto: 'Mirar alrededor del vehículo antes de subir', detalle: 'Neumáticos, obstáculos, niños o mascotas cerca.' },
    { id: 'rut-asiento', texto: 'Ajustar el asiento', detalle: 'Pies alcanzan los pedales a fondo con la rodilla levemente flectada; muñecas sobre el volante con los brazos estirados.' },
    { id: 'rut-apoyacabezas', texto: 'Ajustar el apoyacabezas', detalle: 'Borde superior a la altura de la parte alta de la cabeza.' },
    { id: 'rut-espejos', texto: 'Ajustar los tres espejos', detalle: 'Interior: luneta trasera completa. Laterales: apenas un borde del propio auto.' },
    { id: 'rut-cinturon', texto: 'Abrocharse el cinturón (y verificar el de los pasajeros)' },
    { id: 'rut-freno-neutro', texto: 'Verificar freno de mano puesto y palanca en neutro (o P)' },
    { id: 'rut-arranque', texto: 'Encender el motor y revisar los testigos del tablero' },
    { id: 'rut-senalizar', texto: 'Señalizar, mirar espejos y punto ciego antes de salir' }
  ]
};

export const MANIOBRAS: Bloque = {
  id: 'maniobras',
  titulo: 'Maniobras para practicar',
  bajada: 'Márcalas cuando te salgan bien tres veces seguidas sin ayuda.',
  items: [
    { id: 'man-partida', texto: 'Partir y detenerse suave', detalle: 'Sin tirones ni que se apague el motor.' },
    { id: 'man-pendiente', texto: 'Partir en pendiente sin retroceder', detalle: 'Con freno de mano y punto de embrague.' },
    { id: 'man-cambios', texto: 'Cambios de marcha en el momento adecuado' },
    { id: 'man-virajes', texto: 'Virajes a la derecha y a la izquierda', detalle: 'Pista correcta, señalización con anticipación, cediendo a peatones.' },
    { id: 'man-pare', texto: 'Detención completa en PARE', detalle: 'Las ruedas deben detenerse del todo antes de la línea.' },
    { id: 'man-rotonda', texto: 'Entrar y salir de una rotonda', detalle: 'Ceder a quien circula dentro; señalizar la salida.' },
    { id: 'man-cambio-pista', texto: 'Cambio de pista con espejo, señal y punto ciego' },
    { id: 'man-estacionar-paralelo', texto: 'Estacionar en paralelo (retroceso)' },
    { id: 'man-estacionar-batería', texto: 'Estacionar en batería (perpendicular)' },
    { id: 'man-retroceso', texto: 'Retroceder en línea recta mirando hacia atrás' },
    { id: 'man-u', texto: 'Viraje en U o en tres movimientos donde esté permitido' },
    { id: 'man-adelantamiento', texto: 'Adelantamiento seguro (en vía que lo permita)' }
  ]
};

export interface Falta {
  nivel: 'reprobatoria' | 'grave' | 'leve';
  texto: string;
}

/** Faltas típicas que registra el evaluador. La pauta exacta depende del municipio. */
export const FALTAS: Falta[] = [
  { nivel: 'reprobatoria', texto: 'No detenerse completamente en un PARE' },
  { nivel: 'reprobatoria', texto: 'Pasar con luz roja' },
  { nivel: 'reprobatoria', texto: 'No ceder el paso a un peatón con preferencia' },
  { nivel: 'reprobatoria', texto: 'Exceder el límite de velocidad' },
  { nivel: 'reprobatoria', texto: 'Provocar una situación de peligro o que el evaluador deba intervenir' },
  { nivel: 'reprobatoria', texto: 'Circular en sentido contrario o cruzar una línea continua' },
  { nivel: 'reprobatoria', texto: 'No usar el cinturón de seguridad' },
  { nivel: 'reprobatoria', texto: 'Subirse a la vereda o golpear un objeto' },
  { nivel: 'grave', texto: 'No señalizar un viraje o cambio de pista' },
  { nivel: 'grave', texto: 'No mirar espejos ni punto ciego antes de maniobrar' },
  { nivel: 'grave', texto: 'Ubicarse en la pista incorrecta para virar' },
  { nivel: 'grave', texto: 'Frenar o acelerar bruscamente sin motivo' },
  { nivel: 'grave', texto: 'Mantener una distancia insuficiente con el vehículo de adelante' },
  { nivel: 'grave', texto: 'Estacionar en un lugar prohibido o fuera del espacio' },
  { nivel: 'leve', texto: 'Que se apague el motor' },
  { nivel: 'leve', texto: 'Cambios de marcha inadecuados' },
  { nivel: 'leve', texto: 'Tomar mal el volante (una mano, brazos cruzados)' },
  { nivel: 'leve', texto: 'Olvidar apagar el intermitente tras virar' },
  { nivel: 'leve', texto: 'Ajustar asiento o espejos con el auto en movimiento' }
];

export const CONSEJOS_PRACTICO = [
  'Exagera un poco el movimiento de cabeza al mirar espejos: el evaluador tiene que verlo.',
  'En un PARE, cuenta mentalmente "uno, dos" con el auto detenido antes de avanzar.',
  'Si te equivocas de ruta, no hagas una maniobra peligrosa para corregir: sigue y deja que el evaluador te guíe.',
  'Practica en las calles que rodean la Dirección de Tránsito donde rendirás.',
  'Conduce como lo harías siempre, ni más lento ni más rápido: la velocidad excesivamente baja también se evalúa.'
];

export const PSICOTECNICO: Bloque = {
  id: 'psicotecnico',
  titulo: 'Examen psicotécnico y médico',
  bajada: 'Evalúa si tienes las condiciones físicas y psíquicas para conducir. No se estudia, pero sí se prepara.',
  items: [
    { id: 'psi-lentes', texto: 'Llevar lentes o audífonos si los usas', detalle: 'Si los necesitas, quedará la restricción en tu licencia.' },
    { id: 'psi-descanso', texto: 'Dormir bien la noche anterior' },
    { id: 'psi-sin-alcohol', texto: 'No consumir alcohol ni medicamentos que den sueño antes' },
    { id: 'psi-practica', texto: 'Practicar ejercicios de reacción y coordinación', detalle: 'El simulador evalúa reacción a estímulos, coordinación de manos y pies y estimación de velocidad.' },
    { id: 'psi-medicamentos', texto: 'Tener a mano tu lista de enfermedades y medicamentos', detalle: 'El médico preguntará: responde con la verdad.' }
  ]
};

export const PRUEBAS_PSICO = [
  { nombre: 'Agudeza visual', detalle: 'Lectura de letras a distancia, visión de colores, profundidad y visión nocturna y encandilamiento.' },
  { nombre: 'Campo visual', detalle: 'Detectar estímulos que aparecen a los costados mirando un punto fijo.' },
  { nombre: 'Audición', detalle: 'Reconocer sonidos a distintas frecuencias.' },
  { nombre: 'Reacción simple y múltiple', detalle: 'Responder con pedales o botones a luces y sonidos lo más rápido posible, sin anticiparte.' },
  { nombre: 'Coordinación bimanual', detalle: 'Mantener dos marcadores dentro de dos caminos móviles al mismo tiempo.' },
  { nombre: 'Estimación de velocidad', detalle: 'Calcular cuándo un objeto en movimiento llega a un punto.' },
  { nombre: 'Entrevista médica', detalle: 'Preguntas sobre salud, enfermedades y medicamentos.' }
];

export const TRAMITE: Bloque = {
  id: 'tramite',
  titulo: 'Trámite paso a paso',
  bajada: 'Cada municipalidad tiene su sistema de horas; confirma los detalles en la web de tu Dirección de Tránsito.',
  items: [
    { id: 'tra-requisitos', texto: 'Revisar los requisitos de tu municipalidad', detalle: 'Edad, domicilio en la comuna y documentos que pide.' },
    { id: 'tra-documentos', texto: 'Reunir los documentos', detalle: 'Cédula vigente, comprobante de domicilio y lo que indique tu municipio.' },
    { id: 'tra-hora', texto: 'Pedir hora en la Dirección de Tránsito' },
    { id: 'tra-pago', texto: 'Pagar los derechos municipales' },
    { id: 'tra-psico', texto: 'Rendir y aprobar el examen psicotécnico y médico' },
    { id: 'tra-teorico', texto: 'Rendir y aprobar el examen teórico (33 de 38 puntos)' },
    { id: 'tra-practico', texto: 'Rendir y aprobar el examen práctico' },
    { id: 'tra-retiro', texto: 'Retirar la licencia' }
  ]
};

export const BLOQUES_CHECKLIST = [RUTINA_INICIO, MANIOBRAS, PSICOTECNICO, TRAMITE];
